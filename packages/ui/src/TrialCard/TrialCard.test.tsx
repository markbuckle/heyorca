import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { TrialCard } from './TrialCard';

describe('TrialCard', () => {
  it('shows days left and the body', () => {
    render(<TrialCard daysLeft={14} body="Unlock reports, listening and inbox on Pro." />);
    expect(screen.getByText('Your trial ends in 14 days')).toBeInTheDocument();
    expect(screen.getByText('Unlock reports, listening and inbox on Pro.')).toBeInTheDocument();
  });

  it('uses the singular for one day', () => {
    render(<TrialCard daysLeft={1} body="Last chance." />);
    expect(screen.getByText('Your trial ends in 1 day')).toBeInTheDocument();
  });

  it('wires Upgrade and Book a tour', async () => {
    const onUpgrade = vi.fn();
    const onBookTour = vi.fn();
    render(<TrialCard daysLeft={3} body="x" onUpgrade={onUpgrade} onBookTour={onBookTour} />);
    await userEvent.click(screen.getByRole('button', { name: 'Upgrade' }));
    await userEvent.click(screen.getByRole('button', { name: 'Book a tour' }));
    expect(onUpgrade).toHaveBeenCalledOnce();
    expect(onBookTour).toHaveBeenCalledOnce();
  });
});
