import {
  Activity,
  Info,
  Printer,
  RotateCcw,
  Star,
  Stethoscope,
  Thermometer,
} from 'lucide-react';
import { TRANSLATIONS } from '../data/translations.ts';
import type { Language, QueueTicket } from '../types/kiosk.ts';

interface StepTicketProps {
  language: Language;
  ticket: QueueTicket;
  onRestart: () => void;
}

export function StepTicket({ language, ticket, onRestart }: StepTicketProps) {
  const t = TRANSLATIONS[language];
  const insuranceTitle = t.identity.insuranceOptions[ticket.insurance];
  const zoneLabel = t.result.zoneLabels[ticket.clinic.zone];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-3xl mx-auto w-full flex flex-col items-center gap-6">
      {/* Large Square Ticket (Büyük Kare Fiş) */}
      <div
        id="kiosk-printable-ticket"
        className="w-full max-w-[660px] min-h-[620px] bg-white dark:bg-[#111F36] border-4 border-slate-900 dark:border-slate-300 rounded-3xl p-6 sm:p-8 shadow-md flex flex-col justify-between gap-5 print:border-black print:rounded-none"
      >
        {/* Top Banner: Title + Queue Number + Priority */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b-2 border-dashed border-slate-300 dark:border-slate-600 print:border-black">
          <div>
            <p className="text-[20px] font-extrabold text-[#005EB8] dark:text-sky-300 print:text-black">
              {t.appName} · {zoneLabel}
            </p>
            <h2 className="text-[28px] sm:text-[32px] font-extrabold text-[#0F172A] dark:text-white leading-tight print:text-black">
              {t.ticket.title}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-xl text-[20px] font-extrabold ${
                  ticket.isPriority
                    ? 'bg-amber-500 text-slate-950 print:border-2 print:border-black'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white'
                }`}
              >
                {ticket.isPriority && (
                  <Star className="w-5 h-5 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {ticket.isPriority
                    ? t.ticket.priorityBadge
                    : t.ticket.normalBadge}
                </span>
              </span>
            </div>
          </div>

          <div className="px-6 py-4 rounded-2xl bg-[#005EB8] dark:bg-sky-500 text-white dark:text-slate-950 text-center print:bg-white print:text-black print:border-2 print:border-black shrink-0">
            <p className="text-[18px] font-bold opacity-90">
              {t.ticket.queueNumberLabel}
            </p>
            <div
              dir="ltr"
              className="text-[44px] sm:text-[52px] font-extrabold font-mono-tabular leading-none mt-1"
            >
              {ticket.queueNumber}
            </div>
          </div>
        </div>

        {/* Assigned Doctor & Room */}
        <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/60 border-2 border-sky-300 dark:border-sky-700 print:bg-white print:border-black">
          <div className="flex items-start gap-3">
            <Stethoscope
              className="w-7 h-7 text-[#005EB8] dark:text-sky-300 shrink-0 mt-0.5 print:text-black"
              aria-hidden="true"
            />
            <div>
              <p className="text-[19px] font-bold text-slate-600 dark:text-slate-300 print:text-black">
                {t.ticket.doctorLabel} · {t.ticket.roomLabel}
              </p>
              <p className="text-[24px] font-extrabold text-[#0F172A] dark:text-white print:text-black">
                {ticket.clinic.doctorTitle[language]}
              </p>
              <p className="text-[21px] font-bold text-[#004A94] dark:text-sky-200 print:text-black">
                {ticket.clinic.roomLabel[language]} — {ticket.clinic.location[language]}
              </p>
            </div>
          </div>
        </div>

        {/* Patient Complaint Box (Hastanın Sorunları) */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0B172A] border-2 border-slate-300 dark:border-slate-600 print:bg-white print:border-black">
          <p className="text-[19px] font-bold text-slate-600 dark:text-slate-300 print:text-black">
            {t.ticket.complaintLabel}
          </p>
          <p className="mt-1 text-[24px] font-extrabold text-[#0F172A] dark:text-white leading-snug print:text-black">
            {ticket.complaintNote}
          </p>
        </div>

        {/* Vitals Row: Temperature + Pulse */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-4 rounded-2xl border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800/70 print:border-black">
            <p className="text-[18px] font-bold text-slate-600 dark:text-slate-300 flex items-center gap-2 print:text-black">
              <Thermometer className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t.ticket.temperatureLabel}</span>
            </p>
            <p
              dir="ltr"
              className="mt-1 text-[30px] font-extrabold font-mono-tabular text-[#0F172A] dark:text-white print:text-black"
            >
              {ticket.vitals.temperatureC !== null
                ? `${ticket.vitals.temperatureC.toFixed(1)} °C`
                : '—'}
            </p>
          </div>

          <div className="p-4 rounded-2xl border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800/70 print:border-black">
            <p className="text-[18px] font-bold text-slate-600 dark:text-slate-300 flex items-center gap-2 print:text-black">
              <Activity className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t.ticket.pulseLabel}</span>
            </p>
            {ticket.vitals.pulseBpm !== null ? (
              <p
                dir="ltr"
                className="mt-1 text-[30px] font-extrabold font-mono-tabular text-[#0F172A] dark:text-white print:text-black"
              >
                {ticket.vitals.pulseBpm} /dk
              </p>
            ) : (
              <p className="mt-1 text-[20px] font-extrabold text-amber-800 dark:text-amber-300 print:text-black leading-snug">
                {ticket.vitals.nursePulseRequired
                  ? t.ticket.pulseNurseNote
                  : '—'}
              </p>
            )}
          </div>
        </div>

        {/* Demographics, Priority Reasons, Masked TC, Insurance, Timestamp */}
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-[20px] pt-2 border-t border-slate-200 dark:border-slate-700 print:border-black">
          <div>
            <dt className="text-[17px] font-semibold text-slate-600 dark:text-slate-300 print:text-black">
              {t.ticket.ageGenderLabel}
            </dt>
            <dd className="font-extrabold text-[#0F172A] dark:text-white font-mono-tabular print:text-black">
              {ticket.patientRecord.age} ·{' '}
              {ticket.patientRecord.gender === 'M'
                ? t.identity.genderMale
                : t.identity.genderFemale}
            </dd>
          </div>

          <div>
            <dt className="text-[17px] font-semibold text-slate-600 dark:text-slate-300 print:text-black">
              {t.ticket.tcLabel}
            </dt>
            <dd
              dir="ltr"
              className="font-extrabold font-mono-tabular text-[#0F172A] dark:text-white print:text-black"
            >
              {ticket.maskedTc}
            </dd>
          </div>

          <div>
            <dt className="text-[17px] font-semibold text-slate-600 dark:text-slate-300 print:text-black">
              {t.ticket.insuranceLabel}
            </dt>
            <dd className="font-extrabold text-[#0F172A] dark:text-white print:text-black">
              {insuranceTitle}
            </dd>
          </div>

          <div>
            <dt className="text-[17px] font-semibold text-slate-600 dark:text-slate-300 print:text-black">
              {t.ticket.dateTimeLabel}
            </dt>
            <dd
              dir="ltr"
              className="font-extrabold font-mono-tabular text-[#0F172A] dark:text-white print:text-black"
            >
              {ticket.issuedAt}
            </dd>
          </div>

          {ticket.priorityReasons.length > 0 && (
            <div className="col-span-2">
              <dt className="text-[17px] font-semibold text-slate-600 dark:text-slate-300 print:text-black">
                {t.identity.priorityLabel}
              </dt>
              <dd className="font-extrabold text-amber-800 dark:text-amber-300 print:text-black">
                {ticket.priorityReasons.map((r) => t.priorityReasons[r]).join(' · ')}
              </dd>
            </div>
          )}
        </dl>

        {/* Desk & Doctor Note */}
        <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/70 border-2 border-sky-300 dark:border-sky-800 flex items-start gap-3 print:bg-white print:border-black">
          <Info
            className="w-7 h-7 text-[#005EB8] dark:text-sky-300 shrink-0 mt-0.5 print:hidden"
            aria-hidden="true"
          />
          <p className="text-[20px] font-bold text-[#0F172A] dark:text-white leading-snug print:text-black">
            {t.ticket.deskNote}
          </p>
        </div>
      </div>

      {/* Print & Restart Actions */}
      <div className="w-full max-w-[660px] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 print:hidden">
        <button
          type="button"
          onClick={handlePrint}
          className="min-h-[76px] flex-1 px-8 rounded-2xl bg-[#005EB8] hover:bg-[#004A94] dark:bg-sky-400 dark:hover:bg-sky-300 text-white dark:text-slate-950 text-[24px] font-extrabold flex items-center justify-center gap-3 shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-300"
        >
          <Printer className="w-7 h-7 shrink-0" aria-hidden="true" />
          <span>{t.ticket.printButton}</span>
        </button>

        <button
          type="button"
          onClick={onRestart}
          className="min-h-[76px] flex-1 px-8 rounded-2xl border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700 text-[22px] font-bold flex items-center justify-center gap-3 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#005EB8] dark:focus-visible:ring-sky-400"
        >
          <RotateCcw className="w-6 h-6 shrink-0" aria-hidden="true" />
          <span>{t.ticket.newPatientButton}</span>
        </button>
      </div>
    </div>
  );
}
