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
    for (const name of [
      'Collapse sidebar',
      'Reconnect accounts',
      'Oscar AI',
      'Notifications',
      'Account',
    ]) {
      expect(screen.getByRole('button', { name })).toBeInTheDocument();
    }
    expect(screen.getByRole('radiogroup', { name: 'Theme' })).toBeInTheDocument();
  });

  it('passes theme changes to onThemeChange', async () => {
    const onThemeChange = vi.fn();
    render(<TopBar onThemeChange={onThemeChange} accountInitial="M" />);
    await userEvent.click(screen.getByRole('radio', { name: 'Dark theme' }));
    expect(onThemeChange).toHaveBeenCalledWith('dark');
  });

  it('calls onToggleSidebar', async () => {
    const onToggleSidebar = vi.fn();
    render(
      <TopBar onThemeChange={() => {}} accountInitial="M" onToggleSidebar={onToggleSidebar} />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Collapse sidebar' }));
    expect(onToggleSidebar).toHaveBeenCalledOnce();
  });
});
