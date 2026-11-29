import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations.ts';
import type { Language } from '../types/kiosk.ts';

interface StepWelcomeProps {
  language: Language;
  onSelectLanguage: (lang: Language) => void;
  onStart: () => void;
}

const LANGUAGE_OPTIONS: {
  code: Language;
  nativeTitle: string;
  helperLabel: string;
}[] = [
  {
    code: 'tr',
    nativeTitle: 'Türkçe',
    helperLabel: 'Türkçe devam et',
  },
  {
    code: 'ku',
    nativeTitle: 'Kurdî',
    helperLabel: 'Bi Kurmancî berdewam bike',
  },
  {
    code: 'ar',
    nativeTitle: 'العربية',
    helperLabel: 'المتابعة باللغة العربية',
  },
];

export function StepWelcome({
  language,
  onSelectLanguage,
  onStart,
}: StepWelcomeProps) {
  const t = TRANSLATIONS[language];

  return (
    <div className="max-w-5xl mx-auto w-full flex flex-col gap-8">
      <div className="bg-white dark:bg-[#111F36] border-2 border-slate-200 dark:border-slate-700 rounded-3xl p-6 sm:p-10 shadow-sm">
        <div className="max-w-3xl">
          <h2 className="text-[32px] sm:text-[42px] font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-tight [text-wrap:balance]">
            {t.welcome.title}
          </h2>
          <p className="mt-4 text-[22px] sm:text-[24px] leading-relaxed text-slate-700 dark:text-slate-200">
            {t.welcome.subtitle}
          </p>
        </div>

        <div className="mt-8">
          <p className="text-[22px] font-bold text-slate-900 dark:text-slate-100 mb-4">
            {t.welcome.chooseLanguage}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {LANGUAGE_OPTIONS.map((option) => {
              const selected = language === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => onSelectLanguage(option.code)}
                  aria-pressed={selected}
                  dir={option.code === 'ar' ? 'rtl' : 'ltr'}
                  className={`min-h-[96px] p-6 rounded-2xl border-2 text-start transition-all flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400 ${
                    selected
                      ? 'bg-[#005EB8] text-white border-[#005EB8] dark:bg-sky-400 dark:text-slate-950 dark:border-sky-400 shadow-md'
                      : 'bg-slate-50 dark:bg-slate-800/80 text-slate-950 dark:text-white border-slate-300 dark:border-slate-600 hover:border-[#005EB8] dark:hover:border-sky-400'
                  }`}
                >
                  <div>
                    <div className="text-[28px] font-extrabold leading-snug">
                      {option.nativeTitle}
                    </div>
                    <div
                      className={`text-[18px] mt-1 font-medium ${
                        selected
                          ? 'text-sky-100 dark:text-slate-900'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {option.helperLabel}
                    </div>
                  </div>
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 ${
                      selected
                        ? 'bg-white text-[#005EB8] border-white dark:bg-slate-950 dark:text-sky-400 dark:border-slate-950'
                        : 'border-slate-400 dark:border-slate-500'
                    }`}
                  >
                    {selected && <Check className="w-6 h-6" aria-hidden="true" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-start gap-4 max-w-xl">
            <div className="w-12 h-12 rounded-xl bg-sky-100 dark:bg-sky-900/70 text-[#005EB8] dark:text-sky-300 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-7 h-7" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[22px] font-bold text-slate-900 dark:text-white">
                {t.welcome.privacyBadge}
              </p>
              <p className="text-[19px] text-slate-600 dark:text-slate-300 leading-snug mt-1">
                {t.welcome.privacyDetail}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onStart}
            className="min-h-[76px] px-10 rounded-2xl bg-[#005EB8] hover:bg-[#004A94] dark:bg-sky-400 dark:hover:bg-sky-300 text-white dark:text-slate-950 text-[26px] font-extrabold flex items-center justify-center gap-3 shadow-md active:scale-[0.99] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-300"
          >
            <span>{t.welcome.startButton}</span>
            <ArrowRight className="w-7 h-7 rtl:rotate-180 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
