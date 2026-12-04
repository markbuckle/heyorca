import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Icon } from '../icons/icons';
import { IconButton } from './IconButton';

describe('IconButton', () => {
  it('is named by its label, not its icon', () => {
    render(
      <IconButton label="Notifications">
        <Icon name="bell" />
      </IconButton>,
    );
    const button = screen.getByRole('button', { name: 'Notifications' });
    expect(button).toHaveAttribute('type', 'button');
  });

  it('uses the label for text content such as an initial', () => {
    render(
      <IconButton label="Account" shape="round" tone="brand">
        M
      </IconButton>,
    );
    expect(screen.getByRole('button', { name: 'Account' })).toHaveTextContent('M');
  });

  it('changes class with shape and tone', () => {
    const { rerender } = render(<IconButton label="A">A</IconButton>);
    const base = screen.getByRole('button').className;
    rerender(
      <IconButton label="A" shape="round" tone="brand">
        A
      </IconButton>,
    );
    expect(screen.getByRole('button').className).not.toBe(base);
  });

  it('calls onClick', async () => {
    const onClick = vi.fn();
    render(
      <IconButton label="Next month" onClick={onClick}>
        <Icon name="chevronRight" />
      </IconButton>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Next month' }));
    expect(onClick).toHaveBeenCalledOnce();
  });
});
