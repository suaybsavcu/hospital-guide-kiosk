import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  HelpCircle,
  PhoneCall,
  RotateCcw,
  Star,
  Stethoscope,
} from 'lucide-react';
import { TRANSLATIONS } from '../data/translations.ts';
import type { Language, Polyclinic, TriageResult } from '../types/kiosk.ts';

interface StepResultProps {
  language: Language;
  result: TriageResult;
  isPriority: boolean;
  onSelectClinic: (clinic: Polyclinic) => void;
  onBack: () => void;
  onBackToComplaint: () => void;
  onRestart: () => void;
}

export function StepResult({
  language,
  result,
  isPriority,
  onSelectClinic,
  onBack,
  onBackToComplaint,
  onRestart,
}: StepResultProps) {
  const t = TRANSLATIONS[language];

  return (
    <div className="max-w-5xl mx-auto w-full flex flex-col gap-6">
      {result.status === 'emergency' ? (
        <div
          role="alert"
          className="bg-[#B91C1C] dark:bg-[#7F1D1D] border-4 border-[#DC2626] dark:border-red-500 rounded-3xl p-6 sm:p-10 text-white shadow-lg"
        >
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="w-20 h-20 rounded-2xl bg-white text-[#B91C1C] flex items-center justify-center shrink-0">
              <PhoneCall className="w-11 h-11" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <p className="text-[22px] font-bold tracking-wide text-red-100">
                {t.result.emergencyTitle}
              </p>
              <h2 className="mt-1 text-[34px] sm:text-[46px] font-extrabold leading-tight [text-wrap:balance]">
                {t.result.emergencyAction}
              </h2>
              {result.emergencyReason && (
                <p className="mt-4 text-[24px] font-bold text-white bg-black/25 rounded-2xl p-4 border border-white/25">
                  {result.emergencyReason[language]}
                </p>
              )}
              <p className="mt-4 text-[22px] leading-relaxed text-red-50">
                {t.result.emergencyInstruction}
              </p>
              <p className="mt-3 text-[22px] font-bold text-amber-200">
                {t.result.emergencyStoppedNote}
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/25 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={onRestart}
              className="min-h-[72px] px-8 rounded-2xl bg-white text-[#991B1B] hover:bg-red-50 text-[24px] font-extrabold flex items-center gap-3 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
            >
              <RotateCcw className="w-7 h-7 shrink-0" aria-hidden="true" />
              <span>{t.result.restartButton}</span>
            </button>
          </div>
        </div>
      ) : result.status === 'uncertain' || result.clinics.length === 0 ? (
        <div className="bg-white dark:bg-[#111F36] border-2 border-amber-400 dark:border-amber-600 rounded-3xl p-6 sm:p-10 shadow-sm">
          <div className="flex items-start gap-5">
            <div className="w-16 h-16 rounded-2xl bg-amber-100 dark:bg-amber-900/70 text-amber-900 dark:text-amber-200 flex items-center justify-center shrink-0">
              <HelpCircle className="w-9 h-9" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[22px] font-bold text-amber-900 dark:text-amber-200">
                {t.result.uncertainTitle}
              </p>
              <h2 className="mt-1 text-[30px] sm:text-[38px] font-extrabold text-[#0F172A] dark:text-white [text-wrap:balance]">
                {t.result.uncertainMessage}
              </h2>
              <p className="mt-4 text-[22px] leading-relaxed text-slate-700 dark:text-slate-200">
                {t.result.uncertainHint}
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackToComplaint}
              className="min-h-[72px] px-8 rounded-2xl bg-[#005EB8] hover:bg-[#004A94] dark:bg-sky-400 dark:hover:bg-sky-300 text-white dark:text-slate-950 text-[24px] font-extrabold flex items-center justify-center gap-3 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-300"
            >
              <ArrowLeft className="w-7 h-7 rtl:rotate-180 shrink-0" aria-hidden="true" />
              <span>{t.result.retryComplaint}</span>
            </button>

            <button
              type="button"
              onClick={onRestart}
              className="min-h-[72px] px-8 rounded-2xl border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 text-[22px] font-bold flex items-center justify-center gap-3 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400"
            >
              <RotateCcw className="w-6 h-6 shrink-0" aria-hidden="true" />
              <span>{t.result.restartButton}</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#111F36] border-2 border-slate-200 dark:border-slate-700 rounded-3xl p-6 sm:p-8 shadow-sm">
          {isPriority && (
            <div className="mb-6 p-4 rounded-2xl bg-amber-500 text-slate-950 flex items-center gap-3 text-[22px] font-extrabold">
              <Star className="w-7 h-7 shrink-0" aria-hidden="true" />
              <span>{t.result.priorityBanner}</span>
            </div>
          )}

          <h2 className="text-[30px] sm:text-[36px] font-extrabold text-[#0F172A] dark:text-white [text-wrap:balance]">
            {t.result.clinicsTitle}
          </h2>
          <p className="mt-2 text-[22px] text-slate-700 dark:text-slate-200">
            {t.result.clinicsSubtitle}
          </p>

          <div className="mt-6 flex flex-col gap-4">
            {result.clinics.map((match, index) => (
              <button
                key={match.clinic.id}
                type="button"
                onClick={() => onSelectClinic(match.clinic)}
                className="min-h-[116px] w-full p-6 rounded-2xl border-2 border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/80 hover:border-[#005EB8] dark:hover:border-sky-400 hover:bg-sky-50/70 dark:hover:bg-sky-950/50 text-start transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-14 h-14 rounded-xl text-[24px] font-extrabold font-mono-tabular flex items-center justify-center shrink-0 ${
                      match.clinic.zone === 'yellow'
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-emerald-700 text-white'
                    }`}
                  >
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-[19px] font-extrabold text-slate-700 dark:text-slate-300">
                      {t.result.zoneLabels[match.clinic.zone]} ·{' '}
                      {match.clinic.roomLabel[language]}
                    </p>
                    <h3 className="text-[26px] font-extrabold text-[#0F172A] dark:text-white leading-snug mt-0.5">
                      {match.clinic.name[language]}
                    </h3>
                    <p className="mt-1.5 text-[21px] font-bold text-[#005EB8] dark:text-sky-300 flex items-center gap-2">
                      <Stethoscope className="w-6 h-6 shrink-0" aria-hidden="true" />
                      <span>
                        {t.result.doctorLabel}: {match.clinic.doctorTitle[language]}
                      </span>
                    </p>
                    <p className="mt-1 text-[20px] font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                      <Building2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span>{match.clinic.location[language]}</span>
                    </p>
                    <p className="mt-2 text-[22px] text-slate-700 dark:text-slate-200 leading-snug">
                      {match.reason[language]}
                    </p>
                  </div>
                </div>

                <div className="min-h-[68px] px-6 rounded-xl bg-[#005EB8] dark:bg-sky-400 text-white dark:text-slate-950 text-[22px] font-bold flex items-center justify-center gap-2 whitespace-nowrap shrink-0">
                  <span>{t.result.selectClinicButton}</span>
                  <ArrowRight className="w-6 h-6 rtl:rotate-180 shrink-0" aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBack}
              className="min-h-[68px] px-8 rounded-2xl border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 text-[22px] font-bold flex items-center gap-3 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400"
            >
              <ArrowLeft className="w-6 h-6 rtl:rotate-180 shrink-0" aria-hidden="true" />
              <span>{t.result.backButton}</span>
            </button>
          </div>
        </div>
      )}

      {/* Mandatory non-diagnosis disclaimer */}
      <div
        role="note"
        className="p-5 rounded-2xl bg-sky-50 dark:bg-slate-800/90 border-2 border-sky-300 dark:border-slate-600 flex items-start gap-4"
      >
        <AlertTriangle
          className="w-8 h-8 text-[#005EB8] dark:text-sky-300 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p className="text-[22px] font-bold text-[#0F172A] dark:text-white leading-snug">
          {t.result.disclaimer}
        </p>
      </div>
    </div>
  );
}
