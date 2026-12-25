import type { LocalizedText } from '../types/kiosk.ts';
import { containsTerm, foldText } from './textMatch.ts';

/** Red-flag symptoms, shared by the kiosk screen and the /api/triage server gate. */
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
