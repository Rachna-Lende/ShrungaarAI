/** Whole days from today to a yyyy-mm-dd date, or null when there is no valid date. */
export function daysUntil(date: string, now: Date): number | null {
  const [y, m, d] = date.split('-').map(Number);
  if (!y || !m || !d) return null;
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86_400_000);
}
