import type { Meta, StoryObj } from '@storybook/react-vite';

import { SegmentedControl } from './SegmentedControl';

const views = [
  { value: 'month', label: 'Month' },
  { value: 'week', label: 'Week' },
  { value: 'day', label: 'Day' },
  { value: 'grid', label: 'Grid' },
] as const;

const meta = {
  title: 'Primitives/SegmentedControl',
  component: SegmentedControl,
  args: { label: 'Calendar view', options: views, defaultValue: 'month' },
  parameters: {
    docs: {
      description: {
        component:
          'A radio group (Radix ToggleGroup, single). Tab focuses the selected option; ' +
          'Left/Right arrow keys move between options and select them. One option is always selected.',
      },
    },
  },
} satisfies Meta<typeof SegmentedControl>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CalendarView: Story = {};

export const WeekSelected: Story = { args: { defaultValue: 'week' } };
