import type { Meta, StoryObj } from '@storybook/react-vite';

import { Icon } from '../icons/icons';
import * as layout from '../storybook/layout.css';
import { Button } from './Button';

const meta = {
  title: 'Primitives/Button',
  component: Button,
  args: { children: 'Book a tour' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary'] },
    size: { control: 'inline-radio', options: ['md', 'lg'] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Pink gradient (light) or solid pink (dark), always with ink text. */
export const Primary: Story = { args: { variant: 'primary', children: 'Upgrade' } };

/** Glow surface: transparent 1px border over an ink-to-pink gradient. */
export const Secondary: Story = { args: { variant: 'secondary' } };

/** Landing size (44px). Dashboard buttons use md (36px). */
export const Large: Story = {
  args: { variant: 'primary', size: 'lg', children: 'Start free trial' },
};

export const WithIcon: Story = {
  args: {
    children: (
      <>
        <Icon name="filter" size={16} />
        Filter
      </>
    ),
  },
};

export const AsLink: Story = {
  args: { asChild: true, size: 'lg', children: <a href="#login">Log in</a> },
};

export const Disabled: Story = { args: { disabled: true } };

export const AllVariants: Story = {
  render: () => (
    <div className={layout.row}>
      <Button variant="primary">Upgrade</Button>
      <Button>Book a tour</Button>
      <Button variant="primary" size="lg">
        Start free trial
      </Button>
      <Button size="lg">Book a tour</Button>
    </div>
  ),
};
