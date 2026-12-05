import { type ComponentPropsWithRef, type ReactNode } from 'react';

import { iconButton, type IconButtonVariants } from './IconButton.css';

export type IconButtonProps = Omit<ComponentPropsWithRef<'button'>, 'aria-label' | 'children'> &
  IconButtonVariants & {
    /** Accessible name. Required: the button shows only an icon or an initial. */
    label: string;
    /** An `<Icon>` or a short text such as an initial. */
    children: ReactNode;
  };

export function IconButton({
  label,
  shape,
  size,
  tone,
  className,
  type,
  ref,
  children,
  ...props
}: IconButtonProps) {
  return (
    <button
      ref={ref}
      type={type ?? 'button'}
      aria-label={label}
      className={[iconButton({ shape, size, tone }), className].filter(Boolean).join(' ')}
      {...props}
    >
      {children}
    </button>
  );
}
