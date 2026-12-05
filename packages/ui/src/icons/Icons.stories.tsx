import type { Meta, StoryObj } from '@storybook/react-vite';

import * as layout from '../storybook/layout.css';
import { Icon, iconNames, LogoMark, OrcaDarkIcon, OrcaLightIcon } from './icons';

const meta = {
  title: 'Foundations/Icons',
  component: Icon,
  args: { name: 'calendar', size: 24 },
  argTypes: { name: { control: 'select', options: iconNames } },
  parameters: {
    docs: {
      description: {
        component:
          'Placeholder stroke icons from the wireframes, kept in one module (src/icons/icons.tsx) ' +
          'so the custom Figma set can replace them. Decorative by default (aria-hidden), drawn ' +
          'with currentColor.',
      },
    },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {};

export const AllIcons: Story = {
  render: () => (
    <ul className={layout.iconGrid} aria-label="Icons">
      {iconNames.map((name) => (
        <li key={name} className={layout.iconCell}>
          <Icon name={name} size={24} />
          {name}
        </li>
      ))}
    </ul>
  ),
};

/** Placeholder brand mark (our own drawing) and the theme-toggle orcas. */
export const Brand: Story = {
  render: () => (
    <div className={layout.row}>
      <LogoMark title="Placeholder logo" />
      <OrcaLightIcon title="Light theme orca" />
      <OrcaDarkIcon title="Dark theme orca" />
    </div>
  ),
};
