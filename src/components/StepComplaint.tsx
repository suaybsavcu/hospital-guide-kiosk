import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Keyboard,
  Loader2,
  Mic,
  MicOff,
  Trash2,
} from 'lucide-react';
import { SAMPLE_COMPLAINTS } from '../data/polyclinics.ts';
import { TRANSLATIONS } from '../data/translations.ts';
import type { Language } from '../types/kiosk.ts';
import { VirtualKeyboard } from './VirtualKeyboard.tsx';

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionEventLike {
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      [altIndex: number]: { transcript: string };
    };
  };
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

interface StepComplaintProps {
  language: Language;
  complaintText: string;
  isEvaluating: boolean;
  onChangeComplaint: (value: string) => void;
  onSubmit: () => void;
  onBack: () => void;
  onUserActivity: () => void;
}

function getSpeechConstructor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export function StepComplaint({
  language,
  complaintText,
  isEvaluating,
  onChangeComplaint,
  onSubmit,
  onBack,
  onUserActivity,
}: StepComplaintProps) {
  const t = TRANSLATIONS[language];
  const [isListening, setIsListening] = useState(false);
  const [voiceMessage, setVoiceMessage] = useState<string | null>(null);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const baseTextBeforeSpeechRef = useRef<string>('');
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  // Microphone is strictly hidden in Kurmancî ('ku') as required
  const speechSupported = language !== 'ku' && getSpeechConstructor() !== null;

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore cleanup stop errors
        }
        recognitionRef.current = null;
      }
    };
  }, [language]);

  const toggleVoice = () => {
    onUserActivity();
    setVoiceMessage(null);
    setValidationError(null);

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const SpeechCtor = getSpeechConstructor();
    if (!SpeechCtor || language === 'ku') {
      setVoiceMessage(t.complaint.voiceUnsupported);
      return;
    }

    try {
      const recognition = new SpeechCtor();
      recognition.lang = language === 'ar' ? 'ar-SA' : 'tr-TR';
      recognition.interimResults = true;
      recognition.continuous = false;

      baseTextBeforeSpeechRef.current = complaintText.trim();

      recognition.onresult = (event) => {
        onUserActivity();
        let transcript = '';
        for (let i = 0; i < event.results.length; i += 1) {
          transcript += event.results[i][0]?.transcript ?? '';
        }
        const prefix = baseTextBeforeSpeechRef.current;
        const combined = prefix ? `${prefix} ${transcript.trim()}` : transcript.trim();
        onChangeComplaint(combined);
      };

      recognition.onerror = () => {
        setIsListening(false);
        setVoiceMessage(t.complaint.voiceError);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      setIsListening(true);
      recognition.start();
    } catch {
      setIsListening(false);
      setVoiceMessage(t.complaint.voiceError);
    }
  };

  const handleSampleClick = (sample: string) => {
    onUserActivity();
    setValidationError(null);
    onChangeComplaint(sample);
  };

  const handleSubmit = () => {
    onUserActivity();
    if (!complaintText.trim()) {
      setValidationError(t.complaint.emptyWarning);
      return;
    }
    setValidationError(null);
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
    onSubmit();
  };

  return (
    <div className="max-w-5xl mx-auto w-full flex flex-col gap-6">
      <div className="bg-white dark:bg-[#111F36] border-2 border-slate-200 dark:border-slate-700 rounded-3xl p-6 sm:p-8 shadow-sm">
        <h2 className="text-[30px] sm:text-[36px] font-extrabold text-[#0F172A] dark:text-white [text-wrap:balance]">
          {t.complaint.title}
        </h2>
        <p className="mt-2 text-[22px] text-slate-700 dark:text-slate-200 leading-relaxed">
          {t.complaint.subtitle}
        </p>

        <div className="mt-6">
          <label htmlFor="complaint-input" className="sr-only">
            {t.complaint.title}
          </label>
          <textarea
            id="complaint-input"
            ref={textareaRef}
            rows={3}
            maxLength={400}
            value={complaintText}
            onChange={(e) => {
              onUserActivity();
              setValidationError(null);
              onChangeComplaint(e.target.value);
            }}
            placeholder={t.complaint.placeholder}
            className="w-full p-5 rounded-2xl bg-slate-50 dark:bg-[#0A1526] border-2 border-slate-300 dark:border-slate-600 text-[24px] leading-relaxed text-slate-950 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#005EB8] dark:focus:border-sky-400 focus:ring-4 focus:ring-[#005EB8]/20 dark:focus:ring-sky-400/20"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          {language !== 'ku' && (
            <button
              type="button"
              onClick={toggleVoice}
              disabled={!speechSupported}
              className={`min-h-[64px] px-6 rounded-2xl border-2 text-[22px] font-bold flex items-center gap-3 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400 ${
                !speechSupported
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border-slate-200 dark:border-slate-700 cursor-not-allowed'
                  : isListening
                    ? 'bg-rose-600 text-white border-rose-600 hover:bg-rose-700'
                    : 'bg-sky-50 dark:bg-sky-950/70 text-[#004A94] dark:text-sky-200 border-[#005EB8] dark:border-sky-500 hover:bg-sky-100 dark:hover:bg-sky-900'
              }`}
            >
              {isListening ? (
                <MicOff className="w-7 h-7 shrink-0" aria-hidden="true" />
              ) : (
                <Mic className="w-7 h-7 shrink-0" aria-hidden="true" />
              )}
              <span>
                {isListening ? t.complaint.voiceStop : t.complaint.voiceStart}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              onUserActivity();
              setShowKeyboard((prev) => !prev);
            }}
            aria-expanded={showKeyboard}
            className="min-h-[64px] px-6 rounded-2xl border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 text-[22px] font-bold flex items-center gap-3 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400"
          >
            <Keyboard className="w-7 h-7 shrink-0" aria-hidden="true" />
            <span>
              {showKeyboard ? t.complaint.keyboardHide : t.complaint.keyboardShow}
            </span>
          </button>

          {complaintText.length > 0 && (
            <button
              type="button"
              onClick={() => {
                onUserActivity();
                onChangeComplaint('');
                setValidationError(null);
              }}
              className="min-h-[64px] px-5 rounded-2xl border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-[22px] font-bold flex items-center gap-2.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400"
            >
              <Trash2 className="w-6 h-6 shrink-0" aria-hidden="true" />
              <span>{t.complaint.clearText}</span>
            </button>
          )}
        </div>

        {isListening && (
          <p
            role="status"
            className="mt-3 text-[22px] font-bold text-rose-700 dark:text-rose-300"
          >
            {t.complaint.voiceListening}
          </p>
        )}

        {language !== 'ku' && !speechSupported && (
          <p className="mt-3 text-[20px] text-slate-600 dark:text-slate-300">
            {t.complaint.voiceUnsupported}
          </p>
        )}

        {voiceMessage && (
          <p
            role="alert"
            className="mt-3 text-[22px] font-semibold text-amber-800 dark:text-amber-300"
          >
            {voiceMessage}
          </p>
        )}

        {validationError && (
          <div
            role="alert"
            className="mt-4 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/70 border-2 border-rose-400 dark:border-rose-700 text-rose-900 dark:text-rose-100 text-[22px] font-semibold"
          >
            {validationError}
          </div>
        )}

        {showKeyboard && (
          <VirtualKeyboard
            language={language}
            onKeyPress={(char) => {
              onUserActivity();
              setValidationError(null);
              onChangeComplaint(complaintText + char);
            }}
            onBackspace={() => {
              onUserActivity();
              onChangeComplaint(complaintText.slice(0, -1));
            }}
            onClear={() => {
              onUserActivity();
              onChangeComplaint('');
            }}
            onClose={() => {
              onUserActivity();
              setShowKeyboard(false);
            }}
          />
        )}

        <div className="mt-8">
          <h3 className="text-[22px] font-bold text-slate-900 dark:text-white mb-4">
            {t.complaint.samplesTitle}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SAMPLE_COMPLAINTS.map((sample) => {
              const label = sample.text[language];
              const isSelected = complaintText.trim() === label;
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => handleSampleClick(label)}
                  className={`min-h-[68px] p-4 rounded-2xl border-2 text-start text-[22px] font-semibold transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400 ${
                    isSelected
                      ? 'bg-[#005EB8] text-white border-[#005EB8] dark:bg-sky-400 dark:text-slate-950 dark:border-sky-400'
                      : 'bg-slate-50 dark:bg-slate-800/70 text-slate-900 dark:text-slate-100 border-slate-300 dark:border-slate-600 hover:border-[#005EB8] dark:hover:border-sky-400'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            disabled={isEvaluating}
            className="min-h-[72px] px-8 rounded-2xl border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-[22px] font-bold hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400"
          >
            <ArrowLeft className="w-6 h-6 rtl:rotate-180 shrink-0" aria-hidden="true" />
            <span>{t.complaint.backButton}</span>
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={isEvaluating}
            className="min-h-[72px] px-10 rounded-2xl bg-[#005EB8] hover:bg-[#004A94] dark:bg-sky-400 dark:hover:bg-sky-300 text-white dark:text-slate-950 text-[24px] font-extrabold flex items-center justify-center gap-3 shadow-md disabled:opacity-70 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-300"
          >
            {isEvaluating ? (
              <>
                <Loader2 className="w-7 h-7 animate-spin shrink-0" aria-hidden="true" />
                <span>{t.complaint.submitting}</span>
              </>
            ) : (
              <>
                <span>{t.complaint.submitButton}</span>
                <ArrowRight className="w-7 h-7 rtl:rotate-180 shrink-0" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
