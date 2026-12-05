import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { TopBar } from './TopBar';

describe('TopBar', () => {
  beforeEach(() => {
    document.documentElement.dataset.theme = 'light';
  });

  it('is the banner with named controls', () => {
    render(<TopBar onThemeChange={() => {}} accountInitial="M" />);
    expect(screen.getByRole('banner')).toHaveTextContent('HeyOrca');
    expect(screen.queryByRole('button', { name: 'Collapse sidebar' })).not.toBeInTheDocument();
    for (const name of ['Notifications', 'Account']) {
      expect(screen.getByRole('button', { name })).toBeInTheDocument();
    }
    expect(screen.queryByRole('button', { name: 'Reconnect accounts' })).not.toBeInTheDocument();
    expect(screen.getByRole('radiogroup', { name: 'Theme' })).toBeInTheDocument();
  });

  it('shows the reconnect alert when asked', () => {
    render(<TopBar onThemeChange={() => {}} accountInitial="M" reconnectAlert />);
    expect(screen.getByRole('button', { name: 'Reconnect accounts' })).toBeInTheDocument();
  });

  it('shows the mode switch when given modes', () => {
    render(
      <TopBar
        onThemeChange={() => {}}
        accountInitial="M"
        modes={{
          items: [
            { href: '/app/calendar', label: 'Dashboard', icon: 'dashboard', current: true },
            { href: '/app/chat', label: 'Chat', icon: 'orca' },
          ],
        }}
      />,
    );
    const nav = screen.getByRole('navigation', { name: 'Mode' });
    expect(nav).toHaveTextContent('DashboardChat');
    expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveAttribute('aria-current', 'page');
  });

  it('passes theme changes to onThemeChange', async () => {
    const onThemeChange = vi.fn();
    render(<TopBar onThemeChange={onThemeChange} accountInitial="M" />);
    await userEvent.click(screen.getByRole('radio', { name: 'Dark theme' }));
    expect(onThemeChange).toHaveBeenCalledWith('dark');
  });
});
