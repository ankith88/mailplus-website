/**
 * Validates an email address format after trimming leading/trailing whitespace.
 */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/**
 * Validates an Australian landline or mobile phone number (e.g. 04xx xxx xxx, 02 xxxx xxxx, +61 4xx xxx xxx).
 */
export function isValidAustralianPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-()]/g, '');
  return /^(\+?61|0)[2-578]\d{8}$/.test(cleaned);
}

/**
 * Validates an Australian Business Number (ABN) using the official ATO 11-digit checksum algorithm.
 */
export function isValidABN(abn: string): boolean {
  const cleaned = abn.replace(/[\s-]/g, '');
  if (!/^\d{11}$/.test(cleaned)) return false;

  const weights = [10, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
  const digits = cleaned.split('').map(Number);
  digits[0] -= 1;

  const sum = digits.reduce((acc, digit, idx) => acc + digit * weights[idx], 0);
  return sum % 89 === 0;
}
