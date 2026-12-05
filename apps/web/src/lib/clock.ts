/**
 * The prototype's clock. "Today" is fixed so the mock calendar always looks the same and the
 * static export renders identically on the server and in the browser.
 * TODO(api): read the real date (in the workspace's time zone) once data is live.
 */
export const TODAY = '2026-12-03';

/** `YYYY-MM-DD` */
export const today = (): string => TODAY;

/** `YYYY-MM` */
export const currentMonth = (): string => TODAY.slice(0, 7);

/** Step a `YYYY-MM` month by `delta` months. */
export function addMonths(month: string, delta: number): string {
  const [y = 0, m = 1] = month.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1 + delta, 1));
  return date.toISOString().slice(0, 7);
}
