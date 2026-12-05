import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { TextField } from './TextField';

describe('TextField', () => {
  it('associates the label with the input', () => {
    render(<TextField label="Work email" type="email" />);
    const input = screen.getByLabelText('Work email');
    expect(input).toHaveAttribute('type', 'email');
  });

  it('keeps a visually hidden label as the accessible name', () => {
    render(<TextField label="Work email" hideLabel />);
    expect(screen.getByRole('textbox', { name: 'Work email' })).toBeInTheDocument();
  });

  it('uses a provided id', () => {
    render(<TextField label="Email" id="email" />);
    expect(screen.getByLabelText('Email')).toHaveAttribute('id', 'email');
  });

  it('accepts typing', async () => {
    render(<TextField label="Email" />);
    const input = screen.getByLabelText('Email');
    await userEvent.type(input, 'you@agency.com');
    expect(input).toHaveValue('you@agency.com');
  });
});
