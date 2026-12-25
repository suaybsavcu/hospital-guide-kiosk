import assert from 'node:assert/strict';
import test from 'node:test';
import { SAMPLE_COMPLAINTS } from '../src/data/polyclinics.ts';
import type { Language } from '../src/types/kiosk.ts';
import { checkEmergencyLocal } from '../src/utils/emergency.ts';
import { evaluateComplaint } from '../src/utils/triageEngine.ts';

const LANGUAGES: Language[] = ['tr', 'ku', 'ar'];

async function firstClinic(complaint: string, language: Language) {
  const result = await evaluateComplaint(complaint, language);
  return result.clinics[0]?.clinic.id;
}

test('every on-screen sample complaint is routed locally, never as an emergency', async () => {
  for (const sample of SAMPLE_COMPLAINTS) {
    for (const language of LANGUAGES) {
      const result = await evaluateComplaint(sample.text[language], language);
      assert.equal(result.status, 'matched', `${sample.id}/${language}`);
      assert.equal(result.source, 'local', `${sample.id}/${language}`);
    }
  }
});

test('red flags win over clinic keywords in all three languages', async () => {
  for (const [text, language] of [
    ['boğazım ağrıyor ve nefes alamıyorum', 'tr'],
    ['êşa sîngê heye', 'ku'],
    ['لدي ألم في الصدر', 'ar'],
  ] as const) {
    const result = await evaluateComplaint(text, language);
    assert.equal(result.status, 'emergency', text);
    assert.equal(result.needsPulseCheck, true);
    assert.deepEqual(result.clinics, []);
  }
});

test('blank text is not an emergency', () => {
  assert.equal(checkEmergencyLocal('   '), null);
});

test('emergencies are detected in capitals, without accents and with Arabic vowel marks', () => {
  for (const text of [
    'BABAM BAYILDI',
    'GÖĞÜS AĞRISI VAR',
    'NEFES ALAMIYORUM',
    'babam bayildi',
    'siddetli kanama',
    'ÊŞA SÎNGÊ',
    'أَلَم في الصَّدر',
  ]) {
    assert.ok(checkEmergencyLocal(text), text);
  }
});

test('keywords do not match in the middle of a word', async () => {
  assert.equal(checkEmergencyLocal('dinmeyen diş ağrısı'), null);
  const result = await evaluateComplaint('tansiyon hastasıyım', 'tr');
  assert.deepEqual(result.clinics.map((c) => c.clinic.id), ['ACIL_SARI_DAHILIYE']);
});

test('a word shared by two languages is read in the chosen one', async () => {
  const turkish = await evaluateComplaint('çok halsizim', 'tr');
  assert.deepEqual(turkish.clinics.map((c) => c.clinic.id), ['ACIL_YESIL_1']);
  assert.equal(await firstClinic('çoka min diêşe', 'ku'), 'ACIL_SARI_TRAVMA');
});

test('falls back to the other languages when the chosen one has no match', async () => {
  assert.equal(await firstClinic('kulağım ağrıyor', 'ar'), 'ACIL_KBB_GOZ');
});

test('common ways to describe chest pain and breathlessness are red flags', () => {
  for (const text of [
    'göğüs ağrım var',
    'göğsümde ağrı var',
    'göğsümde baskı hissediyorum',
    'nefes almakta zorlanıyorum',
    'nefes darlığım var',
  ]) {
    assert.ok(checkEmergencyLocal(text), text);
  }
});

test('sends unmatched text to the server and falls back to the desk when it fails', async (t) => {
  let init: RequestInit | undefined;
  t.mock.method(globalThis, 'fetch', async (_url: string, options: RequestInit) => {
    init = options;
    throw new DOMException('timed out', 'TimeoutError');
  });
  const result = await evaluateComplaint('  içimde bir tuhaflık  ', 'tr');
  assert.equal(result.status, 'uncertain');
  assert.ok(init?.signal instanceof AbortSignal, 'request must have a timeout');
  assert.deepEqual(JSON.parse(String(init?.body)), { complaint: 'içimde bir tuhaflık', language: 'tr' });
});
