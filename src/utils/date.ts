import type { DateString } from '@/types/habit';

/** Returns today as "YYYY-MM-DD" in local timezone */
export function today(): DateString {
  return formatDate(new Date());
}

/** Formats a Date to "YYYY-MM-DD" */
export function formatDate(date: Date): DateString {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Returns an array of DateStrings for the past N days (including today), oldest first */
export function pastDays(n: number): DateString[] {
  const result: DateString[] = [];
  const now = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    result.push(formatDate(d));
  }
  return result;
}
