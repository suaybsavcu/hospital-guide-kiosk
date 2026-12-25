import type {
  HospitalPatientRecord,
  Language,
  PriorityReason,
  VitalSigns,
} from '../types/kiosk.ts';

/**
 * Hospital System (HBYS / MERNİS / Kiosk Hardware) Integration Adapter.
 * Replace these simulated adapters with real hospital REST/WebSocket/PC-SC
 * smart-card and medical sensor bridges in production deployment.
 */

export interface DemoChipProfile {
  id: string;
  tcKimlik: string;
  label: Record<Language, string>;
  record: Omit<HospitalPatientRecord, 'tcKimlik' | 'readMethod'>;
}

// Valid 11-digit Turkish ID checksum numbers for demo chip-card testing
export const DEMO_CHIP_PROFILES: DemoChipProfile[] = [
  {
    id: 'elderly',
    tcKimlik: '10000000146',
    label: {
      tr: 'Örnek Çip Kart 1 · 72 Yaş (Öncelikli)',
      ku: 'Karta Çîpê 1 · 72 Salî (Pêşîn)',
      ar: 'بطاقة شريحة 1 · العمر 72 (أولوية)',
    },
    record: {
      maskedFullName: 'M***** K****',
      age: 72,
      gender: 'M',
      isPriority: true,
      priorityReasons: ['elderly_65_plus'],
      chronicConditions: {
        tr: 'Hipertansiyon kaydı mevcut',
        ku: 'Qeyda tansiyona bilind heye',
        ar: 'يوجد سجل ارتفاع ضغط الدم',
      },
      defaultInsurance: 'sgk',
    },
  },
  {
    id: 'child',
    tcKimlik: '23456789060',
    label: {
      tr: 'Örnek Çip Kart 2 · 5 Yaş Çocuk (Öncelikli)',
      ku: 'Karta Çîpê 2 · Zarokê 5 Salî (Pêşîn)',
      ar: 'بطاقة شريحة 2 · طفل 5 سنوات (أولوية)',
    },
    record: {
      maskedFullName: 'Z***** D****',
      age: 5,
      gender: 'F',
      isPriority: true,
      priorityReasons: ['child_under_7'],
      chronicConditions: {
        tr: 'Bilinen kronik hastalık yok',
        ku: 'Nexweşiya kronîk a naskirî tuneye',
        ar: 'لا توجد أمراض مزمنة مسجلة',
      },
      defaultInsurance: 'sgk',
    },
  },
  {
    id: 'adult',
    tcKimlik: '12345678950',
    label: {
      tr: 'Örnek Çip Kart 3 · 34 Yaş (Normal)',
      ku: 'Karta Çîpê 3 · 34 Salî (Asayî)',
      ar: 'بطاقة شريحة 3 · العمر 34 (عادي)',
    },
    record: {
      maskedFullName: 'A***** Y****',
      age: 34,
      gender: 'M',
      isPriority: false,
      priorityReasons: [],
      chronicConditions: {
        tr: 'Bilinen kronik hastalık yok',
        ku: 'Nexweşiya kronîk a naskirî tuneye',
        ar: 'لا توجد أمراض مزمنة مسجلة',
      },
      defaultInsurance: 'private',
    },
  },
];

export async function readChipIdCard(
  profileId?: string
): Promise<HospitalPatientRecord> {
  await new Promise((resolve) => setTimeout(resolve, 650));
  const selected =
    DEMO_CHIP_PROFILES.find((p) => p.id === profileId) ?? DEMO_CHIP_PROFILES[0];
  return {
    tcKimlik: selected.tcKimlik,
    ...selected.record,
    readMethod: 'chip',
  };
}

export async function fetchPatientFromHospitalSystem(
  tcKimlik: string,
  readMethod: 'chip' | 'manual'
): Promise<HospitalPatientRecord> {
  await new Promise((resolve) => setTimeout(resolve, 450));

  const matchedDemo = DEMO_CHIP_PROFILES.find((p) => p.tcKimlik === tcKimlik);
  if (matchedDemo) {
    return {
      tcKimlik,
      ...matchedDemo.record,
      readMethod,
    };
  }

  // Deterministic simulated demographic profile derived from ID digits (never persisted)
  const seed = Number(tcKimlik.slice(-2)) || 28;
  const age = 18 + (seed % 64); // 18..81
  const gender: 'M' | 'F' = Number(tcKimlik[9]) % 2 === 0 ? 'F' : 'M';
  const priorityReasons: PriorityReason[] = [];

  if (age >= 65) {
    priorityReasons.push('elderly_65_plus');
  } else if (seed % 11 === 0) {
    priorityReasons.push('disability');
  }

  return {
    tcKimlik,
    maskedFullName: 'H***** K****',
    age,
    gender,
    isPriority: priorityReasons.length > 0,
    priorityReasons,
    chronicConditions:
      age >= 65
        ? {
            tr: 'Düzenli takip kaydı mevcut',
            ku: 'Qeyda şopandina birêkûpêk heye',
            ar: 'يوجد سجل متابعة طبية منتظمة',
          }
        : {
            tr: 'Kayıtlı kronik hastalık bildirilmedi',
            ku: 'Nexweşiya kronîk nehat ragihandin',
            ar: 'لا توجد أمراض مزمنة مسجلة',
          },
    defaultInsurance: seed % 5 === 0 ? 'private' : 'sgk',
    readMethod,
  };
}

export function classifyTemperature(tempC: number): VitalSigns['temperatureStatus'] {
  if (tempC >= 38.5) return 'high';
  if (tempC >= 37.5) return 'elevated';
  return 'normal';
}

export async function readThermometerSensor(
  preset: 'auto' | 'normal' | 'elevated' | 'high' = 'auto'
): Promise<number> {
  await new Promise((resolve) => setTimeout(resolve, 750));
  if (preset === 'normal') return 36.6;
  if (preset === 'elevated') return 37.9;
  if (preset === 'high') return 39.1;
  const candidates = [36.6, 37.8, 38.7];
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export async function readPulseSensor(
  preset: 'auto' | 'normal' | 'high' = 'auto'
): Promise<number> {
  await new Promise((resolve) => setTimeout(resolve, 700));
  if (preset === 'normal') return 78;
  if (preset === 'high') return 114;
  return Math.random() > 0.45 ? 82 : 110;
}
