import { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Delete,
  Loader2,
  ShieldCheck,
  Star,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { TRANSLATIONS } from '../data/translations.ts';
import { useMountedRef } from '../hooks/useMountedRef.ts';
import {
  DEMO_CHIP_PROFILES,
  fetchPatientFromHospitalSystem,
  readChipIdCard,
} from '../services/hospitalSystemAdapter.ts';
import type {
  HospitalPatientRecord,
  InsuranceType,
  Language,
} from '../types/kiosk.ts';
import { validateTcKimlik } from '../utils/tcKimlik.ts';

interface StepIdentityProps {
  language: Language;
  tcKimlik: string;
  patientRecord: HospitalPatientRecord | null;
  insurance: InsuranceType;
  onChangeTc: (value: string) => void;
  onVerifiedPatient: (record: HospitalPatientRecord) => void;
  onChangeInsurance: (insurance: InsuranceType) => void;
  onContinue: () => void;
  onBack: () => void;
  onUserActivity: () => void;
}

const KEYPAD_DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

export function StepIdentity({
  language,
  tcKimlik,
  patientRecord,
  insurance,
  onChangeTc,
  onVerifiedPatient,
  onChangeInsurance,
  onContinue,
  onBack,
  onUserActivity,
}: StepIdentityProps) {
  const t = TRANSLATIONS[language];
  const validation = validateTcKimlik(tcKimlik);
  const [isReadingChip, setIsReadingChip] = useState(false);
  const [isVerifyingManual, setIsVerifyingManual] = useState(false);
  const mounted = useMountedRef();
  const currentTcRef = useRef(tcKimlik);
  currentTcRef.current = tcKimlik;

  const handleDigit = (digit: string) => {
    onUserActivity();
    if (tcKimlik.length >= 11) return;
    onChangeTc(tcKimlik + digit);
  };

  const handleBackspace = () => {
    onUserActivity();
    if (tcKimlik.length === 0) return;
    onChangeTc(tcKimlik.slice(0, -1));
  };

  const handleClear = () => {
    onUserActivity();
    onChangeTc('');
  };

  const handleChipScan = async (profileId?: string) => {
    onUserActivity();
    setIsReadingChip(true);
    try {
      const record = await readChipIdCard(profileId);
      if (!mounted.current) return;
      onChangeTc(record.tcKimlik);
      onVerifiedPatient(record);
    } finally {
      setIsReadingChip(false);
    }
  };

  const handleVerifyManual = async () => {
    onUserActivity();
    if (!validation.valid) return;
    setIsVerifyingManual(true);
    try {
      const record = await fetchPatientFromHospitalSystem(tcKimlik, 'manual');
      // The digits can be edited while the lookup runs; never pair a record with another ID.
      if (!mounted.current || record.tcKimlik !== currentTcRef.current) return;
      onVerifiedPatient(record);
    } finally {
      setIsVerifyingManual(false);
    }
  };

  const formattedDisplay = tcKimlik
    .padEnd(11, '•')
    .split('')
    .map((ch, idx) => (idx === 3 || idx === 6 || idx === 9 ? ` ${ch}` : ch))
    .join('');

  let statusMessage = '';
  let statusKind: 'neutral' | 'valid' | 'error' = 'neutral';

  if (tcKimlik.length === 0) {
    statusKind = 'neutral';
  } else if (tcKimlik[0] === '0') {
    statusKind = 'error';
    statusMessage = t.identity.invalidZeroStart;
  } else if (tcKimlik.length < 11) {
    statusKind = 'neutral';
    statusMessage = `${tcKimlik.length} / 11 ${t.identity.digitsProgress}`;
  } else if (validation.valid) {
    statusKind = 'valid';
    statusMessage = t.identity.validMessage;
  } else {
    statusKind = 'error';
    statusMessage =
      validation.reason === 'zero_start'
        ? t.identity.invalidZeroStart
        : t.identity.invalidChecksum;
  }

  return (
    <div className="max-w-5xl mx-auto w-full flex flex-col gap-6">
      <div className="bg-white dark:bg-[#111F36] border-2 border-slate-200 dark:border-slate-700 rounded-3xl p-6 sm:p-8 shadow-sm">
        <h2 className="text-[30px] sm:text-[36px] font-extrabold text-[#0F172A] dark:text-white [text-wrap:balance]">
          {t.identity.title}
        </h2>
        <p className="mt-2 text-[22px] text-slate-700 dark:text-slate-200 leading-relaxed">
          {t.identity.subtitle}
        </p>

        {/* Verified Hospital Record Card */}
        {patientRecord && (
          <div
            role="status"
            className={`mt-6 p-6 rounded-2xl border-2 ${
              patientRecord.isPriority
                ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-500 dark:border-amber-500'
                : 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 dark:border-emerald-600'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-black/10 dark:border-white/15">
              <div className="flex items-center gap-3">
                <UserCheck
                  className="w-8 h-8 text-[#005EB8] dark:text-sky-300 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[20px] font-bold text-slate-700 dark:text-slate-200">
                    {t.identity.systemVerifiedTitle}
                  </p>
                  <p className="text-[26px] font-extrabold text-[#0F172A] dark:text-white">
                    {patientRecord.maskedFullName}
                  </p>
                </div>
              </div>

              <div
                className={`px-5 py-3 rounded-xl text-[22px] font-extrabold flex items-center gap-2 ${
                  patientRecord.isPriority
                    ? 'bg-amber-600 text-white'
                    : 'bg-emerald-700 text-white'
                }`}
              >
                {patientRecord.isPriority && (
                  <Star className="w-6 h-6 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {patientRecord.isPriority
                    ? t.identity.priorityYes
                    : t.identity.priorityNo}
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-[22px]">
              <div>
                <p className="text-[18px] font-semibold text-slate-600 dark:text-slate-300">
                  {t.identity.ageLabel} / {t.identity.genderLabel}
                </p>
                <p className="font-extrabold text-[#0F172A] dark:text-white font-mono-tabular">
                  {patientRecord.age} {t.identity.yearsUnit} ·{' '}
                  {patientRecord.gender === 'M'
                    ? t.identity.genderMale
                    : t.identity.genderFemale}
                </p>
              </div>

              <div>
                <p className="text-[18px] font-semibold text-slate-600 dark:text-slate-300">
                  {t.identity.priorityLabel}
                </p>
                <p className="font-bold text-[#0F172A] dark:text-white">
                  {patientRecord.priorityReasons.length > 0
                    ? patientRecord.priorityReasons
                        .map((r) => t.priorityReasons[r])
                        .join(' · ')
                    : t.priorityReasons.none}
                </p>
              </div>

              <div>
                <p className="text-[18px] font-semibold text-slate-600 dark:text-slate-300">
                  {t.identity.chronicLabel}
                </p>
                <p className="font-bold text-[#0F172A] dark:text-white">
                  {patientRecord.chronicConditions[language]}
                </p>
              </div>
            </div>

            {/* Insurance quick confirmation */}
            <div className="mt-5 pt-4 border-t border-black/10 dark:border-white/15">
              <p className="text-[20px] font-bold text-slate-800 dark:text-slate-100 mb-3">
                {t.identity.insuranceLabel}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(['sgk', 'private', 'none'] as const).map((ins) => {
                  const active = insurance === ins;
                  return (
                    <button
                      key={ins}
                      type="button"
                      onClick={() => {
                        onUserActivity();
                        onChangeInsurance(ins);
                      }}
                      aria-pressed={active}
                      className={`min-h-[64px] px-4 rounded-xl border-2 text-[22px] font-bold transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400 ${
                        active
                          ? 'bg-[#005EB8] text-white border-[#005EB8] dark:bg-sky-400 dark:text-slate-950 dark:border-sky-400'
                          : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-slate-300 dark:border-slate-600'
                      }`}
                    >
                      {t.identity.insuranceOptions[ins]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Two Methods: Chip Card Reader + Manual Keypad */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Method 1: Chip Reader */}
          <div className="p-6 rounded-2xl bg-sky-50/70 dark:bg-[#0D1A2E] border-2 border-sky-300 dark:border-sky-700 flex flex-col justify-between gap-5">
            <div>
              <h3 className="text-[24px] font-extrabold text-[#004A94] dark:text-sky-300 flex items-center gap-3">
                <CreditCard className="w-8 h-8 shrink-0" aria-hidden="true" />
                <span>{t.identity.chipTitle}</span>
              </h3>
              <p className="mt-2 text-[22px] text-slate-700 dark:text-slate-200 leading-snug">
                {t.identity.chipSubtitle}
              </p>

              <button
                type="button"
                onClick={() => handleChipScan()}
                disabled={isReadingChip}
                className="mt-5 w-full min-h-[76px] px-6 rounded-2xl bg-[#005EB8] hover:bg-[#004A94] dark:bg-sky-400 dark:hover:bg-sky-300 text-white dark:text-slate-950 text-[24px] font-extrabold flex items-center justify-center gap-3 shadow-md disabled:opacity-70 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-300"
              >
                {isReadingChip ? (
                  <>
                    <Loader2 className="w-7 h-7 animate-spin shrink-0" aria-hidden="true" />
                    <span>{t.identity.chipScanning}</span>
                  </>
                ) : (
                  <>
                    <CreditCard className="w-7 h-7 shrink-0" aria-hidden="true" />
                    <span>{t.identity.chipScanButton}</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-4 border-t border-sky-200 dark:border-sky-800">
              <p className="text-[19px] font-bold text-slate-700 dark:text-slate-300 mb-2">
                {t.identity.chipDemoHint}
              </p>
              <div className="flex flex-col gap-2">
                {DEMO_CHIP_PROFILES.map((profile) => (
                  <button
                    key={profile.id}
                    type="button"
                    disabled={isReadingChip}
                    onClick={() => handleChipScan(profile.id)}
                    className="min-h-[64px] px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-600 hover:border-[#005EB8] dark:hover:border-sky-400 text-start text-[20px] font-bold text-slate-900 dark:text-white transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400"
                  >
                    {profile.label[language]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Method 2: Manual Keypad + Verify */}
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-[#0D1A2E] border-2 border-slate-300 dark:border-slate-700 flex flex-col">
            <h3 className="text-[24px] font-extrabold text-[#0F172A] dark:text-white">
              {t.identity.manualTitle}
            </h3>

            <div className="mt-4 p-4 rounded-2xl bg-white dark:bg-[#0A1526] border-2 border-slate-300 dark:border-slate-600 text-center">
              <div
                dir="ltr"
                aria-live="polite"
                className="font-mono-tabular text-[28px] sm:text-[34px] font-bold tracking-[0.12em] text-[#0F172A] dark:text-white select-none"
              >
                {formattedDisplay}
              </div>
            </div>

            <div className="mt-3 min-h-[36px] flex items-center justify-center">
              {statusKind === 'valid' && (
                <p className="text-[20px] font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                  <span>{statusMessage}</span>
                </p>
              )}
              {statusKind === 'error' && (
                <p
                  role="alert"
                  className="text-[20px] font-bold text-rose-700 dark:text-rose-300 flex items-center gap-2"
                >
                  <AlertCircle className="w-6 h-6 shrink-0" aria-hidden="true" />
                  <span>{statusMessage}</span>
                </p>
              )}
              {statusKind === 'neutral' && statusMessage && (
                <p className="text-[20px] font-semibold text-slate-600 dark:text-slate-300 font-mono-tabular">
                  {statusMessage}
                </p>
              )}
            </div>

            <div
              dir="ltr"
              className="mt-3 grid grid-cols-3 gap-2.5"
              role="group"
              aria-label="Numeric Keypad"
            >
              {KEYPAD_DIGITS.map((digit) => (
                <button
                  key={digit}
                  type="button"
                  onClick={() => handleDigit(digit)}
                  className="min-h-[68px] rounded-xl bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-600 hover:bg-sky-50 dark:hover:bg-slate-700 hover:border-[#005EB8] dark:hover:border-sky-400 active:scale-[0.97] text-[28px] font-extrabold font-mono-tabular text-slate-950 dark:text-white transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400"
                >
                  {digit}
                </button>
              ))}

              <button
                type="button"
                onClick={handleClear}
                className="min-h-[68px] rounded-xl bg-rose-50 dark:bg-rose-950/70 border-2 border-rose-300 dark:border-rose-800 hover:bg-rose-100 text-[20px] font-bold text-rose-900 dark:text-rose-100 flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400"
              >
                <Trash2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{t.identity.clear}</span>
              </button>

              <button
                type="button"
                onClick={() => handleDigit('0')}
                className="min-h-[68px] rounded-xl bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-600 hover:bg-sky-50 dark:hover:bg-slate-700 hover:border-[#005EB8] dark:hover:border-sky-400 active:scale-[0.97] text-[28px] font-extrabold font-mono-tabular text-slate-950 dark:text-white transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400"
              >
                0
              </button>

              <button
                type="button"
                onClick={handleBackspace}
                className="min-h-[68px] rounded-xl bg-amber-50 dark:bg-amber-950/70 border-2 border-amber-400 dark:border-amber-700 hover:bg-amber-100 text-[20px] font-bold text-amber-950 dark:text-amber-100 flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400"
              >
                <Delete className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>{t.identity.backspace}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleVerifyManual}
              disabled={!validation.valid || isVerifyingManual}
              className="mt-4 min-h-[68px] px-5 rounded-2xl bg-slate-900 dark:bg-sky-500 text-white dark:text-slate-950 text-[22px] font-extrabold flex items-center justify-center gap-2.5 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-300"
            >
              {isVerifyingManual ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin shrink-0" aria-hidden="true" />
                  <span>{t.identity.verifyingSystem}</span>
                </>
              ) : (
                <span>{t.identity.verifySystemButton}</span>
              )}
            </button>
          </div>
        </div>

        <p className="mt-6 text-[20px] text-slate-600 dark:text-slate-300 flex items-center justify-center gap-2.5 text-center">
          <ShieldCheck className="w-6 h-6 text-[#005EB8] dark:text-sky-300 shrink-0" aria-hidden="true" />
          <span>{t.identity.privacyNote}</span>
        </p>

        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[72px] px-8 rounded-2xl border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 text-[22px] font-bold flex items-center justify-center gap-3 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400"
          >
            <ArrowLeft className="w-6 h-6 rtl:rotate-180 shrink-0" aria-hidden="true" />
            <span>{t.identity.backButton}</span>
          </button>

          <button
            type="button"
            onClick={onContinue}
            disabled={!patientRecord}
            className="min-h-[72px] px-10 rounded-2xl bg-[#005EB8] hover:bg-[#004A94] dark:bg-sky-400 dark:hover:bg-sky-300 text-white dark:text-slate-950 text-[24px] font-extrabold flex items-center justify-center gap-3 shadow-md disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-300"
          >
            <span>{t.identity.continueButton}</span>
            <ArrowRight className="w-7 h-7 rtl:rotate-180 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
