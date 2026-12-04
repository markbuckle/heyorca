'use client';

import {
  Button,
  CalendarMonthGrid,
  formatMonth,
  Icon,
  IconButton,
  SegmentedControl,
  SplitButton,
  StatusLegend,
} from '@heyorca/ui';
import { useMemo, useState } from 'react';

import { holidays } from '@/fixtures/holidays';
import { posts } from '@/fixtures/posts';
import { addMonths, currentMonth, today } from '@/lib/clock';
import { countByStatus, toCalendarEvent } from '@/lib/posts';

import * as styles from './CalendarView.css';

const views = [
  { value: 'month', label: 'Month' },
  { value: 'week', label: 'Week' },
  { value: 'day', label: 'Day' },
  { value: 'grid', label: 'Grid' },
] as const;

type View = (typeof views)[number]['value'];

// TODO(milestone 4): Create post / note windows, bulk upload.
const createItems = [{ label: 'Create post' }, { label: 'Create note' }, { label: 'Bulk upload' }];

const HEADING_ID = 'calendar-heading';

/** The calendar page body: toolbar, status legend and month grid. */
export function CalendarView() {
  const [month, setMonth] = useState(currentMonth);
  // TODO: Week, Day and Grid views are not designed yet; the month grid shows for all.
  const [view, setView] = useState<View>('month');
  const events = useMemo(() => posts.data.map(toCalendarEvent), []);
  const counts = useMemo(() => countByStatus(posts.data, month), [month]);

  return (
    <>
      <div className={styles.toolbar}>
        {/* Polite live region: announces the new month after Previous / Next / Today. */}
        <h1 id={HEADING_ID} className={styles.title} aria-live="polite">
          {formatMonth(month)}
        </h1>
        <div className={styles.monthNav}>
          <IconButton label="Previous month" onClick={() => setMonth((m) => addMonths(m, -1))}>
            <Icon name="chevronLeft" size={16} strokeWidth={2} />
          </IconButton>
          <Button onClick={() => setMonth(currentMonth())}>Today</Button>
          <IconButton label="Next month" onClick={() => setMonth((m) => addMonths(m, 1))}>
            <Icon name="chevronRight" size={16} strokeWidth={2} />
          </IconButton>
        </div>
        <SegmentedControl
          label="Calendar view"
          options={views}
          value={view}
          onValueChange={setView}
        />
        <div className={styles.spacer} />
        {/* TODO: filter, date range and share panels are not designed yet. */}
        <Button>
          <Icon name="filter" size={16} />
          Filter
        </Button>
        <Button>
          <Icon name="selectDates" size={16} />
          Select dates
        </Button>
        <Button>
          <Icon name="share" size={16} />
          Share
        </Button>
        <SplitButton
          label="Create post"
          icon={<Icon name="plus" size={16} strokeWidth={2.2} />}
          menuLabel="More create options"
          items={createItems}
        />
      </div>
      <StatusLegend label="This month" counts={counts} />
      <CalendarMonthGrid
        month={month}
        today={today()}
        events={events}
        holidays={holidays.data}
        labelledBy={HEADING_ID}
      />
    </>
  );
}
