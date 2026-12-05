import { render, screen, within } from '@testing-library/react';

import { StatusLegend } from './StatusLegend';

const counts = { scheduled: 2, awaiting: 3, approved: 1, revision: 1, draft: 2 };

describe('StatusLegend', () => {
  it('is a list named by its caption, in the wireframe order', () => {
    render(<StatusLegend label="This month" counts={counts} />);
    const list = screen.getByRole('list', { name: 'This month' });
    const items = within(list).getAllByRole('listitem');
    expect(items.map((i) => i.textContent?.split(' ·')[0])).toEqual([
      'Scheduled',
      'Awaiting approval',
      'Needs revision',
      'Approved',
      'Draft',
    ]);
  });

  it('shows each count', () => {
    render(<StatusLegend label="This month" counts={counts} />);
    expect(screen.getByText(/Awaiting approval/)).toHaveTextContent('· 3');
  });
});
