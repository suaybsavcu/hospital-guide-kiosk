import { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Thermometer,
} from 'lucide-react';
import { TRANSLATIONS } from '../data/translations.ts';
import { useMountedRef } from '../hooks/useMountedRef.ts';
import {
  classifyTemperature,
  readPulseSensor,
  readThermometerSensor,
} from '../services/hospitalSystemAdapter.ts';
import type {
  HospitalPatientRecord,
  Language,
  VitalSigns,
} from '../types/kiosk.ts';

interface StepVitalsProps {
  language: Language;
  vitals: VitalSigns;
  patientRecord: HospitalPatientRecord;
  basePulseNeeded: boolean;
  onUpdateVitals: (changes: Partial<VitalSigns>) => void;
  onContinue: () => void;
  onBack: () => void;
  onUserActivity: () => void;
}

export function StepVitals({
  language,
  vitals,
  patientRecord,
  basePulseNeeded,
  onUpdateVitals,
  onContinue,
  onBack,
  onUserActivity,
}: StepVitalsProps) {
  const t = TRANSLATIONS[language];
  const [isMeasuringTemp, setIsMeasuringTemp] = useState(false);
  const [isMeasuringPulse, setIsMeasuringPulse] = useState(false);
  const mounted = useMountedRef();

  const handleMeasureTemp = async (
    preset: 'auto' | 'normal' | 'elevated' | 'high' = 'auto'
  ) => {
    onUserActivity();
    setIsMeasuringTemp(true);
    try {
      const tempC = await readThermometerSensor(preset);
      if (!mounted.current) return;
      const status = classifyTemperature(tempC);
      const nursePulseRequired =
        basePulseNeeded ||
        tempC >= 37.5 ||
        patientRecord.age >= 65 ||
        patientRecord.age <= 7;

      onUpdateVitals({
        temperatureC: tempC,
        temperatureStatus: status,
        nursePulseRequired,
      });
    } finally {
      setIsMeasuringTemp(false);
    }
  };

  const handleMeasurePulse = async (preset: 'auto' | 'normal' | 'high' = 'auto') => {
    onUserActivity();
    setIsMeasuringPulse(true);
    try {
      const bpm = await readPulseSensor(preset);
      if (!mounted.current) return;
      onUpdateVitals({ pulseBpm: bpm });
    } finally {
      setIsMeasuringPulse(false);
    }
  };

  const pulseRequired =
    vitals.nursePulseRequired ||
    basePulseNeeded ||
    (vitals.temperatureC !== null && vitals.temperatureC >= 37.5) ||
    patientRecord.age >= 65 ||
    patientRecord.age <= 7;

  return (
    <div className="max-w-5xl mx-auto w-full flex flex-col gap-6">
      <div className="bg-white dark:bg-[#111F36] border-2 border-slate-200 dark:border-slate-700 rounded-3xl p-6 sm:p-8 shadow-sm">
        <h2 className="text-[30px] sm:text-[36px] font-extrabold text-[#0F172A] dark:text-white [text-wrap:balance]">
          {t.vitals.title}
        </h2>
        <p className="mt-2 text-[22px] text-slate-700 dark:text-slate-200 leading-relaxed">
          {t.vitals.subtitle}
        </p>

        {/* Thermometer Section */}
        <div className="mt-6 p-6 rounded-2xl bg-sky-50/70 dark:bg-[#0D1A2E] border-2 border-sky-300 dark:border-sky-700">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl bg-[#005EB8] dark:bg-sky-400 text-white dark:text-slate-950 flex items-center justify-center shrink-0">
                <Thermometer className="w-9 h-9" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-[26px] font-extrabold text-[#0F172A] dark:text-white">
                  {t.vitals.thermometerTitle}
                </h3>
                <p className="mt-1 text-[22px] text-slate-700 dark:text-slate-200">
                  {t.vitals.thermometerHint}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleMeasureTemp('auto')}
              disabled={isMeasuringTemp}
              className="min-h-[76px] px-8 rounded-2xl bg-[#005EB8] hover:bg-[#004A94] dark:bg-sky-400 dark:hover:bg-sky-300 text-white dark:text-slate-950 text-[24px] font-extrabold flex items-center justify-center gap-3 shadow-md disabled:opacity-70 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-300"
            >
              {isMeasuringTemp ? (
                <>
                  <Loader2 className="w-7 h-7 animate-spin shrink-0" aria-hidden="true" />
                  <span>{t.vitals.measuringTemp}</span>
                </>
              ) : (
                <>
                  <Thermometer className="w-7 h-7 shrink-0" aria-hidden="true" />
                  <span>{t.vitals.measureTempButton}</span>
                </>
              )}
            </button>
          </div>

          {/* Simulation presets for testing different fever levels */}
          <div className="mt-5 pt-4 border-t border-sky-200 dark:border-sky-800 flex flex-wrap items-center gap-3">
            <span className="text-[19px] font-bold text-slate-700 dark:text-slate-300">
              {t.vitals.demoTempLabel}
            </span>
            <button
              type="button"
              disabled={isMeasuringTemp}
              onClick={() => handleMeasureTemp('normal')}
              className="min-h-[64px] px-5 rounded-xl bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-600 text-[20px] font-bold text-slate-900 dark:text-white hover:border-[#005EB8] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8]"
            >
              {t.vitals.demoNormal}
            </button>
            <button
              type="button"
              disabled={isMeasuringTemp}
              onClick={() => handleMeasureTemp('elevated')}
              className="min-h-[64px] px-5 rounded-xl bg-white dark:bg-slate-800 border-2 border-amber-400 dark:border-amber-600 text-[20px] font-bold text-amber-950 dark:text-amber-100 hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8]"
            >
              {t.vitals.demoElevated}
            </button>
            <button
              type="button"
              disabled={isMeasuringTemp}
              onClick={() => handleMeasureTemp('high')}
              className="min-h-[64px] px-5 rounded-xl bg-white dark:bg-slate-800 border-2 border-rose-400 dark:border-rose-600 text-[20px] font-bold text-rose-900 dark:text-rose-100 hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8]"
            >
              {t.vitals.demoHigh}
            </button>
          </div>

          {/* Measured Temperature Result */}
          {vitals.temperatureC !== null && (
            <div
              role="status"
              className={`mt-6 p-6 rounded-2xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                vitals.temperatureStatus === 'high'
                  ? 'bg-rose-600 text-white border-rose-700'
                  : vitals.temperatureStatus === 'elevated'
                    ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-950 dark:text-amber-100 border-amber-500'
                    : 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-950 dark:text-emerald-100 border-emerald-500'
              }`}
            >
              <div>
                <p className="text-[20px] font-bold opacity-90">
                  {t.vitals.measuredTempTitle}
                </p>
                <p className="text-[24px] font-extrabold mt-1">
                  {vitals.temperatureStatus === 'high'
                    ? t.vitals.tempHighLabel
                    : vitals.temperatureStatus === 'elevated'
                      ? t.vitals.tempElevatedLabel
                      : t.vitals.tempNormalLabel}
                </p>
              </div>
              <div
                dir="ltr"
                className="text-[48px] sm:text-[56px] font-extrabold font-mono-tabular leading-none shrink-0"
              >
                {vitals.temperatureC.toFixed(1)} °C
              </div>
            </div>
          )}
        </div>

        {/* Pulse & Nurse Guidance Section */}
        {vitals.temperatureC !== null && (
          <div
            className={`mt-6 p-6 rounded-2xl border-2 ${
              pulseRequired
                ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-500'
                : 'bg-slate-50 dark:bg-[#0D1A2E] border-slate-300 dark:border-slate-700'
            }`}
          >
            <div className="flex items-start gap-4">
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${
                  pulseRequired
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white'
                }`}
              >
                {pulseRequired ? (
                  <AlertTriangle className="w-8 h-8" aria-hidden="true" />
                ) : (
                  <Activity className="w-8 h-8" aria-hidden="true" />
                )}
              </div>
              <div className="flex-1">
                <h3 className="text-[24px] font-extrabold text-[#0F172A] dark:text-white">
                  {t.vitals.pulseSectionTitle}
                </h3>
                <p className="mt-2 text-[22px] font-bold text-[#0F172A] dark:text-slate-100 leading-snug">
                  {pulseRequired
                    ? t.vitals.pulseNurseRequired
                    : t.vitals.pulseNurseOptional}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    disabled={isMeasuringPulse}
                    onClick={() => handleMeasurePulse('auto')}
                    className="min-h-[64px] px-6 rounded-xl bg-[#005EB8] hover:bg-[#004A94] dark:bg-sky-400 dark:hover:bg-sky-300 text-white dark:text-slate-950 text-[22px] font-bold flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8]"
                  >
                    {isMeasuringPulse ? (
                      <>
                        <Loader2 className="w-6 h-6 animate-spin shrink-0" aria-hidden="true" />
                        <span>{t.vitals.measuringPulse}</span>
                      </>
                    ) : (
                      <>
                        <Activity className="w-6 h-6 shrink-0" aria-hidden="true" />
                        <span>{t.vitals.measurePulseButton}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    disabled={isMeasuringPulse}
                    onClick={() => handleMeasurePulse('normal')}
                    className="min-h-[64px] px-4 rounded-xl bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-600 text-[20px] font-bold text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8]"
                  >
                    {t.vitals.pulseDemoNormal}
                  </button>

                  <button
                    type="button"
                    disabled={isMeasuringPulse}
                    onClick={() => handleMeasurePulse('high')}
                    className="min-h-[64px] px-4 rounded-xl bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-600 text-[20px] font-bold text-slate-900 dark:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8]"
                  >
                    {t.vitals.pulseDemoHigh}
                  </button>
                </div>

                {vitals.pulseBpm !== null && (
                  <p className="mt-4 text-[24px] font-extrabold text-emerald-800 dark:text-emerald-300 flex items-center gap-2.5">
                    <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
                    <span>
                      {t.vitals.measuredPulseLabel}:{' '}
                      <span dir="ltr" className="font-mono-tabular">
                        {vitals.pulseBpm} /dk
                      </span>
                    </span>
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[72px] px-8 rounded-2xl border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 text-[22px] font-bold flex items-center justify-center gap-3 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400"
          >
            <ArrowLeft className="w-6 h-6 rtl:rotate-180 shrink-0" aria-hidden="true" />
            <span>{t.vitals.backButton}</span>
          </button>

          <button
            type="button"
            onClick={onContinue}
            disabled={vitals.temperatureC === null}
            className="min-h-[72px] px-10 rounded-2xl bg-[#005EB8] hover:bg-[#004A94] dark:bg-sky-400 dark:hover:bg-sky-300 text-white dark:text-slate-950 text-[24px] font-extrabold flex items-center justify-center gap-3 shadow-md disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-300"
          >
            <span>{t.vitals.continueButton}</span>
            <ArrowRight className="w-7 h-7 rtl:rotate-180 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
