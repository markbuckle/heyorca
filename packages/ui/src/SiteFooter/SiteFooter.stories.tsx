import type { Meta, StoryObj } from '@storybook/react-vite';

import { sampleFooterColumns, sampleLegalLinks } from '../storybook/sampleData';
import { SiteFooter } from './SiteFooter';

const meta = {
  title: 'Landing/SiteFooter',
  component: SiteFooter,
  args: {
    tagline: 'Making marketing human by helping teams build authentic communities.',
    columns: sampleFooterColumns,
    legalLinks: sampleLegalLinks,
  },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SiteFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
