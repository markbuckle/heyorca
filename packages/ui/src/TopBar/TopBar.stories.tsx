import type { Meta, StoryObj } from '@storybook/react-vite';

import type { ThemeName } from '../tokens/tokens';
import { TopBar } from './TopBar';

const meta = {
  title: 'Dashboard/TopBar',
  component: TopBar,
  args: {
    accountInitial: 'M',
    modes: {
      items: [
        { href: '#dashboard', label: 'Dashboard', icon: 'dashboard', current: true },
        { href: '#chat', label: 'Chat', icon: 'orca' },
      ],
    },
    // In the app this is setTheme(); here it only switches <html data-theme>.
    onThemeChange: (theme: ThemeName) => {
      document.documentElement.dataset.theme = theme;
    },
  },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof TopBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithReconnectAlert: Story = { args: { reconnectAlert: true } };
