import type { Meta, StoryObj } from '@storybook/react-vite';

import * as layout from '../storybook/layout.css';
import { statusNames } from '../tokens/tokens';
import { StatusChip } from './StatusChip';

const meta = {
  title: 'Dashboard/StatusChip',
  component: StatusChip,
  args: { status: 'scheduled' },
  argTypes: { status: { control: 'inline-radio', options: statusNames } },
} satisfies Meta<typeof StatusChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Scheduled: Story = {};

export const WithCount: Story = { args: { status: 'awaiting', count: 3 } };

export const AllStatuses: Story = {
  render: () => (
    <div className={layout.row}>
      {statusNames.map((status) => (
        <StatusChip key={status} status={status} />
      ))}
    </div>
  ),
};
