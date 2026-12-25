import assert from 'node:assert/strict';
import test from 'node:test';
import { DEMO_CHIP_PROFILES } from '../src/services/hospitalSystemAdapter.ts';
import { maskTcKimlik, validateTcKimlik } from '../src/utils/tcKimlik.ts';

test('demo chip cards carry checksum-valid IDs', () => {
  for (const profile of DEMO_CHIP_PROFILES) {
    assert.deepEqual(validateTcKimlik(profile.tcKimlik), { valid: true }, profile.id);
  }
});

test('reports why an ID is rejected', () => {
  assert.deepEqual(validateTcKimlik('1000000014'), { valid: false, reason: 'length' });
  assert.deepEqual(validateTcKimlik('00000000146'), { valid: false, reason: 'zero_start' });
  assert.deepEqual(validateTcKimlik('10000000147'), { valid: false, reason: 'checksum' });
  assert.deepEqual(validateTcKimlik('10000000156'), { valid: false, reason: 'checksum' });
});

test('masking keeps only the last two digits', () => {
  assert.equal(maskTcKimlik('10000000146'), '*********46');
  assert.equal(maskTcKimlik(''), '***********');
});
