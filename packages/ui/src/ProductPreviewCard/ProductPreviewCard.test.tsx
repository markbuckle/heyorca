import { render, screen, within } from '@testing-library/react';

import { samplePreviewWeek } from '../storybook/sampleData';
import { ProductPreviewCard } from './ProductPreviewCard';

const renderCard = () =>
  render(
    <ProductPreviewCard
      title="Week of December 7"
      workspace="MarkMade workspace"
      days={samplePreviewWeek}
    />,
  );

describe('ProductPreviewCard', () => {
  it('is a figure named by its title', () => {
    renderCard();
    expect(screen.getByRole('figure', { name: 'Week of December 7' })).toHaveTextContent(
      'MarkMade workspace',
    );
  });

  it('lists five days with full day names', () => {
    renderCard();
    const days = screen.getAllByRole('list')[0]!;
    const items = within(days)
      .getAllByRole('listitem')
      .filter((li) => li.parentElement === days);
    expect(items).toHaveLength(5);
    expect(items[0]).toHaveTextContent(/^Mon 7Monday, December 7/);
  });

  it('names each post with status, title and network', () => {
    renderCard();
    const first = screen.getByText('Holiday hours are here').closest('li')!;
    expect(first.textContent?.replace(/\s+/g, ' ')).toBe(
      'Approved: IG Holiday hours are here, Instagram',
    );
    expect(within(first).getByText('IG')).toHaveAttribute('aria-hidden', 'true');
  });
});
