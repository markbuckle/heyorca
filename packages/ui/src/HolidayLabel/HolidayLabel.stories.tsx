import type { Meta, StoryObj } from '@storybook/react-vite';

import * as layout from '../storybook/layout.css';
import { HolidayLabel } from './HolidayLabel';

const meta = {
  title: 'Dashboard/HolidayLabel',
  component: HolidayLabel,
  args: { name: 'Christmas Eve' },
  decorators: [
    (Story) => (
      <div className={layout.narrow}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HolidayLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Long names truncate with an ellipsis. */
export const LongName: Story = { args: { name: 'Statute of Westminster Day' } };
