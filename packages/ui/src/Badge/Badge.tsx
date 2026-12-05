import { type ComponentPropsWithRef } from 'react';

import { badge, type BadgeVariants } from './Badge.css';

export type BadgeProps = ComponentPropsWithRef<'span'> & BadgeVariants;

/** A short label such as "PRO" or "New". Text only, so it reads naturally inside its parent. */
export function Badge({ variant, className, ...props }: BadgeProps) {
  return <span className={[badge({ variant }), className].filter(Boolean).join(' ')} {...props} />;
}
