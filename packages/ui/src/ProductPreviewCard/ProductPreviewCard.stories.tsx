import type { Meta, StoryObj } from '@storybook/react-vite';

import * as layout from '../storybook/layout.css';
import { samplePreviewWeek } from '../storybook/sampleData';
import { ProductPreviewCard } from './ProductPreviewCard';

const meta = {
  title: 'Landing/ProductPreviewCard',
  component: ProductPreviewCard,
  args: {
    title: 'Week of December 7',
    workspace: 'MarkMade workspace',
    days: samplePreviewWeek,
  },
  decorators: [
    (Story) => (
      <div className={layout.wide}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'A static picture of the product, not a working calendar. Posts are list items read as ' +
          '"Approved: Holiday hours are here, Instagram"; status shows as icon and colour, and is ' +
          'named for screen readers.',
      },
    },
  },
} satisfies Meta<typeof ProductPreviewCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
