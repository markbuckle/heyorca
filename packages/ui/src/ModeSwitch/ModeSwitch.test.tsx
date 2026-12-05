import { render, screen, within } from '@testing-library/react';
import { type ComponentProps } from 'react';

import { ModeSwitch } from './ModeSwitch';

const items = [
  { href: '/app/calendar', label: 'Dashboard', icon: 'dashboard', current: true },
  { href: '/app/chat', label: 'Chat', icon: 'orca' },
] as const;

describe('ModeSwitch', () => {
  it('is a named navigation landmark of links', () => {
    render(<ModeSwitch items={items} />);
    const nav = screen.getByRole('navigation', { name: 'Mode' });
    expect(within(nav).getByRole('link', { name: 'Dashboard' })).toHaveAttribute(
      'href',
      '/app/calendar',
    );
    expect(within(nav).getByRole('link', { name: 'Chat' })).toHaveAttribute('href', '/app/chat');
  });

  it('marks only the current mode', () => {
    render(<ModeSwitch items={items} />);
    expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Chat' })).not.toHaveAttribute('aria-current');
  });

  it('renders through a custom link component', () => {
    const CustomLink = ({ children, ...props }: ComponentProps<'a'>) => (
      <a data-custom="yes" {...props}>
        {children}
      </a>
    );
    render(<ModeSwitch items={items} linkComponent={CustomLink} />);
    expect(screen.getByRole('link', { name: 'Chat' })).toHaveAttribute('data-custom', 'yes');
  });
});
