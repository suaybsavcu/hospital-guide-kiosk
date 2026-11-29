import { useState } from 'react';
import { Delete, ArrowBigUp, Space, Trash2, X } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations.ts';
import type { Language } from '../types/kiosk.ts';

interface VirtualKeyboardProps {
  language: Language;
  onKeyPress: (char: string) => void;
  onBackspace: () => void;
  onClear: () => void;
  onClose: () => void;
}

const KEYBOARD_LAYOUTS: Record<Language, string[][]> = {
  tr: [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'ı', 'o', 'p', 'ğ', 'ü'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'ş', 'i'],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm', 'ö', 'ç', '.', ','],
  ],
  ku: [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', 'ê', 'î'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'ş', 'û'],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm', 'ç', '.', ','],
  ],
  ar: [
    ['ض', 'ص', 'ث', 'ق', 'ف', 'غ', 'ع', 'ه', 'خ', 'ح', 'ج', 'د'],
    ['ش', 'س', 'ي', 'ب', 'ل', 'ا', 'ت', 'ن', 'م', 'ك', 'ط'],
    ['ئ', 'ء', 'ؤ', 'ر', 'لا', 'ى', 'ة', 'و', 'ز', 'ظ', 'ذ'],
  ],
};

function toUpperLocale(char: string, language: Language): string {
  if (language === 'tr') {
    return char.toLocaleUpperCase('tr-TR');
  }
  if (language === 'ku') {
    return char.toLocaleUpperCase('ku');
  }
  return char;
}

export function VirtualKeyboard({
  language,
  onKeyPress,
  onBackspace,
  onClear,
  onClose,
}: VirtualKeyboardProps) {
  const [shift, setShift] = useState(false);
  const t = TRANSLATIONS[language];
  const rows = KEYBOARD_LAYOUTS[language];

  const handleChar = (char: string) => {
    const out = shift ? toUpperLocale(char, language) : char;
    onKeyPress(out);
    if (shift) {
      setShift(false);
    }
  };

  return (
    <section
      aria-label="Virtual Keyboard"
      className="mt-4 p-3 sm:p-4 rounded-2xl bg-slate-100 dark:bg-[#0D192B] border-2 border-slate-300 dark:border-slate-700"
    >
      <div className="flex flex-col gap-2.5">
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className="flex flex-wrap justify-center gap-1.5 sm:gap-2"
          >
            {row.map((keyChar) => {
              const display = shift ? toUpperLocale(keyChar, language) : keyChar;
              return (
                <button
                  key={keyChar}
                  type="button"
                  onClick={() => handleChar(keyChar)}
                  className="min-h-[64px] min-w-[48px] sm:min-w-[58px] flex-1 max-w-[82px] px-2 rounded-xl bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-600 text-[24px] font-bold text-slate-950 dark:text-white hover:bg-sky-50 dark:hover:bg-slate-700 active:scale-[0.97] transition-all flex items-center justify-center focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400"
                >
                  {display}
                </button>
              );
            })}
          </div>
        ))}

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
          {language !== 'ar' && (
            <button
              type="button"
              onClick={() => setShift((prev) => !prev)}
              aria-pressed={shift}
              className={`min-h-[64px] px-4 rounded-xl border-2 text-[22px] font-bold flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400 ${
                shift
                  ? 'bg-[#005EB8] text-white border-[#005EB8] dark:bg-sky-400 dark:text-slate-950 dark:border-sky-400'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white border-slate-300 dark:border-slate-600'
              }`}
            >
              <ArrowBigUp className="w-6 h-6 shrink-0" aria-hidden="true" />
              <span className="truncate">{t.keyboard.shift}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onKeyPress(' ')}
            className={`min-h-[64px] px-4 rounded-xl bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-600 text-[22px] font-bold text-slate-900 dark:text-white hover:bg-sky-50 dark:hover:bg-slate-700 flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400 ${
              language === 'ar' ? 'sm:col-span-2' : 'sm:col-span-1'
            }`}
          >
            <Space className="w-6 h-6 shrink-0" aria-hidden="true" />
            <span>{t.keyboard.space}</span>
          </button>

          <button
            type="button"
            onClick={onBackspace}
            className="min-h-[64px] px-4 rounded-xl bg-amber-100 dark:bg-amber-900/60 border-2 border-amber-400 dark:border-amber-700 text-[22px] font-bold text-amber-950 dark:text-amber-100 hover:bg-amber-200 dark:hover:bg-amber-900 flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400"
          >
            <Delete className="w-6 h-6 shrink-0 rtl:rotate-180" aria-hidden="true" />
            <span>{t.keyboard.backspace}</span>
          </button>

          <button
            type="button"
            onClick={onClear}
            className="min-h-[64px] px-4 rounded-xl bg-rose-100 dark:bg-rose-950 border-2 border-rose-300 dark:border-rose-800 text-[22px] font-bold text-rose-950 dark:text-rose-100 hover:bg-rose-200 dark:hover:bg-rose-900 flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400"
          >
            <Trash2 className="w-6 h-6 shrink-0" aria-hidden="true" />
            <span>{t.keyboard.clear}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[64px] px-4 rounded-xl bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-950 border-2 border-slate-800 dark:border-slate-200 text-[22px] font-bold hover:opacity-90 flex items-center justify-center gap-2 col-span-2 sm:col-span-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400"
          >
            <X className="w-6 h-6 shrink-0" aria-hidden="true" />
            <span className="truncate">{t.keyboard.close}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
