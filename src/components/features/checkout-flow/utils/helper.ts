export function filterPhoneInput(value: string): string | null {
  if (!/^\+?[0-9]*$/.test(value)) return null;
  if (value.length > 16) return null;
  return value;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPostalCode(postalCode: string): boolean {
  return /^\d+$/.test(postalCode.trim());
}
