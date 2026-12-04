import { useState } from 'react';

/**
 * Value handling for single-select Radix ToggleGroups (role="radiogroup"):
 * controlled or uncontrolled, and never empty (Radix allows deselecting the pressed item).
 */
export function useRadioValue<T extends string>(
  value: T | undefined,
  defaultValue: T | undefined,
  onValueChange: ((next: T) => void) | undefined,
) {
  const [inner, setInner] = useState<T | undefined>(defaultValue);
  const current = value ?? inner;

  const change = (next: string) => {
    if (!next || next === current) return;
    if (value === undefined) setInner(next as T);
    onValueChange?.(next as T);
  };

  return [current, change] as const;
}
