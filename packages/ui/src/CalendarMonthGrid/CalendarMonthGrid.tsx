'use client';

import { type KeyboardEvent, useEffect, useMemo, useRef, useState } from 'react';

import { EventChip } from '../EventChip/EventChip';
import { HolidayLabel } from '../HolidayLabel/HolidayLabel';
import { visuallyHidden } from '../recipes/visuallyHidden.css';
import type { StatusName } from '../tokens/tokens';
import * as styles from './CalendarMonthGrid.css';
import { formatDayLong, monthGrid, weekdayNames } from './dates';

export type CalendarEvent = {
  id: string;
  status: StatusName;
  networkCode: string;
  networkName: string;
  /** Wall-clock time, `YYYY-MM-DDTHH:mm`. */
  scheduledAt: string;
  title: string;
};

export type CalendarHoliday = { date: string; name: string };

export type CalendarMonthGridProps = {
  /** `YYYY-MM` */
  month: string;
  /** `YYYY-MM-DD`, from the app's clock. */
  today: string;
  events: readonly CalendarEvent[];
  holidays?: readonly CalendarHoliday[];
  /** id of the visible month heading that names the grid. */
  labelledBy?: string;
  /** Accessible name when there is no heading to point at. */
  label?: string;
  onEventClick?: (id: string) => void;
  className?: string;
};

const KEY_STEP: Record<string, number> = {
  ArrowLeft: -1,
  ArrowRight: 1,
  ArrowUp: -7,
  ArrowDown: 7,
};

function dayLabel(iso: string, isToday: boolean, holidayNames: string[], count: number) {
  const parts = [formatDayLong(iso)];
  if (isToday) parts.push('today');
  parts.push(...holidayNames);
  parts.push(count === 0 ? 'no posts' : `${count} ${count === 1 ? 'post' : 'posts'}`);
  return parts.join(', ');
}

/**
 * Month view (wireframe calendar card).
 *
 * Keyboard (ARIA grid, roving tabindex):
 * - Tab moves into the grid on the active day (today, or the 1st of the month).
 * - Arrow Left / Right: previous / next day. Arrow Up / Down: same day last / next week.
 * - Home / End: first / last day of that week. Movement stops at the edges of the view.
 * - Tab from a day moves through that day's posts, then out of the grid.
 */
export function CalendarMonthGrid({
  month,
  today,
  events,
  holidays = [],
  labelledBy,
  label,
  onEventClick,
  className,
}: CalendarMonthGridProps) {
  const days = useMemo(() => monthGrid(month), [month]);
  const weekdays = useMemo(() => weekdayNames(), []);

  const eventsByDay = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    for (const event of [...events].sort((a, b) => a.scheduledAt.localeCompare(b.scheduledAt))) {
      const key = event.scheduledAt.slice(0, 10);
      map.set(key, [...(map.get(key) ?? []), event]);
    }
    return map;
  }, [events]);

  const holidaysByDay = useMemo(() => {
    const map = new Map<string, string[]>();
    for (const h of holidays) map.set(h.date, [...(map.get(h.date) ?? []), h.name]);
    return map;
  }, [holidays]);

  const initialActive = today.slice(0, 7) === month ? today : `${month}-01`;
  const [state, setState] = useState({ month, active: initialActive });
  // Reset the active day when the month changes.
  const active = state.month === month ? state.active : initialActive;
  if (state.month !== month) setState({ month, active: initialActive });

  const cellRefs = useRef(new Map<string, HTMLDivElement>());
  const pendingFocus = useRef(false);

  useEffect(() => {
    if (!pendingFocus.current) return;
    pendingFocus.current = false;
    cellRefs.current.get(active)?.focus();
  }, [active]);

  const moveTo = (index: number) => {
    const target = days[index];
    if (!target) return;
    pendingFocus.current = true;
    setState({ month, active: target.iso });
  };

  const onCellKeyDown = (event: KeyboardEvent<HTMLDivElement>, index: number) => {
    if (event.target !== event.currentTarget) return; // keys inside a post button
    const step = KEY_STEP[event.key];
    const rowStart = index - (index % 7);
    let next: number | undefined;
    if (step !== undefined) next = index + step;
    else if (event.key === 'Home') next = rowStart;
    else if (event.key === 'End') next = rowStart + 6;
    if (next === undefined) return;
    event.preventDefault();
    if (next >= 0 && next < days.length) moveTo(next);
  };

  const rows = Array.from({ length: days.length / 7 }, (_, r) => days.slice(r * 7, r * 7 + 7));

  return (
    <div className={[styles.card, className].filter(Boolean).join(' ')}>
      <div role="grid" aria-labelledby={labelledBy} aria-label={label} className={styles.grid}>
        <div role="row" className={styles.headerRow}>
          {weekdays.map((w) => (
            <div key={w.long} role="columnheader" className={styles.columnHeader}>
              <span aria-hidden="true">{w.short}</span>
              <span className={visuallyHidden}>{w.long}</span>
            </div>
          ))}
        </div>
        {rows.map((week, r) => (
          <div key={week[0]?.iso ?? r} role="row" className={styles.row}>
            {week.map((day, c) => {
              const index = r * 7 + c;
              const isToday = day.iso === today;
              const isActive = day.iso === active;
              const dayEvents = eventsByDay.get(day.iso) ?? [];
              const dayHolidays = holidaysByDay.get(day.iso) ?? [];
              return (
                <div
                  key={day.iso}
                  ref={(el) => {
                    if (el) cellRefs.current.set(day.iso, el);
                    else cellRefs.current.delete(day.iso);
                  }}
                  role="gridcell"
                  tabIndex={isActive ? 0 : -1}
                  aria-current={isToday ? 'date' : undefined}
                  data-date={day.iso}
                  className={[styles.cell, isToday && styles.today].filter(Boolean).join(' ')}
                  onKeyDown={(event) => onCellKeyDown(event, index)}
                  onFocus={() => {
                    if (!isActive) setState({ month, active: day.iso });
                  }}
                >
                  {/*
                    The day's name comes from its content (no aria-label, so the visible posts
                    stay part of it, WCAG 2.5.3): a spoken summary first, then the posts. The
                    number and holiday names are in the summary, so their visible copies are
                    hidden from assistive tech. The {' '} keeps the summary apart from the posts.
                  */}
                  <span className={visuallyHidden}>
                    {dayLabel(day.iso, isToday, dayHolidays, dayEvents.length)}.
                  </span>{' '}
                  <span
                    aria-hidden="true"
                    className={[
                      styles.dayNumber,
                      !day.inMonth && styles.dayNumberOutside,
                      isToday && styles.dayNumberToday,
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    {day.day}
                  </span>
                  {dayHolidays.map((name) => (
                    <HolidayLabel key={name} name={name} aria-hidden="true" />
                  ))}
                  {dayEvents.map((e) => (
                    <EventChip
                      key={e.id}
                      status={e.status}
                      networkCode={e.networkCode}
                      networkName={e.networkName}
                      scheduledAt={e.scheduledAt}
                      title={e.title}
                      tabIndex={isActive ? 0 : -1}
                      onClick={onEventClick ? () => onEventClick(e.id) : undefined}
                    />
                  ))}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
