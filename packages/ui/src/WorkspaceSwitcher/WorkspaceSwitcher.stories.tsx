import type { Meta, StoryObj } from '@storybook/react-vite';

import * as layout from '../storybook/layout.css';
import { sampleWorkspaces } from '../storybook/sampleData';
import { WorkspaceSwitcher } from './WorkspaceSwitcher';

const meta = {
  title: 'Dashboard/WorkspaceSwitcher',
  component: WorkspaceSwitcher,
  args: { workspaces: sampleWorkspaces, currentId: 'markmade' },
  decorators: [
    (Story) => (
      <div className={layout.sidebarFrame}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Opens a Radix DropdownMenu: workspaces as radio items (current one checked), then ' +
          '"Create workspace". Enter, Space or Arrow Down opens it; Escape closes it.',
      },
    },
  },
} satisfies Meta<typeof WorkspaceSwitcher>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
