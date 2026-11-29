import { Moon, RotateCcw, Sun } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations.ts';
import type { KioskStep, Language, ThemeMode } from '../types/kiosk.ts';

interface KioskHeaderProps {
  language: Language;
  step: KioskStep;
  theme: ThemeMode;
  secondsRemaining: number;
  showInactivityWarning: boolean;
  onSelectLanguage: (lang: Language) => void;
  onToggleTheme: () => void;
  onReset: () => void;
  onStayActive: () => void;
}

const STEPS_ORDER: KioskStep[] = [
  'welcome',
  'complaint',
  'identity',
  'vitals',
  'result',
  'ticket',
];

export function KioskHeader({
  language,
  step,
  theme,
  secondsRemaining,
  showInactivityWarning,
  onSelectLanguage,
  onToggleTheme,
  onReset,
  onStayActive,
}: KioskHeaderProps) {
  const t = TRANSLATIONS[language];
  const currentIndex = STEPS_ORDER.indexOf(step);

  return (
    <header className="w-full border-b border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0F1B2E] print:hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <div
            aria-hidden="true"
            className="w-14 h-14 rounded-xl bg-[#005EB8] dark:bg-sky-500 text-white dark:text-slate-950 flex items-center justify-center shrink-0"
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </div>
          <div className="min-w-0">
            <h1 className="text-[24px] sm:text-[26px] font-extrabold tracking-tight text-[#0F172A] dark:text-white leading-tight truncate">
              {t.appName}
            </h1>
            <p className="text-[18px] text-slate-600 dark:text-slate-300 truncate">
              {t.hospitalSubtitle}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {step !== 'welcome' && (
            <div
              className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-xl p-1 border border-slate-200 dark:border-slate-700"
              role="group"
              aria-label={t.welcome.chooseLanguage}
            >
              {(
                [
                  { code: 'tr', label: 'TR' },
                  { code: 'ku', label: 'KU' },
                  { code: 'ar', label: 'AR' },
                ] as const
              ).map((item) => {
                const active = language === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onSelectLanguage(item.code)}
                    className={`min-h-[64px] px-5 rounded-lg text-[22px] font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400 ${
                      active
                        ? 'bg-[#005EB8] text-white dark:bg-sky-400 dark:text-slate-950'
                        : 'text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.header.themeLight : t.header.themeDark}
            className="min-h-[64px] px-5 rounded-xl border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-2.5 text-[22px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400"
          >
            {theme === 'dark' ? (
              <Sun className="w-6 h-6 shrink-0" aria-hidden="true" />
            ) : (
              <Moon className="w-6 h-6 shrink-0" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {theme === 'dark' ? t.header.themeLight : t.header.themeDark}
            </span>
          </button>

          {step !== 'welcome' && (
            <button
              type="button"
              onClick={onReset}
              className="min-h-[64px] px-5 rounded-xl border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-2.5 text-[22px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400"
            >
              <RotateCcw className="w-6 h-6 shrink-0" aria-hidden="true" />
              <span>{t.header.reset}</span>
            </button>
          )}
        </div>
      </div>

      {step !== 'welcome' && (
        <nav
          aria-label="Kiosk Steps"
          className="max-w-6xl mx-auto px-4 sm:px-8 pb-4 pt-1"
        >
          <ol className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {STEPS_ORDER.map((item, idx) => {
              const isCurrent = idx === currentIndex;
              const isCompleted = idx < currentIndex;
              return (
                <li
                  key={item}
                  className={`px-3 py-2 rounded-lg border text-[18px] font-semibold flex items-center gap-2 truncate ${
                    isCurrent
                      ? 'bg-[#005EB8] text-white border-[#005EB8] dark:bg-sky-500 dark:text-slate-950 dark:border-sky-500'
                      : isCompleted
                        ? 'bg-sky-50 text-[#004A94] border-sky-200 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-800'
                        : 'bg-slate-50 text-slate-500 border-slate-200 dark:bg-slate-800/60 dark:text-slate-400 dark:border-slate-700'
                  }`}
                >
                  <span className="font-mono-tabular">{idx + 1}.</span>
                  <span className="truncate">{t.stepLabels[item]}</span>
                </li>
              );
            })}
          </ol>
        </nav>
      )}

      {showInactivityWarning && step !== 'welcome' && (
        <div
          role="alert"
          className="bg-amber-100 dark:bg-amber-950 border-t-2 border-amber-500 text-amber-950 dark:text-amber-100 px-4 sm:px-8 py-3"
        >
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <p className="text-[22px] font-bold">
              {t.header.inactivityWarning}{' '}
              <span className="font-mono-tabular underline">
                {secondsRemaining} {t.header.secondsLeft}
              </span>
            </p>
            <button
              type="button"
              onClick={onStayActive}
              className="min-h-[64px] px-6 rounded-xl bg-amber-900 text-white dark:bg-amber-400 dark:text-slate-950 text-[22px] font-bold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-900 dark:focus-visible:ring-white"
            >
              {t.header.stayActive}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
