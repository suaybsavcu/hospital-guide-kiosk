import { useCallback, useEffect, useRef, useState } from 'react';
import { KioskHeader } from './components/KioskHeader.tsx';
import { StepComplaint } from './components/StepComplaint.tsx';
import { StepIdentity } from './components/StepIdentity.tsx';
import { StepResult } from './components/StepResult.tsx';
import { StepTicket } from './components/StepTicket.tsx';
import { StepVitals } from './components/StepVitals.tsx';
import { StepWelcome } from './components/StepWelcome.tsx';
import type {
  HospitalPatientRecord,
  InsuranceType,
  KioskStep,
  Language,
  Polyclinic,
  PriorityReason,
  QueueTicket,
  ThemeMode,
  TriageResult,
  VitalSigns,
} from './types/kiosk.ts';
import { maskTcKimlik } from './utils/tcKimlik.ts';
import { evaluateComplaint } from './utils/triageEngine.ts';

const INACTIVITY_LIMIT_SECONDS = 60;
const WARNING_THRESHOLD_SECONDS = 15;

const INITIAL_VITALS: VitalSigns = {
  temperatureC: null,
  temperatureStatus: null,
  pulseBpm: null,
  nursePulseRequired: false,
};

function getInitialTheme(): ThemeMode {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

function generateQueueNumber(clinic: Polyclinic): string {
  const num = Math.floor(100 + Math.random() * 900);
  return `${clinic.queuePrefix}-${num}`;
}

function formatDateTime(language: Language): string {
  const now = new Date();
  const locale = language === 'ar' ? 'ar-SA' : 'tr-TR';
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(now);
}

export default function App() {
  // All patient session data is stored strictly in React RAM (never localStorage, sessionStorage, or cookies)
  const [language, setLanguage] = useState<Language>('tr');
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [step, setStep] = useState<KioskStep>('welcome');
  const [complaintText, setComplaintText] = useState<string>('');
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [triageResult, setTriageResult] = useState<TriageResult | null>(null);
  const [tcKimlik, setTcKimlik] = useState<string>('');
  const [patientRecord, setPatientRecord] = useState<HospitalPatientRecord | null>(null);
  const [insurance, setInsurance] = useState<InsuranceType>('sgk');
  const [vitals, setVitals] = useState<VitalSigns>(INITIAL_VITALS);
  const [ticket, setTicket] = useState<QueueTicket | null>(null);

  const [secondsRemaining, setSecondsRemaining] = useState<number>(INACTIVITY_LIMIT_SECONDS);
  const lastActivityRef = useRef<number>(Date.now());
  // Incremented on every reset so results requested by the previous patient can be discarded.
  const sessionRef = useRef<number>(0);

  // Sync HTML lang, dir (RTL for Arabic), and dark mode class
  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const resetAllData = useCallback(() => {
    sessionRef.current += 1;
    setStep('welcome');
    setLanguage('tr');
    setComplaintText('');
    setIsEvaluating(false);
    setTriageResult(null);
    setTcKimlik('');
    setPatientRecord(null);
    setInsurance('sgk');
    setVitals(INITIAL_VITALS);
    setTicket(null);
    lastActivityRef.current = Date.now();
    setSecondsRemaining(INACTIVITY_LIMIT_SECONDS);
  }, []);

  const registerActivity = useCallback(() => {
    lastActivityRef.current = Date.now();
    setSecondsRemaining(INACTIVITY_LIMIT_SECONDS);
  }, []);

  // 60-second inactivity watchdog across all steps beyond welcome
  useEffect(() => {
    if (step === 'welcome') {
      setSecondsRemaining(INACTIVITY_LIMIT_SECONDS);
      return;
    }

    lastActivityRef.current = Date.now();

    const handleInteraction = () => {
      lastActivityRef.current = Date.now();
      setSecondsRemaining(INACTIVITY_LIMIT_SECONDS);
    };

    const events: (keyof WindowEventMap)[] = [
      'pointerdown',
      'touchstart',
      'keydown',
      'click',
      'input',
    ];
    events.forEach((evt) => window.addEventListener(evt, handleInteraction, { passive: true }));

    const intervalId = window.setInterval(() => {
      const elapsedSeconds = Math.floor((Date.now() - lastActivityRef.current) / 1000);
      const remaining = Math.max(0, INACTIVITY_LIMIT_SECONDS - elapsedSeconds);
      setSecondsRemaining(remaining);

      if (remaining <= 0) {
        resetAllData();
      }
    }, 1000);

    return () => {
      events.forEach((evt) => window.removeEventListener(evt, handleInteraction));
      window.clearInterval(intervalId);
    };
  }, [step, resetAllData]);

  const handleEvaluateComplaint = async () => {
    registerActivity();
    setIsEvaluating(true);
    const session = sessionRef.current;
    try {
      const result = await evaluateComplaint(complaintText, language);
      if (session !== sessionRef.current) return;
      setTriageResult(result);

      // Red-flag emergency or unclear complaint goes straight to result screen
      if (result.status === 'emergency' || result.status === 'uncertain') {
        setStep('result');
      } else {
        setStep('identity');
      }
    } finally {
      if (session === sessionRef.current) setIsEvaluating(false);
    }
  };

  const handleVerifiedPatient = (record: HospitalPatientRecord) => {
    registerActivity();
    setPatientRecord(record);
    setInsurance(record.defaultInsurance);
  };

  const combinedPriorityReasons: PriorityReason[] = (() => {
    const list = new Set<PriorityReason>(patientRecord?.priorityReasons ?? []);
    if (vitals.temperatureStatus === 'high') {
      list.add('high_fever');
    }
    return Array.from(list);
  })();

  const isPriorityPatient = combinedPriorityReasons.length > 0;

  const handleSelectClinic = (clinic: Polyclinic) => {
    registerActivity();
    if (!patientRecord) return;

    const issuedTicket: QueueTicket = {
      queueNumber: generateQueueNumber(clinic),
      clinic,
      complaintNote: complaintText.trim(),
      patientRecord,
      vitals,
      maskedTc: maskTcKimlik(tcKimlik),
      insurance,
      isPriority: isPriorityPatient,
      priorityReasons: combinedPriorityReasons,
      issuedAt: formatDateTime(language),
    };
    setTicket(issuedTicket);
    setStep('ticket');
  };

  const showInactivityWarning =
    step !== 'welcome' && secondsRemaining <= WARNING_THRESHOLD_SECONDS;

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-[#F4F8FC] dark:bg-[#091322] text-[#0F172A] dark:text-[#F8FAFC]"
    >
      <KioskHeader
        language={language}
        step={step}
        theme={theme}
        secondsRemaining={secondsRemaining}
        showInactivityWarning={showInactivityWarning}
        onSelectLanguage={(lang) => {
          registerActivity();
          setLanguage(lang);
        }}
        onToggleTheme={() => {
          registerActivity();
          setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
        }}
        onReset={resetAllData}
        onStayActive={registerActivity}
      />

      <main className="flex-1 w-full px-4 sm:px-8 py-6 sm:py-10 flex items-start justify-center">
        {step === 'welcome' && (
          <StepWelcome
            language={language}
            onSelectLanguage={setLanguage}
            onStart={() => {
              registerActivity();
              setStep('complaint');
            }}
          />
        )}

        {step === 'complaint' && (
          <StepComplaint
            language={language}
            complaintText={complaintText}
            isEvaluating={isEvaluating}
            onChangeComplaint={setComplaintText}
            onSubmit={handleEvaluateComplaint}
            onBack={() => {
              registerActivity();
              setStep('welcome');
            }}
            onUserActivity={registerActivity}
          />
        )}

        {step === 'identity' && (
          <StepIdentity
            language={language}
            tcKimlik={tcKimlik}
            patientRecord={patientRecord}
            insurance={insurance}
            onChangeTc={(val) => {
              registerActivity();
              setTcKimlik(val);
              if (patientRecord && patientRecord.tcKimlik !== val) {
                setPatientRecord(null);
              }
            }}
            onVerifiedPatient={handleVerifiedPatient}
            onChangeInsurance={(ins) => {
              registerActivity();
              setInsurance(ins);
            }}
            onContinue={() => {
              registerActivity();
              setStep('vitals');
            }}
            onBack={() => {
              registerActivity();
              setStep('complaint');
            }}
            onUserActivity={registerActivity}
          />
        )}

        {step === 'vitals' && patientRecord && (
          <StepVitals
            language={language}
            vitals={vitals}
            patientRecord={patientRecord}
            basePulseNeeded={Boolean(triageResult?.needsPulseCheck)}
            onUpdateVitals={(changes) => {
              registerActivity();
              // Merge into the latest state: both sensors may be measuring at the same time.
              setVitals((prev) => ({ ...prev, ...changes }));
            }}
            onContinue={() => {
              registerActivity();
              setStep('result');
            }}
            onBack={() => {
              registerActivity();
              setStep('identity');
            }}
            onUserActivity={registerActivity}
          />
        )}

        {step === 'result' && triageResult && (
          <StepResult
            language={language}
            result={triageResult}
            isPriority={isPriorityPatient}
            onSelectClinic={handleSelectClinic}
            onBack={() => {
              registerActivity();
              setStep('vitals');
            }}
            onBackToComplaint={() => {
              registerActivity();
              setStep('complaint');
            }}
            onRestart={resetAllData}
          />
        )}

        {step === 'ticket' && ticket && (
          <StepTicket
            language={language}
            ticket={ticket}
            onRestart={resetAllData}
          />
        )}
      </main>
    </div>
  );
}
