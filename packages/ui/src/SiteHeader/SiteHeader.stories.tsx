import type { Meta, StoryObj } from '@storybook/react-vite';

import { sampleSiteLinks } from '../storybook/sampleData';
import type { ThemeName } from '../tokens/tokens';
import { SiteHeader } from './SiteHeader';

const meta = {
  title: 'Landing/SiteHeader',
  component: SiteHeader,
  args: {
    links: sampleSiteLinks,
    // In the app this is setTheme(); here it only switches <html data-theme>.
    onThemeChange: (theme: ThemeName) => {
      document.documentElement.dataset.theme = theme;
    },
  },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SiteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
