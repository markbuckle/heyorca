import { Slot } from '@radix-ui/react-slot';
import { type ComponentPropsWithRef } from 'react';

import { button, type ButtonVariants } from './Button.css';

export type ButtonProps = ComponentPropsWithRef<'button'> &
  ButtonVariants & {
    /** Render the child element (e.g. a link) with button styles instead of a <button>. */
    asChild?: boolean;
  };

export function Button({
  variant,
  size,
  asChild = false,
  className,
  type,
  ref,
  ...props
}: ButtonProps) {
  const classes = [button({ variant, size }), className].filter(Boolean).join(' ');

  if (asChild) {
    return <Slot ref={ref} className={classes} {...props} />;
  }

  return <button ref={ref} type={type ?? 'button'} className={classes} {...props} />;
}
