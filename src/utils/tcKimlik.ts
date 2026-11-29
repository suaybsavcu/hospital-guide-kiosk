export type TcValidationResult =
  | { valid: true }
  | { valid: false; reason: 'length' | 'zero_start' | 'checksum' };

export function validateTcKimlik(rawValue: string): TcValidationResult {
  const digits = rawValue.replace(/\D/g, '');

  if (digits.length !== 11) {
    return { valid: false, reason: 'length' };
  }

  if (digits[0] === '0') {
    return { valid: false, reason: 'zero_start' };
  }

  const nums = digits.split('').map(Number);

  const oddSum = nums[0] + nums[2] + nums[4] + nums[6] + nums[8];
  const evenSum = nums[1] + nums[3] + nums[5] + nums[7];

  const expected10 = (((oddSum * 7 - evenSum) % 10) + 10) % 10;
  if (nums[9] !== expected10) {
    return { valid: false, reason: 'checksum' };
  }

  const sumFirst10 = nums.slice(0, 10).reduce((sum, n) => sum + n, 0);
  const expected11 = sumFirst10 % 10;
  if (nums[10] !== expected11) {
    return { valid: false, reason: 'checksum' };
  }

  return { valid: true };
}

export function maskTcKimlik(tc: string): string {
  const digits = tc.replace(/\D/g, '');
  if (digits.length < 2) {
    return '***********';
  }
  return `${'*'.repeat(Math.max(0, digits.length - 2))}${digits.slice(-2)}`;
}
