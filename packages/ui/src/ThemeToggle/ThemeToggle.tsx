'use client';

import * as ToggleGroup from '@radix-ui/react-toggle-group';
import { useSyncExternalStore } from 'react';

import { OrcaDarkIcon, OrcaLightIcon } from '../icons/icons';
import { useRadioValue } from '../internal/useRadioValue';
import type { ThemeName } from '../tokens/tokens';
import * as styles from './ThemeToggle.css';

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}

function readTheme(): ThemeName | undefined {
  const theme = document.documentElement.dataset.theme;
  return theme === 'light' || theme === 'dark' ? theme : undefined;
}

/** The theme on <html data-theme>, kept in sync. Undefined during server rendering. */
export function useDocumentTheme(): ThemeName | undefined {
  return useSyncExternalStore(subscribe, readTheme, () => undefined);
}

export type ThemeToggleProps = {
  /**
   * Apply and persist the chosen theme. The web app passes its `setTheme()`, which updates
   * <html data-theme>; the toggle then reflects the change.
   */
  onThemeChange: (theme: ThemeName) => void;
  /** `sunken` on the dashboard top bar, `surface` in the landing header. */
  track?: 'sunken' | 'surface';
  className?: string;
};

/**
 * Two orcas: pink-and-white = light, black-and-white = dark.
 * A radio group named "Theme"; arrow keys move between the two and switch the theme.
 */
export function ThemeToggle({ onThemeChange, track, className }: ThemeToggleProps) {
  const theme = useDocumentTheme();
  const [current, change] = useRadioValue<ThemeName>(theme, undefined, onThemeChange);

  return (
    <ToggleGroup.Root
      type="single"
      aria-label="Theme"
      value={current ?? ''}
      onValueChange={change}
      className={[styles.root({ track }), className].filter(Boolean).join(' ')}
    >
      <ToggleGroup.Item
        value="light"
        aria-label="Light theme"
        className={styles.item}
        onFocus={() => change('light')}
      >
        <OrcaLightIcon />
      </ToggleGroup.Item>
      <ToggleGroup.Item
        value="dark"
        aria-label="Dark theme"
        className={styles.item}
        onFocus={() => change('dark')}
      >
        <OrcaDarkIcon />
      </ToggleGroup.Item>
    </ToggleGroup.Root>
  );
}
