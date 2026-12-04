import type { Meta, StoryObj } from '@storybook/react-vite';

import * as layout from '../storybook/layout.css';
import { TrialCard } from './TrialCard';

const meta = {
  title: 'Dashboard/TrialCard',
  component: TrialCard,
  args: { daysLeft: 14, body: 'Unlock reports, listening and inbox on Pro.' },
  decorators: [
    (Story) => (
      <div className={layout.sidebarFrame}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TrialCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LastDay: Story = { args: { daysLeft: 1 } };
