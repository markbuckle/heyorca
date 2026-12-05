import { render, screen } from '@testing-library/react';

import { FeedbackCard } from './FeedbackCard';

describe('FeedbackCard', () => {
  it('shows the source, the quote, the post and the outcome', () => {
    render(
      <FeedbackCard
        source="Client feedback"
        time="just now"
        quote="Love this one, ship it!"
        postTitle="Holiday hours are here"
        networkName="Instagram"
        outcome="Approved without logging in"
      />,
    );
    // Browsers name the figure from its figcaption; jsdom's name computation doesn't, so check
    // the caption directly.
    const figure = screen.getByRole('figure');
    expect(figure.querySelector('figcaption')).toHaveTextContent('Client feedback · just now');
    expect(figure.querySelector('blockquote')).toHaveTextContent('“Love this one, ship it!”');
    expect(figure).toHaveTextContent('Holiday hours are here · Instagram');
    expect(figure).toHaveTextContent('Approved without logging in');
  });
});
