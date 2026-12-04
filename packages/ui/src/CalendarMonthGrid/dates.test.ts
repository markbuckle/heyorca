import {
  addDays,
  formatDayLong,
  formatDayShort,
  formatMonth,
  formatTime,
  monthGrid,
  weekdayNames,
} from './dates';

describe('calendar dates', () => {
  it('builds whole weeks around December 2026', () => {
    const days = monthGrid('2026-12');
    expect(days).toHaveLength(35);
    expect(days[0]).toEqual({ iso: '2026-11-29', day: 29, inMonth: false, weekday: 0 });
    expect(days[2]).toMatchObject({ iso: '2026-12-01', inMonth: true, weekday: 2 });
    expect(days[34]).toMatchObject({ iso: '2027-01-02', inMonth: false, weekday: 6 });
  });

  it('uses six weeks when a month needs them', () => {
    // August 2026 starts on a Saturday and has 31 days.
    expect(monthGrid('2026-08')).toHaveLength(42);
  });

  it('adds days across month and year boundaries', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
  });

  it('formats days, months and weekday names', () => {
    expect(formatDayLong('2026-12-03')).toBe('Thursday, December 3');
    expect(formatDayShort('2026-12-07')).toBe('Mon 7');
    expect(formatMonth('2026-12')).toBe('December 2026');
    expect(weekdayNames()[0]).toEqual({ short: 'Sun', long: 'Sunday' });
    expect(weekdayNames()[6]).toEqual({ short: 'Sat', long: 'Saturday' });
  });

  it('formats wall-clock times without time zones', () => {
    expect(formatTime('2026-12-03T12:00')).toEqual({ short: '12:00p', long: '12:00 PM' });
    expect(formatTime('2026-12-04T09:30')).toEqual({ short: '9:30a', long: '9:30 AM' });
    expect(formatTime('2026-12-04T00:05')).toEqual({ short: '12:05a', long: '12:05 AM' });
  });
});
