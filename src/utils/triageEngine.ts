import { POLYCLINICS, POLYCLINIC_MAP } from '../data/polyclinics.ts';
import { checkEmergencyLocal } from './emergency.ts';
import { containsTerm, foldText } from './textMatch.ts';
import type {
  Language,
  PolyclinicId,
  PolyclinicMatch,
  TriageResult,
} from '../types/kiosk.ts';

/** A patient at the kiosk should not wait longer than this; they are sent to the desk instead. */
const AI_TIMEOUT_MS = 12_000;

const ALL_LANGUAGES: Language[] = ['tr', 'ku', 'ar'];

/**
 * Keywords of the chosen language are tried first, because some words mean different things:
 * "çok" is "very" in Turkish but "knee" in Kurmancî. The other languages are only a fallback
 * for patients who type in a language other than the one on screen.
 */
function matchPolyclinicsLocal(complaint: string, language: Language): PolyclinicMatch[] {
  const matches = scorePolyclinics(complaint, [language]);
  return matches.length > 0 ? matches : scorePolyclinics(complaint, ALL_LANGUAGES);
}

function scorePolyclinics(complaint: string, languages: Language[]): PolyclinicMatch[] {
  const normalized = foldText(complaint);
  if (!normalized) return [];

  const scored = POLYCLINICS.map((clinic) => {
    let score = 0;
    for (const kw of languages.flatMap((lang) => clinic.keywords[lang])) {
      if (containsTerm(normalized, kw)) {
        score += kw.includes(' ') ? 3 : 2;
      }
    }

    return { clinic, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return scored.map((item) => ({
    clinic: item.clinic,
    reason: item.clinic.guidance,
  }));
}

interface ServerTriageResponse {
  status: 'emergency' | 'matched' | 'uncertain';
  emergencyReason?: string;
  needsPulseCheck?: boolean;
  clinics?: Array<{ id: PolyclinicId; reason?: string }>;
}

export async function evaluateComplaint(
  complaint: string,
  language: Language
): Promise<TriageResult> {
  // 1. Always run emergency red-flag gate FIRST
  const localEmergency = checkEmergencyLocal(complaint);
  if (localEmergency) {
    return {
      status: 'emergency',
      emergencyReason: localEmergency,
      clinics: [],
      needsPulseCheck: true,
      source: 'local',
    };
  }

  // 2. Local multilingual keyword matching for ED zones & doctor rooms
  const localMatches = matchPolyclinicsLocal(complaint, language);
  if (localMatches.length > 0) {
    const needsPulseCheck = localMatches.some((m) => m.clinic.requiresPulseCheck);
    return {
      status: 'matched',
      clinics: localMatches,
      needsPulseCheck,
      source: 'local',
    };
  }

  // 3. Stateless server AI fallback (no PII sent)
  try {
    const response = await fetch('/api/triage', {
      method: 'POST',
      signal: AbortSignal.timeout(AI_TIMEOUT_MS),
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ complaint: complaint.trim(), language }),
    });

    if (!response.ok) {
      return {
        status: 'uncertain',
        clinics: [],
        needsPulseCheck: false,
        source: 'local',
      };
    }

    const data = (await response.json()) as ServerTriageResponse;

    if (data.status === 'emergency') {
      return {
        status: 'emergency',
        emergencyReason: {
          tr: data.emergencyReason || 'Acil müdahale gerektirebilecek belirti bildirildi.',
          ku: data.emergencyReason || 'Nîşana mudaxeleya lezgîn hat ragihandin.',
          ar: data.emergencyReason || 'تم الإبلاغ عن أعراض تتطلب تدخلاً إسعافياً عاجلاً.',
        },
        clinics: [],
        needsPulseCheck: true,
        source: 'ai',
      };
    }

    if (data.status === 'matched' && Array.isArray(data.clinics) && data.clinics.length > 0) {
      const validClinics: PolyclinicMatch[] = [];
      for (const item of data.clinics.slice(0, 3)) {
        const clinic = POLYCLINIC_MAP[item.id];
        if (clinic && !validClinics.some((c) => c.clinic.id === clinic.id)) {
          validClinics.push({
            clinic,
            reason: item.reason
              ? {
                  tr: language === 'tr' ? item.reason : clinic.guidance.tr,
                  ku: language === 'ku' ? item.reason : clinic.guidance.ku,
                  ar: language === 'ar' ? item.reason : clinic.guidance.ar,
                }
              : clinic.guidance,
          });
        }
      }

      if (validClinics.length > 0) {
        return {
          status: 'matched',
          clinics: validClinics,
          needsPulseCheck:
            Boolean(data.needsPulseCheck) ||
            validClinics.some((c) => c.clinic.requiresPulseCheck),
          source: 'ai',
        };
      }
    }

    return {
      status: 'uncertain',
      clinics: [],
      needsPulseCheck: false,
      source: 'ai',
    };
  } catch {
    return {
      status: 'uncertain',
      clinics: [],
      needsPulseCheck: false,
      source: 'local',
    };
  }
}
