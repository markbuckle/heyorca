import type { Meta, StoryObj } from '@storybook/react-vite';

import * as layout from '../storybook/layout.css';
import { sampleHome, sampleLinks, sampleWorkspaces } from '../storybook/sampleData';
import { Sidebar } from './Sidebar';

const meta = {
  title: 'Dashboard/Sidebar',
  component: Sidebar,
  args: {
    currentPath: '/app/calendar',
    home: sampleHome,
    links: sampleLinks,
    workspace: { workspaces: sampleWorkspaces, currentId: 'markmade' },
    trial: { daysLeft: 14, body: 'Unlock reports, listening and inbox on Pro.' },
  },
  decorators: [
    (Story) => (
      <div className={layout.sidebarFrame}>
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OnCalendar: Story = {};

export const OnReports: Story = { args: { currentPath: '/app/reports' } };
