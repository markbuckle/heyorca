import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { WorkspaceSwitcher } from './WorkspaceSwitcher';

const workspaces = [
  { id: 'markmade', name: 'MarkMade', plan: 'Free plan' },
  { id: 'studio', name: 'Studio North', plan: 'Pro plan' },
];

describe('WorkspaceSwitcher', () => {
  it('names the button with "Workspace" and the current workspace', () => {
    render(<WorkspaceSwitcher workspaces={workspaces} currentId="markmade" />);
    expect(screen.getByRole('button', { name: 'Workspace: MarkMade Free plan' })).toHaveAttribute(
      'aria-haspopup',
      'menu',
    );
  });

  it('lists workspaces as radio items with the current one checked', async () => {
    const onSelect = vi.fn();
    render(<WorkspaceSwitcher workspaces={workspaces} currentId="markmade" onSelect={onSelect} />);
    screen.getByRole('button', { name: /Workspace/ }).focus();
    await userEvent.keyboard('{Enter}');

    expect(await screen.findByRole('menuitemradio', { name: 'MarkMade' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Studio North' }));
    expect(onSelect).toHaveBeenCalledWith('studio');
  });

  it('offers to create a workspace', async () => {
    const onCreate = vi.fn();
    render(<WorkspaceSwitcher workspaces={workspaces} currentId="markmade" onCreate={onCreate} />);
    screen.getByRole('button', { name: /Workspace/ }).focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Create workspace' }));
    expect(onCreate).toHaveBeenCalledOnce();
  });
});
