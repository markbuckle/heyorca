import type { Meta, StoryObj } from '@storybook/react-vite';

import { FeedbackCard } from '../FeedbackCard/FeedbackCard';
import { ProductPreviewCard } from '../ProductPreviewCard/ProductPreviewCard';
import { samplePreviewWeek } from '../storybook/sampleData';
import { Hero } from './Hero';

const meta = {
  title: 'Landing/Hero',
  component: Hero,
  args: {
    announcement: { badge: 'New', label: 'Discover this week’s social trends', href: '#trends' },
    title: (
      <>
        The social media tool your team and clients will <em>actually</em> love
      </>
    ),
    lede:
      'Plan, approve and publish in one place, then reply to every comment from the same inbox. ' +
      'Clients approve posts without logging in.',
    note: 'No credit card required · Unlimited users on every paid plan',
  },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithShowcase: Story = {
  args: {
    preview: (
      <ProductPreviewCard
        title="Week of December 7"
        workspace="MarkMade workspace"
        days={samplePreviewWeek}
      />
    ),
    feedback: (
      <FeedbackCard
        source="Client feedback"
        time="just now"
        quote="Love this one, ship it!"
        postTitle="Holiday hours are here"
        networkName="Instagram"
        outcome="Approved without logging in"
      />
    ),
  },
};

export const TextOnly: Story = {};
