import type { Meta, StoryObj } from '@storybook/react-vite';

import { Icon } from '../icons/icons';
import { SplitButton } from './SplitButton';

const meta = {
  title: 'Primitives/SplitButton',
  component: SplitButton,
  args: {
    label: 'Create post',
    icon: <Icon name="plus" size={16} />,
    menuLabel: 'More create options',
    items: [{ label: 'Create post' }, { label: 'Create note' }, { label: 'Bulk upload' }],
  },
  parameters: {
    docs: {
      description: {
        component:
          'Main action plus a Radix DropdownMenu. The chevron opens the menu with Enter, Space or ' +
          'Arrow Down; arrow keys move through items, Escape closes and returns focus.',
      },
    },
  },
} satisfies Meta<typeof SplitButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CreatePost: Story = {};
