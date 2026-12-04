import { render, screen } from '@testing-library/react';

import { Icon, iconNames, LogoMark, OrcaDarkIcon, OrcaLightIcon } from './icons';

describe('icons', () => {
  it('is decorative by default', () => {
    const { container } = render(<Icon name="calendar" />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('stroke', 'currentColor');
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('gets an accessible name when given a title', () => {
    render(<Icon name="approved" title="Approved" />);
    expect(screen.getByRole('img', { name: 'Approved' })).toBeInTheDocument();
  });

  it('renders every icon in the set', () => {
    for (const name of iconNames) {
      const { container, unmount } = render(<Icon name={name} />);
      expect(container.querySelector('svg')?.childElementCount).toBeGreaterThan(0);
      unmount();
    }
  });

  it('uses per-icon stroke widths unless overridden', () => {
    const { container, rerender } = render(<Icon name="approved" />);
    expect(container.querySelector('svg')).toHaveAttribute('stroke-width', '2.2');
    rerender(<Icon name="approved" strokeWidth={2.4} />);
    expect(container.querySelector('svg')).toHaveAttribute('stroke-width', '2.4');
  });

  it('renders the logo mark and both orcas', () => {
    render(
      <>
        <LogoMark title="Logo" />
        <OrcaLightIcon title="Light orca" />
        <OrcaDarkIcon title="Dark orca" />
      </>,
    );
    expect(screen.getByRole('img', { name: 'Logo' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Light orca' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Dark orca' })).toBeInTheDocument();
  });
});
