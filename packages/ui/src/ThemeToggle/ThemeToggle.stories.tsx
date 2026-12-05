import type { Meta, StoryObj } from '@storybook/react-vite';

import type { ThemeName } from '../tokens/tokens';
import { ThemeToggle } from './ThemeToggle';

// In the app this is setTheme() from apps/web, which also persists the choice.
// Here it only switches <html data-theme>; the toolbar's Theme control resets it.
const applyTheme = (theme: ThemeName) => {
  document.documentElement.dataset.theme = theme;
};

const meta = {
  title: 'Primitives/ThemeToggle',
  component: ThemeToggle,
  args: { onThemeChange: applyTheme },
  argTypes: { track: { control: 'inline-radio', options: ['sunken', 'surface'] } },
  parameters: {
    docs: {
      description: {
        component:
          'Two orcas: pink-and-white = light, black-and-white = dark. A radio group named "Theme" ' +
          'that reflects <html data-theme>. Arrow keys move between the orcas and switch the theme.',
      },
    },
  },
} satisfies Meta<typeof ThemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Dashboard top bar. */
export const Dashboard: Story = { args: { track: 'sunken' } };

/** Landing header. */
export const Landing: Story = { args: { track: 'surface' } };
