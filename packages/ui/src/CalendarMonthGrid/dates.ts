/**
 * Calendar date helpers. Dates are plain `YYYY-MM-DD` strings and times are wall-clock
 * (`YYYY-MM-DDTHH:mm`), so server and browser render the same output in any time zone.
 */

export type CalendarDay = {
  /** `YYYY-MM-DD` */
  iso: string;
  day: number;
  inMonth: boolean;
  /** 0 = Sunday */
  weekday: number;
};

const toUtc = (iso: string) => {
  const [y = 0, m = 1, d = 1] = iso.slice(0, 10).split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};

const toIso = (date: Date) => date.toISOString().slice(0, 10);

export function addDays(iso: string, days: number): string {
  const date = toUtc(iso);
  date.setUTCDate(date.getUTCDate() + days);
  return toIso(date);
}

/** The visible days of a month view: whole weeks from the week containing the 1st. */
export function monthGrid(month: string, weekStartsOn = 0): CalendarDay[] {
  const first = toUtc(`${month}-01`);
  const lead = (first.getUTCDay() - weekStartsOn + 7) % 7;
  const daysInMonth = new Date(
    Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0),
  ).getUTCDate();
  const total = Math.ceil((lead + daysInMonth) / 7) * 7;
  const start = addDays(`${month}-01`, -lead);

  return Array.from({ length: total }, (_, i) => {
    const iso = addDays(start, i);
    const date = toUtc(iso);
    return {
      iso,
      day: date.getUTCDate(),
      inMonth: iso.slice(0, 7) === month,
      weekday: date.getUTCDay(),
    };
  });
}

const fmt = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' });

const weekdayLong = fmt({ weekday: 'long' });
const weekdayShort = fmt({ weekday: 'short' });
const monthDay = fmt({ month: 'long', day: 'numeric' });
const monthYear = fmt({ month: 'long', year: 'numeric' });

/** "Thursday, December 3" */
export const formatDayLong = (iso: string) =>
  `${weekdayLong.format(toUtc(iso))}, ${monthDay.format(toUtc(iso))}`;

/** "Mon 7" */
export const formatDayShort = (iso: string) =>
  `${weekdayShort.format(toUtc(iso))} ${toUtc(iso).getUTCDate()}`;

/** "December 2026" */
export const formatMonth = (month: string) => monthYear.format(toUtc(`${month}-01`));

/** Weekday names for the header row, starting at `weekStartsOn`. */
export function weekdayNames(weekStartsOn = 0): { short: string; long: string }[] {
  // 2026-11-29 is a Sunday.
  return Array.from({ length: 7 }, (_, i) => {
    const date = toUtc(addDays('2026-11-29', (i + weekStartsOn) % 7));
    return { short: weekdayShort.format(date), long: weekdayLong.format(date) };
  });
}

/** Wall-clock time from `YYYY-MM-DDTHH:mm`: compact ("12:00p") and spoken ("12:00 PM"). */
export function formatTime(dateTime: string): { short: string; long: string } {
  const [h = 0, m = 0] = dateTime.slice(11, 16).split(':').map(Number);
  const hour = h % 12 || 12;
  const mins = String(m).padStart(2, '0');
  const am = h < 12;
  return { short: `${hour}:${mins}${am ? 'a' : 'p'}`, long: `${hour}:${mins} ${am ? 'AM' : 'PM'}` };
}
