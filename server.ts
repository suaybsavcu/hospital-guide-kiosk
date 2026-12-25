import 'dotenv/config';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import { checkEmergencyLocal } from './src/utils/emergency.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const ALLOWED_CLINIC_IDS = [
  'ACIL_YESIL_1',
  'ACIL_YESIL_2',
  'ACIL_SARI_DAHILIYE',
  'ACIL_SARI_TRAVMA',
  'ACIL_COCUK',
  'ACIL_KADIN_DOGUM',
  'ACIL_KBB_GOZ',
] as const;

type AllowedClinicId = (typeof ALLOWED_CLINIC_IDS)[number];

const aiClient = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

const app = express();
app.use(express.json({ limit: '16kb' }));

app.post('/api/triage', async (req: Request, res: Response) => {
  const body = req.body as { complaint?: unknown; language?: unknown };

  if (typeof body?.complaint !== 'string') {
    res.status(400).json({ error: 'Invalid complaint payload' });
    return;
  }

  const complaint = body.complaint.trim().slice(0, 400);
  const language =
    body.language === 'ku' || body.language === 'ar' || body.language === 'tr'
      ? body.language
      : 'tr';

  if (complaint.length < 2) {
    res.json({ status: 'uncertain', clinics: [], needsPulseCheck: false });
    return;
  }

  if (checkEmergencyLocal(complaint)) {
    res.json({ status: 'emergency', clinics: [], needsPulseCheck: true });
    return;
  }

  if (!aiClient) {
    res.status(503).json({ error: 'AI triage service unavailable' });
    return;
  }

  const languageLabel =
    language === 'ku' ? 'Kurdish (Kurmanji)' : language === 'ar' ? 'Arabic' : 'Turkish';

  const systemInstruction = `You are a hospital Emergency Department front-desk triage router in Diyarbakir, Turkey.
You receive ONLY a short patient complaint (zero personal data).
STRICT RULES:
1. NEVER diagnose or recommend medication/treatment.
2. FIRST check red-flag emergencies: chest pain/pressure, severe shortness of breath, loss of consciousness/fainting, stroke signs, severe bleeding/vomiting blood, poisoning, seizures. If ANY red flag is present, set status = "emergency", needsPulseCheck = true, clinics = [].
3. Otherwise select 1 to 3 most suitable Emergency Department doctor rooms ONLY from:
${ALLOWED_CLINIC_IDS.join(', ')}.
   - ACIL_YESIL_1: fever, sore throat, cough, fatigue, general green-zone complaints
   - ACIL_YESIL_2: stomach pain, nausea, vomiting, diarrhea, urinary burning
   - ACIL_SARI_DAHILIYE: hypertension, palpitations, dizziness, severe headache, diabetes fluctuation
   - ACIL_SARI_TRAVMA: falls, sprains, fractures, cuts, burns, back/joint trauma
   - ACIL_COCUK: child/infant symptoms (0-18)
   - ACIL_KADIN_DOGUM: pregnancy-related pain or urgent gynecology
   - ACIL_KBB_GOZ: eye foreign body/redness, ear pain, nosebleed/sinus
4. Set needsPulseCheck = true if the complaint mentions dizziness, palpitations, weakness, high fever, hypertension, pregnancy, or pediatric distress.
5. Write a brief non-diagnostic routing reason (max 16 words) in ${languageLabel}.
6. If gibberish or non-medical, set status = "uncertain" and clinics = [].`;

  try {
    const response = await aiClient.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Language: ${languageLabel}\nPatient complaint: "${complaint}"`,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            status: {
              type: Type.STRING,
              description: 'One of: emergency, matched, uncertain',
            },
            emergencyReason: {
              type: Type.STRING,
              description: `Short emergency reason in ${languageLabel} when status is emergency`,
            },
            needsPulseCheck: {
              type: Type.BOOLEAN,
              description: 'Whether a nurse should measure pulse rate',
            },
            clinics: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: {
                    type: Type.STRING,
                    description: 'Exact allowed ED room ID',
                  },
                  reason: {
                    type: Type.STRING,
                    description: `Brief non-diagnostic routing reason in ${languageLabel}`,
                  },
                },
                required: ['id', 'reason'],
              },
            },
          },
          required: ['status', 'needsPulseCheck', 'clinics'],
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      res.json({ status: 'uncertain', clinics: [], needsPulseCheck: false });
      return;
    }

    const parsed = JSON.parse(rawText) as {
      status?: string;
      emergencyReason?: string;
      needsPulseCheck?: boolean;
      clinics?: Array<{ id?: string; reason?: string }>;
    };

    if (parsed.status === 'emergency') {
      res.json({
        status: 'emergency',
        emergencyReason:
          typeof parsed.emergencyReason === 'string' ? parsed.emergencyReason : undefined,
        needsPulseCheck: true,
        clinics: [],
      });
      return;
    }

    if (parsed.status === 'matched' && Array.isArray(parsed.clinics)) {
      const validClinics = parsed.clinics
        .filter(
          (item): item is { id: AllowedClinicId; reason?: string } =>
            typeof item?.id === 'string' &&
            (ALLOWED_CLINIC_IDS as readonly string[]).includes(item.id)
        )
        .slice(0, 3)
        .map((item) => ({
          id: item.id,
          reason: typeof item.reason === 'string' ? item.reason.slice(0, 160) : '',
        }));

      if (validClinics.length > 0) {
        res.json({
          status: 'matched',
          needsPulseCheck: Boolean(parsed.needsPulseCheck),
          clinics: validClinics,
        });
        return;
      }
    }

    res.json({ status: 'uncertain', clinics: [], needsPulseCheck: false });
  } catch (err) {
    // The raw message can name the model, quota or key; keep it in the server log only.
    console.error('AI triage failed:', err instanceof Error ? err.message : err);
    res.status(502).json({ error: 'AI triage service failed' });
  }
});

// Unknown API paths and malformed bodies answer in JSON instead of an HTML page.
app.use('/api', (_req: Request, res: Response) => {
  res.status(404).json({ error: 'Not found' });
});

app.use('/api', (err: { status?: number }, _req: Request, res: Response, next: NextFunction) => {
  if (res.headersSent || !err.status || err.status >= 500) {
    next(err);
    return;
  }
  res.status(err.status).json({ error: 'Invalid request body' });
});

async function startServer() {
  // `npm run dev` passes --dev; `npm start` serves the build without needing NODE_ENV.
  if (process.argv.includes('--dev')) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (!fs.existsSync(distDir)) {
      console.error('dist/ not found. Run "npm run build" first.');
      process.exit(1);
    }
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Hastane Rehberi kiosk server listening on http://localhost:${PORT}`);
  });
}

startServer();
