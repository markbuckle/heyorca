import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { EventChip } from './EventChip';

const props = {
  status: 'awaiting' as const,
  networkCode: 'IN',
  networkName: 'LinkedIn',
  scheduledAt: '2026-12-04T09:30',
  title: '2026 year in review',
};

describe('EventChip', () => {
  it('is a button named by status, title, network and time', () => {
    render(<EventChip {...props} />);
    const chip = screen.getByRole('button');
    expect(chip).toHaveAccessibleName(
      'Awaiting approval: 2026 year in review on LinkedIn at 9:30 AM',
    );
    expect(chip).toHaveAttribute('type', 'button');
  });

  it('shows the network code, compact time and title (compact parts hidden from assistive tech)', () => {
    render(<EventChip {...props} />);
    const chip = screen.getByRole('button');
    expect(chip).toHaveTextContent('IN');
    expect(chip).toHaveTextContent('9:30a 2026 year in review');
  });

  it('forwards clicks', async () => {
    const onClick = vi.fn();
    render(<EventChip {...props} onClick={onClick} />);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
  });
});
