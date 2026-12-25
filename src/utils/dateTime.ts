import type { Language } from '../types/kiosk.ts';

/** Issue time printed on the queue ticket. */
export function formatDateTime(language: Language, date: Date = new Date()): string {
  // Plain "ar-SA" defaults to the Hijri calendar, so the ticket showed a year like 1448.
  const locale = language === 'ar' ? 'ar-SA-u-ca-gregory' : 'tr-TR';
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
}
