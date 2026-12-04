import type { Meta, StoryObj } from '@storybook/react-vite';

import { FeedbackCard } from './FeedbackCard';

const meta = {
  title: 'Landing/FeedbackCard',
  component: FeedbackCard,
  args: {
    source: 'Client feedback',
    time: 'just now',
    quote: 'Love this one, ship it!',
    postTitle: 'Holiday hours are here',
    networkName: 'Instagram',
    outcome: 'Approved without logging in',
  },
} satisfies Meta<typeof FeedbackCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Approved: Story = {};

export const NeedsRevision: Story = {
  args: {
    status: 'revision',
    quote: 'Can we swap the second photo?',
    outcome: 'Revision requested without logging in',
  },
};
