import type { Meta, StoryObj } from '@storybook/react-vite';

import { sampleCounts } from '../storybook/sampleData';
import { StatusLegend } from './StatusLegend';

const meta = {
  title: 'Dashboard/StatusLegend',
  component: StatusLegend,
  args: { label: 'This month', counts: sampleCounts },
} satisfies Meta<typeof StatusLegend>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ThisMonth: Story = {};
