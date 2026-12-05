import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import type { ThemeName } from '../tokens/tokens';
import { ThemeToggle } from './ThemeToggle';

const setDocTheme = (theme: ThemeName) => {
  document.documentElement.dataset.theme = theme;
};

describe('ThemeToggle', () => {
  beforeEach(() => setDocTheme('light'));

  it('is a radio group named "Theme" that reflects <html data-theme>', () => {
    render(<ThemeToggle onThemeChange={setDocTheme} />);
    expect(screen.getByRole('radiogroup', { name: 'Theme' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Light theme' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
    expect(screen.getByRole('radio', { name: 'Dark theme' })).toHaveAttribute(
      'aria-checked',
      'false',
    );
  });

  it('calls onThemeChange and updates when the theme changes', async () => {
    const onThemeChange = vi.fn(setDocTheme);
    render(<ThemeToggle onThemeChange={onThemeChange} />);
    await userEvent.click(screen.getByRole('radio', { name: 'Dark theme' }));
    expect(onThemeChange).toHaveBeenLastCalledWith('dark');
    await waitFor(() =>
      expect(screen.getByRole('radio', { name: 'Dark theme' })).toHaveAttribute(
        'aria-checked',
        'true',
      ),
    );
  });

  it('follows theme changes made elsewhere', async () => {
    render(<ThemeToggle onThemeChange={setDocTheme} />);
    act(() => setDocTheme('dark'));
    await waitFor(() =>
      expect(screen.getByRole('radio', { name: 'Dark theme' })).toHaveAttribute(
        'aria-checked',
        'true',
      ),
    );
  });

  it('switches theme with the arrow keys', async () => {
    const onThemeChange = vi.fn(setDocTheme);
    render(<ThemeToggle onThemeChange={onThemeChange} />);
    await userEvent.tab();
    expect(screen.getByRole('radio', { name: 'Light theme' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    expect(onThemeChange).toHaveBeenLastCalledWith('dark');
  });

  it('does not call onThemeChange when the current theme is chosen again', async () => {
    const onThemeChange = vi.fn(setDocTheme);
    render(<ThemeToggle onThemeChange={onThemeChange} />);
    await userEvent.click(screen.getByRole('radio', { name: 'Light theme' }));
    expect(onThemeChange).not.toHaveBeenCalled();
  });
});
