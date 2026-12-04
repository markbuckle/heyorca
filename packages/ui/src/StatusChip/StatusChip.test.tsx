import { render, screen } from '@testing-library/react';

import { StatusChip } from './StatusChip';

describe('StatusChip', () => {
  it('shows an icon and a text label, never colour alone', () => {
    const { container } = render(<StatusChip status="revision" />);
    expect(screen.getByText('Needs revision')).toBeInTheDocument();
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('shows a count and reads it as posts', () => {
    render(<StatusChip status="awaiting" count={3} />);
    const chip = screen.getByText(/Awaiting approval/);
    expect(chip).toHaveTextContent('Awaiting approval · 3');
    expect(chip).toHaveTextContent(', 3 posts');
  });

  it('uses the singular for one post', () => {
    render(<StatusChip status="approved" count={1} />);
    expect(screen.getByText(/Approved/)).toHaveTextContent(', 1 post');
  });
});
