import type { Meta, StoryObj } from '@storybook/react-vite';

import * as layout from '../storybook/layout.css';
import { Surface } from './Surface';

const meta = {
  title: 'Primitives/Surface',
  component: Surface,
  args: { children: 'Glow surface', className: layout.pad },
  argTypes: {
    glow: { control: 'inline-radio', options: ['surface', 'card', 'sunken', 'accent', 'none'] },
    radius: { control: 'select', options: ['md', 'lg', 'xl', '2xl', '3xl', '4xl', 'pill'] },
  },
} satisfies Meta<typeof Surface>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Buttons, nav pill, hero preview and feedback cards. Light adds a faint pink tint. */
export const GlowSurface: Story = { args: { glow: 'surface' } };

/** The calendar card: ink-only border, no pink. */
export const Card: Story = { args: { glow: 'card', children: 'Calendar card' } };

/** Tracks for segmented controls and the dashboard theme toggle. */
export const Sunken: Story = { args: { glow: 'sunken', radius: 'lg', children: 'Sunken track' } };

/** Sidebar trial card. */
export const Accent: Story = { args: { glow: 'accent', radius: '2xl', children: 'Trial card' } };

export const AllGlows: Story = {
  render: () => (
    <div className={layout.row}>
      <Surface glow="surface" className={layout.pad}>
        surface
      </Surface>
      <Surface glow="card" className={layout.pad}>
        card
      </Surface>
      <Surface glow="sunken" radius="lg" className={layout.pad}>
        sunken
      </Surface>
      <Surface glow="accent" radius="2xl" className={layout.pad}>
        accent
      </Surface>
      <Surface glow="none" className={layout.pad}>
        none
      </Surface>
    </div>
  ),
};
