import type { Meta, StoryObj } from '@storybook/react-vite';

import { Icon } from '../icons/icons';
import * as layout from '../storybook/layout.css';
import { IconButton } from './IconButton';

const meta = {
  title: 'Primitives/IconButton',
  component: IconButton,
  args: { label: 'Notifications', children: <Icon name="bell" /> },
  argTypes: {
    shape: { control: 'inline-radio', options: ['square', 'round'] },
    size: { control: 'inline-radio', options: ['md', 'sm'] },
    tone: { control: 'inline-radio', options: ['default', 'brand'] },
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** The account avatar: round, soft pink, with an initial. */
export const Account: Story = {
  args: { label: 'Account', shape: 'round', tone: 'brand', children: 'M' },
};

/** The sidebar's collapse button: round and 30px, centred on the sidebar edge. */
export const Collapse: Story = {
  args: {
    label: 'Collapse sidebar',
    shape: 'round',
    size: 'sm',
    children: <Icon name="chevronsLeft" size={16} />,
  },
};

export const TopBarSet: Story = {
  render: () => (
    <div className={layout.row}>
      <IconButton label="Previous month">
        <Icon name="chevronLeft" size={16} />
      </IconButton>
      <IconButton label="Next month">
        <Icon name="chevronRight" size={16} />
      </IconButton>
      <IconButton label="Notifications">
        <Icon name="bell" />
      </IconButton>
      <IconButton label="Account" shape="round" tone="brand">
        M
      </IconButton>
    </div>
  ),
};
