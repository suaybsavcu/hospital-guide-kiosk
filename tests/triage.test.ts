import assert from 'node:assert/strict';
import test from 'node:test';
import { SAMPLE_COMPLAINTS } from '../src/data/polyclinics.ts';
import type { Language } from '../src/types/kiosk.ts';
import { checkEmergencyLocal, evaluateComplaint } from '../src/utils/triageEngine.ts';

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
