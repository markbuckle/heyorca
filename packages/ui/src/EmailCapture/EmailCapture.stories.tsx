import type { Meta, StoryObj } from '@storybook/react-vite';

import { EmailCapture } from './EmailCapture';

const meta = {
  title: 'Landing/EmailCapture',
  component: EmailCapture,
} satisfies Meta<typeof EmailCapture>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
