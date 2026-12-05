import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { sampleSiteLinks } from '../storybook/sampleData';
import { SiteHeader } from './SiteHeader';

describe('SiteHeader', () => {
  beforeEach(() => {
    document.documentElement.dataset.theme = 'light';
  });

  it('is the banner with a home link, primary nav and actions', () => {
    render(<SiteHeader links={sampleSiteLinks} onThemeChange={() => {}} />);
    const banner = screen.getByRole('banner');
    expect(within(banner).getByRole('link', { name: 'HeyOrca' })).toHaveAttribute('href', '/');
    const nav = within(banner).getByRole('navigation', { name: 'Primary' });
    expect(
      within(nav)
        .getAllByRole('link')
        .map((a) => a.textContent),
    ).toEqual(['Features', 'For agencies', 'Pricing', 'Resources']);
    expect(within(banner).getByRole('link', { name: 'Log in' })).toBeInTheDocument();
    expect(within(banner).getByRole('link', { name: 'Start free trial' })).toBeInTheDocument();
  });

  it('passes theme changes to onThemeChange', async () => {
    const onThemeChange = vi.fn();
    render(<SiteHeader links={sampleSiteLinks} onThemeChange={onThemeChange} />);
    await userEvent.click(screen.getByRole('radio', { name: 'Dark theme' }));
    expect(onThemeChange).toHaveBeenCalledWith('dark');
  });
});
