import { render, screen } from '@testing-library/react';

import { Surface } from './Surface';

describe('Surface', () => {
  it('renders a div by default', () => {
    render(<Surface>Card</Surface>);
    expect(screen.getByText('Card').tagName).toBe('DIV');
  });

  it('renders a landmark element via `as`', () => {
    render(
      <Surface as="nav" aria-label="Primary">
        Links
      </Surface>,
    );
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument();
  });

  it('applies its styles to the child with asChild', () => {
    render(
      <Surface asChild radius="pill">
        <a href="#trends">Trends</a>
      </Surface>,
    );
    const link = screen.getByRole('link', { name: 'Trends' });
    expect(link.className).not.toBe('');
  });

  it('uses a different class per glow', () => {
    render(
      <>
        <Surface glow="card">A</Surface>
        <Surface glow="accent">B</Surface>
      </>,
    );
    expect(screen.getByText('A').className).not.toBe(screen.getByText('B').className);
  });
});
