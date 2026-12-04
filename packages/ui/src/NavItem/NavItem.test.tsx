import { render, screen } from '@testing-library/react';
import { type ComponentProps } from 'react';

import { NavItem } from './NavItem';

describe('NavItem', () => {
  it('renders a link', () => {
    render(<NavItem href="/app/inspo" label="Inspo" icon="inspo" />);
    const link = screen.getByRole('link', { name: 'Inspo' });
    expect(link).toHaveAttribute('href', '/app/inspo');
    expect(link).not.toHaveAttribute('aria-current');
  });

  it('marks the current page', () => {
    render(<NavItem href="/app/calendar" label="Calendar" icon="calendar" current />);
    expect(screen.getByRole('link', { name: 'Calendar' })).toHaveAttribute('aria-current', 'page');
  });

  it('shows a PRO badge', () => {
    render(<NavItem href="/app/reports" label="Reports" icon="reports" pro />);
    expect(screen.getByRole('link', { name: 'Reports PRO' })).toBeInTheDocument();
  });

  it('renders through a custom link component', () => {
    const CustomLink = ({ children, ...props }: ComponentProps<'a'>) => (
      <a data-custom="yes" {...props}>
        {children}
      </a>
    );
    render(<NavItem href="/app/notes" label="Notes" icon="notes" linkComponent={CustomLink} />);
    expect(screen.getByRole('link', { name: 'Notes' })).toHaveAttribute('data-custom', 'yes');
  });
});
