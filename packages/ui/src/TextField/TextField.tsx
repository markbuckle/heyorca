import { type ComponentPropsWithRef, useId } from 'react';

import { visuallyHidden } from '../recipes/visuallyHidden.css';
import * as styles from './TextField.css';

export type TextFieldProps = Omit<ComponentPropsWithRef<'input'>, 'id'> & {
  /** Visible (or visually hidden) label. Always required for an accessible name. */
  label: string;
  /** Hide the label visually but keep it for screen readers. */
  hideLabel?: boolean;
  /** Optional id; one is generated otherwise. */
  id?: string;
  /** Class for the wrapper, e.g. to set its width. */
  className?: string;
};

export function TextField({
  label,
  hideLabel = false,
  id,
  className,
  type = 'text',
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return (
    <div className={[styles.field, className].filter(Boolean).join(' ')}>
      <label htmlFor={inputId} className={hideLabel ? visuallyHidden : styles.label}>
        {label}
      </label>
      <input id={inputId} type={type} className={styles.input} {...props} />
    </div>
  );
}
