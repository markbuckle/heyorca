import { render, screen } from '@testing-library/react';

import { HolidayLabel } from './HolidayLabel';

describe('HolidayLabel', () => {
  it('shows the holiday name with a decorative flag', () => {
    const { container } = render(<HolidayLabel name="Boxing Day" />);
    expect(screen.getByText('Boxing Day')).toBeInTheDocument();
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });
});
