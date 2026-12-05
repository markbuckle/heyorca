import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { sampleHome, sampleLinks, sampleWorkspaces } from '../storybook/sampleData';
import { Sidebar } from './Sidebar';

const renderSidebar = (currentPath: string) =>
  render(
    <Sidebar
      currentPath={currentPath}
      home={sampleHome}
      links={sampleLinks}
      workspace={{ workspaces: sampleWorkspaces, currentId: 'markmade' }}
      trial={{ daysLeft: 14, body: 'Unlock reports, listening and inbox on Pro.' }}
    />,
  );

describe('Sidebar', () => {
  it('is a complementary landmark with a Main navigation of 8 links', () => {
    renderSidebar('/app/calendar');
    expect(screen.getByRole('complementary', { name: 'Sidebar' })).toBeInTheDocument();
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(within(nav).getAllByRole('link')).toHaveLength(8);
  });

  it('marks only the current page', () => {
    renderSidebar('/app/calendar/');
    const current = screen.getAllByRole('link').filter((l) => l.getAttribute('aria-current'));
    expect(current.map((l) => l.textContent)).toEqual(['Calendar']);
  });

  it('has a collapse button that calls onToggleCollapse', async () => {
    const onToggleCollapse = vi.fn();
    render(
      <Sidebar
        currentPath="/app/calendar"
        home={sampleHome}
        links={sampleLinks}
        workspace={{ workspaces: sampleWorkspaces, currentId: 'markmade' }}
        trial={{ daysLeft: 14, body: 'Unlock reports, listening and inbox on Pro.' }}
        onToggleCollapse={onToggleCollapse}
      />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Collapse sidebar' }));
    expect(onToggleCollapse).toHaveBeenCalledOnce();
  });

  it('includes Home, the workspace switcher and the trial card', () => {
    renderSidebar('/app/home');
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: /Workspace: MarkMade/ })).toBeInTheDocument();
    expect(screen.getByText('Your trial ends in 14 days')).toBeInTheDocument();
  });
});
