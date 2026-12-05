import type { Meta, StoryObj } from '@storybook/react-vite';

import { ModeSwitch } from './ModeSwitch';

const meta = {
  title: 'Dashboard/ModeSwitch',
  component: ModeSwitch,
  args: {
    items: [
      { href: '#dashboard', label: 'Dashboard', icon: 'dashboard', current: true },
      { href: '#chat', label: 'Chat', icon: 'orca' },
    ],
  },
  parameters: {
    docs: {
      description: {
        component:
          'Links between the dashboard modes. The current mode has aria-current="page". ' +
          'Tab moves through the links.',
      },
    },
  },
} satisfies Meta<typeof ModeSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Dashboard: Story = {};

export const Chat: Story = {
  args: {
    items: [
      { href: '#dashboard', label: 'Dashboard', icon: 'dashboard' },
      { href: '#chat', label: 'Chat', icon: 'orca', current: true },
    ],
  },
};
