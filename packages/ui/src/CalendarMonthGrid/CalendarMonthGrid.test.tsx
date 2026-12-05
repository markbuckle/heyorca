import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { sampleEvents, sampleHolidays } from '../storybook/sampleData';
import { CalendarMonthGrid } from './CalendarMonthGrid';

// A day is named by its summary ("Thursday, December 3, today, 1 post.") followed by its posts.
const cell = (name: string | RegExp) =>
  screen.getByRole('gridcell', {
    name: typeof name === 'string' ? (n) => n.startsWith(`${name}.`) : name,
  });

const renderGrid = (today = '2026-12-03') =>
  render(
    <>
      <button type="button">Before</button>
      <h1 id="month">December 2026</h1>
      <CalendarMonthGrid
        month="2026-12"
        today={today}
        events={sampleEvents}
        holidays={sampleHolidays}
        labelledBy="month"
      />
      <button type="button">After</button>
    </>,
  );

describe('CalendarMonthGrid', () => {
  it('has grid > row > columnheader / gridcell structure, named by the heading', () => {
    renderGrid();
    const grid = screen.getByRole('grid', { name: 'December 2026' });
    const rows = within(grid).getAllByRole('row');
    expect(rows).toHaveLength(6); // header + 5 weeks
    expect(within(rows[0]!).getAllByRole('columnheader')).toHaveLength(7);
    expect(within(rows[0]!).getByRole('columnheader', { name: /Sunday/ })).toBeInTheDocument();
    for (const week of rows.slice(1)) expect(within(week).getAllByRole('gridcell')).toHaveLength(7);
  });

  it('labels days with weekday, date, today, holidays and post count', () => {
    renderGrid();
    expect(cell('Thursday, December 3, today, 1 post')).toHaveAttribute('aria-current', 'date');
    expect(cell('Thursday, December 17, 2 posts')).toBeInTheDocument();
    expect(cell('Thursday, December 24, Christmas Eve, no posts')).toBeInTheDocument();
    expect(cell('Sunday, November 29, no posts')).toBeInTheDocument();
    expect(cell('Friday, January 1, New Year’s Day, no posts')).toBeInTheDocument();
  });

  it('reads a day’s summary, then its posts', () => {
    renderGrid();
    expect(cell(/December 3, today/)).toHaveAccessibleName(
      'Thursday, December 3, today, 1 post. Scheduled: Holiday hours are here on Instagram at 12:00 PM',
    );
  });

  it('names posts with status, title, network and time', () => {
    renderGrid();
    expect(
      screen.getByRole('button', {
        name: (n) =>
          n.replace(/\s+/g, ' ') === 'Scheduled: Holiday hours are here on Instagram at 12:00 PM',
      }),
    ).toBeInTheDocument();
  });

  it('has one tab stop, on today', async () => {
    renderGrid();
    screen.getByRole('button', { name: 'Before' }).focus();
    await userEvent.tab();
    expect(cell(/December 3, today/)).toHaveFocus();
    const tabbable = screen.getAllByRole('gridcell').filter((c) => c.tabIndex === 0);
    expect(tabbable).toHaveLength(1);
  });

  it('starts on the 1st when today is in another month', async () => {
    renderGrid('2026-11-18');
    screen.getByRole('button', { name: 'Before' }).focus();
    await userEvent.tab();
    expect(cell(/^Tuesday, December 1,/)).toHaveFocus();
  });

  it('moves with arrow keys, Home and End', async () => {
    renderGrid();
    cell(/December 3, today/).focus();

    await userEvent.keyboard('{ArrowRight}');
    expect(cell(/^Friday, December 4,/)).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
    expect(cell(/^Wednesday, December 2,/)).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(cell(/^Wednesday, December 9,/)).toHaveFocus();
    await userEvent.keyboard('{ArrowUp}');
    expect(cell(/^Wednesday, December 2,/)).toHaveFocus();
    await userEvent.keyboard('{Home}');
    expect(cell(/^Sunday, November 29,/)).toHaveFocus();
    await userEvent.keyboard('{End}');
    expect(cell(/^Saturday, December 5,/)).toHaveFocus();
    expect(cell(/^Saturday, December 5,/)).toHaveAttribute('tabindex', '0');
    expect(cell(/December 3, today/)).toHaveAttribute('tabindex', '-1');
  });

  it('stops at the edges of the view', async () => {
    renderGrid();
    cell(/^Sunday, November 29,/).focus();
    await userEvent.keyboard('{ArrowLeft}{ArrowUp}');
    expect(cell(/^Sunday, November 29,/)).toHaveFocus();
  });

  it('tabs from a day into its posts, then out of the grid', async () => {
    renderGrid();
    cell(/December 17/).focus();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: /Extended hours this week/ })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: /Last call for shipping/ })).toHaveFocus();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
    await userEvent.tab({ shift: true });
    await userEvent.tab({ shift: true });
    await userEvent.tab({ shift: true });
    expect(cell(/December 17/)).toHaveFocus();
  });

  it('makes a clicked post’s day active', async () => {
    const onEventClick = vi.fn();
    render(
      <CalendarMonthGrid
        month="2026-12"
        today="2026-12-03"
        events={sampleEvents}
        label="December 2026"
        onEventClick={onEventClick}
      />,
    );
    await userEvent.click(screen.getByRole('button', { name: /Winter tablescape ideas/ }));
    expect(onEventClick).toHaveBeenCalledWith('p5');
    expect(cell(/December 15/)).toHaveAttribute('tabindex', '0');
  });
});
