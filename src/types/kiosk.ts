export type Language = 'tr' | 'ku' | 'ar';

export type ThemeMode = 'light' | 'dark';

export type KioskStep =
  | 'welcome'
  | 'complaint'
  | 'identity'
  | 'vitals'
  | 'result'
  | 'ticket';

export type PolyclinicId =
  | 'ACIL_YESIL_1'
  | 'ACIL_YESIL_2'
  | 'ACIL_SARI_DAHILIYE'
  | 'ACIL_SARI_TRAVMA'
  | 'ACIL_COCUK'
  | 'ACIL_KADIN_DOGUM'
  | 'ACIL_KBB_GOZ';

export type TriageZone = 'green' | 'yellow' | 'red';

export interface LocalizedText {
  tr: string;
  ku: string;
  ar: string;
}

export interface Polyclinic {
  id: PolyclinicId;
  queuePrefix: string;
  zone: TriageZone;
  doctorTitle: LocalizedText;
  roomLabel: LocalizedText;
  name: LocalizedText;
  location: LocalizedText;
  guidance: LocalizedText;
  requiresPulseCheck: boolean;
  keywords: {
    tr: string[];
    ku: string[];
    ar: string[];
  };
}

export interface PolyclinicMatch {
  clinic: Polyclinic;
  reason: LocalizedText;
}

export type TriageStatus = 'emergency' | 'matched' | 'uncertain';

export interface TriageResult {
  status: TriageStatus;
  emergencyReason?: LocalizedText;
  clinics: PolyclinicMatch[];
  needsPulseCheck: boolean;
  source: 'local' | 'ai';
}

export type InsuranceType = 'sgk' | 'private' | 'none';

export type PriorityReason =
  | 'none'
  | 'elderly_65_plus'
  | 'child_under_7'
  | 'pregnant'
  | 'disability'
  | 'high_fever'
  | 'veteran_relative';

export interface HospitalPatientRecord {
  tcKimlik: string;
  maskedFullName: string;
  age: number;
  gender: 'M' | 'F';
  isPriority: boolean;
  priorityReasons: PriorityReason[];
  chronicConditions: LocalizedText;
  defaultInsurance: InsuranceType;
  readMethod: 'chip' | 'manual';
}

export interface VitalSigns {
  temperatureC: number | null;
  temperatureStatus: 'normal' | 'elevated' | 'high' | null;
  pulseBpm: number | null;
  nursePulseRequired: boolean;
}

export interface QueueTicket {
  queueNumber: string;
  clinic: Polyclinic;
  complaintNote: string;
  patientRecord: HospitalPatientRecord;
  vitals: VitalSigns;
  maskedTc: string;
  insurance: InsuranceType;
  isPriority: boolean;
  priorityReasons: PriorityReason[];
  issuedAt: string;
}
