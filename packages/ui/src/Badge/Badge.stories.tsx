import type { Meta, StoryObj } from '@storybook/react-vite';

import * as layout from '../storybook/layout.css';
import { Badge } from './Badge';

const meta = {
  title: 'Primitives/Badge',
  component: Badge,
  args: { children: 'PRO' },
  argTypes: { variant: { control: 'inline-radio', options: ['pro', 'new'] } },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Marks Pro-only navigation items. */
export const Pro: Story = { args: { variant: 'pro' } };

/** Hero announcement pill. */
export const New: Story = { args: { variant: 'new', children: 'New' } };

export const Both: Story = {
  render: () => (
    <div className={layout.row}>
      <Badge>PRO</Badge>
      <Badge variant="new">New</Badge>
    </div>
  ),
};
