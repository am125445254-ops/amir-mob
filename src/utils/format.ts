const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)] ?? d);
}

export function toEnglishDigits(input: string): string {
  return String(input || '')
    .replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
}

export function formatToman(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `${toPersianDigits(safe.toLocaleString('en-US'))} تومان`;
}

export function formatNumberPersian(num: number): string {
  const safe = Number.isFinite(num) ? Math.round(num) : 0;
  return toPersianDigits(safe.toLocaleString('en-US'));
}

export function formatCountdownPart(num: number): string {
  return toPersianDigits(String(Math.max(0, num)).padStart(2, '0'));
}

export function isValidIranMobile(raw: string): boolean {
  const cleaned = toEnglishDigits(raw).replace(/\s+/g, '');
  return /^09\d{9}$/.test(cleaned);
}

export function normalizePhone(raw: string): string {
  return toEnglishDigits(raw).replace(/\D/g, '').slice(0, 11);
}
