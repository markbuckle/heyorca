import type { Meta, StoryObj } from '@storybook/react-vite';

import * as layout from '../storybook/layout.css';
import { NavItem } from './NavItem';

const meta = {
  title: 'Dashboard/NavItem',
  component: NavItem,
  args: { href: '#calendar', label: 'Calendar', icon: 'calendar' },
  decorators: [
    (Story) => (
      <nav aria-label="Story" className={layout.sidebarFrame}>
        <div className={layout.stack}>
          <Story />
        </div>
      </nav>
    ),
  ],
} satisfies Meta<typeof NavItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** The current page: soft pink with an inset ring, aria-current="page". */
export const Current: Story = { args: { current: true } };

export const Pro: Story = {
  args: { href: '#reports', label: 'Reports', icon: 'reports', pro: true },
};
