'use client';

import * as ToggleGroup from '@radix-ui/react-toggle-group';

import { useRadioValue } from '../internal/useRadioValue';
import * as styles from './SegmentedControl.css';

export type SegmentedOption<T extends string = string> = { value: T; label: string };

export type SegmentedControlProps<T extends string = string> = {
  /** Accessible name for the group, e.g. "Calendar view". */
  label: string;
  options: readonly SegmentedOption<T>[];
  value?: T;
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  className?: string;
};

/**
 * Single choice from a few options (Month / Week / Day / Grid).
 * Keyboard: Tab focuses the selected option; arrow keys move and select (radio pattern).
 */
export function SegmentedControl<T extends string = string>({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  className,
}: SegmentedControlProps<T>) {
  const [current, change] = useRadioValue(value, defaultValue, onValueChange);

  return (
    <ToggleGroup.Root
      type="single"
      aria-label={label}
      value={current ?? ''}
      onValueChange={change}
      className={[styles.root, className].filter(Boolean).join(' ')}
    >
      {options.map((option) => (
        <ToggleGroup.Item
          key={option.value}
          value={option.value}
          className={styles.item}
          onFocus={() => change(option.value)}
        >
          {option.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}
