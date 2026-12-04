import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Button } from './Button';

describe('Button', () => {
  it('renders an accessible button with type="button" by default', () => {
    render(<Button>Schedule post</Button>);
    const button = screen.getByRole('button', { name: 'Schedule post' });
    expect(button).toHaveAttribute('type', 'button');
  });

  it('applies different classes per variant and size', () => {
    const { rerender } = render(<Button variant="primary">Go</Button>);
    const primary = screen.getByRole('button').className;
    rerender(
      <Button variant="secondary" size="lg">
        Go
      </Button>,
    );
    expect(screen.getByRole('button').className).not.toBe(primary);
  });

  it('defaults to the secondary variant', () => {
    const { rerender } = render(<Button>Go</Button>);
    const fallback = screen.getByRole('button').className;
    rerender(<Button variant="secondary">Go</Button>);
    expect(screen.getByRole('button').className).toBe(fallback);
  });

  it('calls onClick when pressed', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('does not fire onClick when disabled', async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders its child element when asChild is set', () => {
    render(
      <Button asChild>
        <a href="/app/calendar">Open calendar</a>
      </Button>,
    );
    expect(screen.getByRole('link', { name: 'Open calendar' })).toHaveAttribute(
      'href',
      '/app/calendar',
    );
  });
});
