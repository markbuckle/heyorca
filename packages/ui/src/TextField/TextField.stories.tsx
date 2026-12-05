import type { Meta, StoryObj } from '@storybook/react-vite';

import * as layout from '../storybook/layout.css';
import { TextField } from './TextField';

const meta = {
  title: 'Primitives/TextField',
  component: TextField,
  args: {
    label: 'Work email',
    type: 'email',
    placeholder: 'you@agency.com',
    className: layout.fieldWidth,
  },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const VisibleLabel: Story = {};

/** As in the hero: the label is visually hidden but still names the field. */
export const HiddenLabel: Story = { args: { hideLabel: true } };

export const Disabled: Story = { args: { disabled: true } };
