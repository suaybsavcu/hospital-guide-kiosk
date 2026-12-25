import assert from 'node:assert/strict';
import test from 'node:test';
import { formatDateTime } from '../src/utils/dateTime.ts';

const DATE = new Date(2026, 11, 26, 14, 5);

test('ticket dates use the Gregorian calendar in every language', () => {
  assert.match(formatDateTime('tr', DATE), /26\.12\.2026 14:05/);
  assert.match(formatDateTime('ku', DATE), /26\.12\.2026/);
  assert.match(formatDateTime('ar', DATE), /٢٠٢٦/);
});
