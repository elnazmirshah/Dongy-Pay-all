// Normalize Dutch numbers to E.164; blank/invalid values return null.
export function normalizeDutchPhone(value: string): string | null {
  const digits = value.replace(/[\s().-]/g, "");
  const match = /^(?:\+31|0031|0)([1-9]\d{8})$/.exec(digits);
  return match ? `+31${match[1]}` : null;
}
export function isDutchPhone(value: string): boolean {
  return normalizeDutchPhone(value) !== null;
}
