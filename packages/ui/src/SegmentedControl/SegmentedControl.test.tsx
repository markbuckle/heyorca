import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { SegmentedControl } from './SegmentedControl';

const options = [
  { value: 'month', label: 'Month' },
  { value: 'week', label: 'Week' },
  { value: 'day', label: 'Day' },
  { value: 'grid', label: 'Grid' },
];

describe('SegmentedControl', () => {
  it('is a named radio group with the default option checked', () => {
    render(<SegmentedControl label="Calendar view" options={options} defaultValue="month" />);
    expect(screen.getByRole('radiogroup', { name: 'Calendar view' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Month' })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByRole('radio', { name: 'Week' })).toHaveAttribute('aria-checked', 'false');
  });

  it('selects an option on click and reports it', async () => {
    const onValueChange = vi.fn();
    render(
      <SegmentedControl
        label="Calendar view"
        options={options}
        defaultValue="month"
        onValueChange={onValueChange}
      />,
    );
    await userEvent.click(screen.getByRole('radio', { name: 'Week' }));
    expect(onValueChange).toHaveBeenLastCalledWith('week');
    expect(screen.getByRole('radio', { name: 'Week' })).toHaveAttribute('aria-checked', 'true');
  });

  it('never deselects the checked option', async () => {
    render(<SegmentedControl label="Calendar view" options={options} defaultValue="month" />);
    await userEvent.click(screen.getByRole('radio', { name: 'Month' }));
    expect(screen.getByRole('radio', { name: 'Month' })).toHaveAttribute('aria-checked', 'true');
  });

  it('moves and selects with arrow keys, with one tab stop', async () => {
    render(
      <>
        <SegmentedControl label="Calendar view" options={options} defaultValue="week" />
        <button type="button">After</button>
      </>,
    );
    await userEvent.tab();
    expect(screen.getByRole('radio', { name: 'Week' })).toHaveFocus();

    await userEvent.keyboard('{ArrowRight}');
    const day = screen.getByRole('radio', { name: 'Day' });
    expect(day).toHaveFocus();
    expect(day).toHaveAttribute('aria-checked', 'true');

    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
  });

  it('follows a controlled value', () => {
    const { rerender } = render(<SegmentedControl label="View" options={options} value="month" />);
    rerender(<SegmentedControl label="View" options={options} value="grid" />);
    expect(screen.getByRole('radio', { name: 'Grid' })).toHaveAttribute('aria-checked', 'true');
  });
});
