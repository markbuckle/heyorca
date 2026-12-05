import { type ElementType } from 'react';

import { Badge } from '../Badge/Badge';
import { Icon, type IconName } from '../icons/icons';
import * as styles from './NavItem.css';

export type NavItemProps = {
  href: string;
  label: string;
  icon: IconName;
  /** The current page: highlighted and marked aria-current="page". */
  current?: boolean;
  /** Pro-only feature: shows a PRO badge. */
  pro?: boolean;
  /** Link component, e.g. Next's `Link`. Defaults to a plain `<a>`. */
  linkComponent?: ElementType;
  className?: string;
};

/** A sidebar navigation link (wireframe `.nav`). */
export function NavItem({
  href,
  label,
  icon,
  current = false,
  pro = false,
  linkComponent: Link = 'a',
  className,
}: NavItemProps) {
  return (
    <Link
      href={href}
      aria-current={current ? 'page' : undefined}
      className={[styles.item, className].filter(Boolean).join(' ')}
    >
      <Icon name={icon} />
      {label}
      {pro && ' '}
      {pro && (
        <Badge variant="pro" className={styles.badge}>
          PRO
        </Badge>
      )}
    </Link>
  );
}
