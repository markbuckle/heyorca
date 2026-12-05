import { render, screen } from '@testing-library/react';

import { Badge } from './Badge';

describe('Badge', () => {
  it('renders its text', () => {
    render(<Badge>PRO</Badge>);
    expect(screen.getByText('PRO').tagName).toBe('SPAN');
  });

  it('styles each variant differently', () => {
    render(
      <>
        <Badge>PRO</Badge>
        <Badge variant="new">New</Badge>
      </>,
    );
    expect(screen.getByText('PRO').className).not.toBe(screen.getByText('New').className);
  });
});
