import type { Meta, StoryObj } from '@storybook/react-vite';

import * as layout from '../storybook/layout.css';
import { statusNames } from '../tokens/tokens';
import { EventChip } from './EventChip';

const meta = {
  title: 'Dashboard/EventChip',
  component: EventChip,
  args: {
    status: 'scheduled',
    networkCode: 'IG',
    networkName: 'Instagram',
    scheduledAt: '2026-12-03T12:00',
    title: 'Holiday hours are here',
  },
  argTypes: { status: { control: 'inline-radio', options: statusNames } },
  decorators: [
    (Story) => (
      <div className={layout.narrow}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'A post in a calendar day: status icon, network tag, time and title. Its accessible name ' +
          'reads status, title, network and time. Does nothing yet (Create Post window is milestone 4).',
      },
    },
  },
} satisfies Meta<typeof EventChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Scheduled: Story = {};

export const LongTitle: Story = {
  args: { status: 'revision', networkCode: 'FB', title: 'Gift guide: 10 local makers to love' },
};

export const AllStatuses: Story = {
  render: (args) => (
    <div className={layout.stack}>
      {statusNames.map((status) => (
        <EventChip key={status} {...args} status={status} />
      ))}
    </div>
  ),
};
