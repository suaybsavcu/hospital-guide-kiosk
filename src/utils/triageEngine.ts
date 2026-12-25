import { POLYCLINICS, POLYCLINIC_MAP } from '../data/polyclinics.ts';
import { containsTerm, foldText } from './textMatch.ts';
import type {
  Language,
  LocalizedText,
  PolyclinicId,
  PolyclinicMatch,
  TriageResult,
} from '../types/kiosk.ts';

interface EmergencyPattern {
  patterns: string[];
  reason: LocalizedText;
}

const EMERGENCY_PATTERNS: EmergencyPattern[] = [
  {
    patterns: [
      'göğüs ağrısı',
      'gogus agrisi',
      'göğsüm ağrıyor',
      'gogsum agriyor',
      'göğsüm sıkışıyor',
      'kalp krizi',
      'kalbim sıkışıyor',
      'êşa sîngê',
      'sîngê min diêşe',
      'ألم في الصدر',
      'ألم بالصدر',
      'وجع في الصدر',
      'ألم صدر',
      'ذبحة صدرية',
    ],
    reason: {
      tr: 'Göğüs ağrısı / kalp sıkışması belirtisi bildirildi.',
      ku: 'Nîşana êşa sîngê / tengbûna dil hat ragihandin.',
      ar: 'تم الإبلاغ عن ألم في الصدر أو ضغط على القلب.',
    },
  },
  {
    patterns: [
      'nefes alamıyorum',
      'nefes alamıyor',
      'nefes darlığı',
      'nefes darligi',
      'boğuluyorum',
      'boguluyorum',
      'solunum durması',
      'bêhnçikîn',
      'bêhna min teng e',
      'nikarim bêhnê bistînim',
      'ضيق تنفس',
      'ضيق في التنفس',
      'لا أستطيع التنفس',
      'اختناق',
    ],
    reason: {
      tr: 'Şiddetli nefes alamama / solunum güçlüğü belirtisi bildirildi.',
      ku: 'Nîşana bêhnçikînê / zehmetiya bêhngirtinê hat ragihandin.',
      ar: 'تم الإبلاغ عن ضيق تنفس شديد أو صعوبة في التنفس.',
    },
  },
  {
    patterns: [
      'bilinç kaybı',
      'bilinc kaybi',
      'bilinci kapalı',
      'bayıldı',
      'bayıldım',
      'bayılma',
      'kendinden geçti',
      'bêhiş',
      'bêhişbûn',
      'ji xwe ve çû',
      'فقدان الوعي',
      'فقد وعيه',
      'إغماء',
      'غاب عن الوعي',
    ],
    reason: {
      tr: 'Bilinç kaybı / bayılma belirtisi bildirildi.',
      ku: 'Nîşana bêhişbûnê hat ragihandin.',
      ar: 'تم الإبلاغ عن فقدان للوعي أو إغماء.',
    },
  },
  {
    patterns: [
      'felç',
      'felc',
      'inme',
      'yüzüm kaydı',
      'yüz kayması',
      'konuşamıyorum',
      'dilim tutuldu',
      'kolum tutmuyor',
      'bacağım tutmuyor',
      'rûyê min xwar bû',
      'destê min nagire',
      'شلل',
      'جلطة دماغية',
      'ثقل في اللسان',
    ],
    reason: {
      tr: 'Olası felç / ani güç ve konuşma kaybı belirtisi bildirildi.',
      ku: 'Nîşana felcê / windakirina hêz û axaftinê hat ragihandin.',
      ar: 'تم الإبلاغ عن علامات محتملة للجلطة أو الشلل.',
    },
  },
  {
    patterns: [
      'şiddetli kanama',
      'siddetli kanama',
      'kanama durmuyor',
      'çok kan kaybediyorum',
      'kan kusuyorum',
      'kan kusma',
      'xwînrijandina giran',
      'xwîn nasekine',
      'xwîn vereşîn',
      'نزيف حاد',
      'نزيف شديد',
      'نزيف لا يتوقف',
      'تقيؤ دم',
    ],
    reason: {
      tr: 'Şiddetli veya durmayan kanama belirtisi bildirildi.',
      ku: 'Nîşana xwînrijandina giran hat ragihandin.',
      ar: 'تم الإبلاغ عن نزيف حاد أو مستمر.',
    },
  },
  {
    patterns: [
      'zehirlenme',
      'zehirlendim',
      'ilaç içti',
      'fazla ilaç',
      'çamaşır suyu',
      'kimyasal yutma',
      'jehrîbûn',
      'jehr xwar',
      'تسمم',
      'تسممت',
      'بلع دواء',
    ],
    reason: {
      tr: 'Zehirlenme şüphesi bildirildi.',
      ku: 'Gumana jehrîbûnê hat ragihandin.',
      ar: 'تم الإبلاغ عن اشتباه في حالة تسمم.',
    },
  },
  {
    patterns: [
      'havale',
      'nöbet geçiriyor',
      'nobet geciriyor',
      'sara nöbeti',
      'kasılma nöbeti',
      'epilepsi krizi',
      'havale derbas dike',
      'تشنج',
      'نوبة صرع',
      'اختلاج',
    ],
    reason: {
      tr: 'Havale / nöbet geçirme belirtisi bildirildi.',
      ku: 'Nîşana havaleyê / krîzê hat ragihandin.',
      ar: 'تم الإبلاغ عن نوبة تشنج أو صرع.',
    },
  },
];


export function checkEmergencyLocal(complaint: string): LocalizedText | null {
  const normalized = foldText(complaint);
  if (!normalized) return null;

  for (const item of EMERGENCY_PATTERNS) {
    for (const pattern of item.patterns) {
      if (containsTerm(normalized, pattern)) {
        return item.reason;
      }
    }
  }
  return null;
}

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
