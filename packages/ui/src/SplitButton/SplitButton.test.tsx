import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { SplitButton } from './SplitButton';

const setup = () => {
  const onClick = vi.fn();
  const onNote = vi.fn();
  render(
    <SplitButton
      label="Create post"
      onClick={onClick}
      menuLabel="More create options"
      items={[{ label: 'Create post' }, { label: 'Create note', onSelect: onNote }]}
    />,
  );
  return { onClick, onNote };
};

describe('SplitButton', () => {
  it('runs the main action', async () => {
    const { onClick } = setup();
    await userEvent.click(screen.getByRole('button', { name: 'Create post' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('has a named menu button that starts closed', () => {
    setup();
    const trigger = screen.getByRole('button', { name: 'More create options' });
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('opens the menu from the keyboard and runs an item', async () => {
    const { onNote } = setup();
    screen.getByRole('button', { name: 'More create options' }).focus();
    await userEvent.keyboard('{Enter}');

    expect(await screen.findByRole('menu')).toBeInTheDocument();
    expect(screen.getAllByRole('menuitem').map((item) => item.textContent)).toEqual([
      'Create post',
      'Create note',
    ]);

    await userEvent.click(screen.getByRole('menuitem', { name: 'Create note' }));
    expect(onNote).toHaveBeenCalledOnce();
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });
});
