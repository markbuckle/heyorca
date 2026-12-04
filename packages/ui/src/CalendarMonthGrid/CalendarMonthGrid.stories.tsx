import type { Meta, StoryObj } from '@storybook/react-vite';

import * as layout from '../storybook/layout.css';
import { sampleEvents, sampleHolidays } from '../storybook/sampleData';
import { CalendarMonthGrid } from './CalendarMonthGrid';

const meta = {
  title: 'Dashboard/CalendarMonthGrid',
  component: CalendarMonthGrid,
  args: {
    month: '2026-12',
    today: '2026-12-03',
    events: sampleEvents,
    holidays: sampleHolidays,
    labelledBy: 'story-month',
  },
  decorators: [
    (Story) => (
      <div className={layout.wide}>
        <h1 id="story-month" className={layout.heading}>
          December 2026
        </h1>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: [
          'Month view as an ARIA grid: a header row of column headers, then one row per week of',
          'gridcells. Each day reads a summary like "Thursday, December 3, today, 1 post." (holidays',
          'are included), then its posts, each like "Scheduled: Holiday hours are here on Instagram',
          'at 12:00 PM". Names come from content, so visible text is always part of them.',
          '',
          '**Keyboard model** (roving tabindex, one tab stop for the whole grid):',
          '',
          '- **Tab** enters the grid on the active day: today, or the 1st if today is in another month.',
          '- **Arrow Left / Right**: previous / next day.',
          '- **Arrow Up / Down**: the same weekday in the previous / next week.',
          '- **Home / End**: first / last day of that week.',
          '- Movement stops at the edges of the visible weeks.',
          '- **Tab** from a day moves through that day’s posts, then leaves the grid;',
          '  **Shift+Tab** goes back. Clicking a day or post makes that day active.',
          '',
          'The card scrolls horizontally below 760px.',
        ].join('\n'),
      },
    },
  },
} satisfies Meta<typeof CalendarMonthGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const December2026: Story = {};

/** When today is in another month, the 1st is the starting day. */
export const OtherMonth: Story = { args: { today: '2026-11-18' } };

export const Empty: Story = { args: { events: [], holidays: [] } };
