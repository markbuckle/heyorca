import { render, screen, within } from '@testing-library/react';

import { sampleFooterColumns, sampleLegalLinks } from '../storybook/sampleData';
import { SiteFooter } from './SiteFooter';

const renderFooter = () =>
  render(
    <SiteFooter
      tagline="Making marketing human."
      columns={sampleFooterColumns}
      legalLinks={sampleLegalLinks}
    />,
  );

describe('SiteFooter', () => {
  it('keeps the disclaimer exactly', () => {
    renderFooter();
    expect(
      screen.getByText(
        'Concept redesign by Mark Buckle. Not affiliated with or endorsed by HeyOrca.',
      ),
    ).toBeInTheDocument();
  });

  it('is the contentinfo landmark with a footer nav of titled columns', () => {
    renderFooter();
    const footer = screen.getByRole('contentinfo');
    const nav = within(footer).getByRole('navigation', { name: 'Footer' });
    expect(
      within(nav)
        .getAllByRole('heading', { level: 2 })
        .map((h) => h.textContent),
    ).toEqual(['Product', 'Resources', 'Company']);
    expect(within(nav).getByRole('link', { name: 'Approvals' })).toBeInTheDocument();
  });

  it('lists legal links without reading the separators', () => {
    renderFooter();
    const legal = screen.getByRole('list', { name: 'Legal' });
    expect(
      within(legal)
        .getAllByRole('link')
        .map((a) => a.textContent),
    ).toEqual(['Privacy', 'Terms', 'Accessibility']);
    expect(within(legal).getAllByText('·')[0]).toHaveAttribute('aria-hidden', 'true');
  });
});
