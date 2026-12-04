import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { EmailCapture } from './EmailCapture';

describe('EmailCapture', () => {
  it('has a labelled email field', () => {
    render(<EmailCapture />);
    const input = screen.getByRole('textbox', { name: 'Work email' });
    expect(input).toHaveAttribute('type', 'email');
    expect(input).toHaveAttribute('autocomplete', 'email');
  });

  it('submits the email with the button or Enter', async () => {
    const onSubmit = vi.fn();
    render(<EmailCapture onSubmit={onSubmit} />);
    const input = screen.getByRole('textbox', { name: 'Work email' });
    await userEvent.type(input, 'sam@agency.com');
    await userEvent.click(screen.getByRole('button', { name: 'Start free trial' }));
    expect(onSubmit).toHaveBeenLastCalledWith('sam@agency.com');
    await userEvent.type(input, '{Enter}');
    expect(onSubmit).toHaveBeenCalledTimes(2);
  });

  it('calls onBookTour without submitting', async () => {
    const onSubmit = vi.fn();
    const onBookTour = vi.fn();
    render(<EmailCapture onSubmit={onSubmit} onBookTour={onBookTour} />);
    await userEvent.click(screen.getByRole('button', { name: 'Book a tour' }));
    expect(onBookTour).toHaveBeenCalledOnce();
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
