import { render, screen, within } from '@testing-library/react';

import { Hero } from './Hero';

const renderHero = (extra = {}) =>
  render(
    <Hero
      announcement={{ badge: 'New', label: 'Discover this week’s social trends', href: '#trends' }}
      title={
        <>
          The social media tool your team and clients will <em>actually</em> love
        </>
      }
      lede="Plan, approve and publish in one place."
      note="No credit card required"
      {...extra}
    />,
  );

describe('Hero', () => {
  it('is a region named by its h1', () => {
    renderHero();
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent(
      'The social media tool your team and clients will actually love',
    );
    expect(screen.getByRole('region', { name: heading.textContent ?? '' })).toBeInTheDocument();
  });

  it('has the announcement link, the email form and the note', () => {
    renderHero();
    expect(
      screen.getByRole('link', { name: 'New Discover this week’s social trends' }),
    ).toHaveAttribute('href', '#trends');
    expect(screen.getByRole('textbox', { name: 'Work email' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Start free trial' })).toBeInTheDocument();
    expect(screen.getByText('No credit card required')).toBeInTheDocument();
  });

  it('renders the preview and the floating feedback', () => {
    renderHero({ preview: <p>Preview</p>, feedback: <p>Feedback</p> });
    const region = screen.getByRole('region');
    expect(within(region).getByText('Preview')).toBeInTheDocument();
    expect(within(region).getByText('Feedback')).toBeInTheDocument();
  });
});
