import { Slot } from '@radix-ui/react-slot';
import { type ComponentPropsWithRef, type ElementType } from 'react';

import { surface, type SurfaceVariants } from './Surface.css';

type SurfaceElement = 'div' | 'section' | 'article' | 'aside' | 'nav' | 'header' | 'footer';

export type SurfaceProps = ComponentPropsWithRef<'div'> &
  SurfaceVariants & {
    /** Element to render. Defaults to div. */
    as?: SurfaceElement;
    /** Apply the surface styles to the single child element instead (e.g. a link). */
    asChild?: boolean;
  };

/** A glow container: card, sunken track, tinted card, or a plain bordered box. */
export function Surface({
  as = 'div',
  asChild = false,
  glow,
  radius,
  className,
  ...props
}: SurfaceProps) {
  const Component: ElementType = asChild ? Slot : as;
  return (
    <Component
      className={[surface({ glow, radius }), className].filter(Boolean).join(' ')}
      {...props}
    />
  );
}
