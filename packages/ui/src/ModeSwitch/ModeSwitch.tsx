import { type ElementType } from 'react';

import { Icon, type IconName, OrcaIcon } from '../icons/icons';
import * as styles from './ModeSwitch.css';

export type ModeSwitchItem = {
  href: string;
  label: string;
  /** An icon name, or 'orca' for the theme toggle's orca (pink when current, grey otherwise). */
  icon: IconName | 'orca';
  /** The current mode: shown selected and marked aria-current="page". */
  current?: boolean;
};

export type ModeSwitchProps = {
  items: readonly ModeSwitchItem[];
  /** Accessible name of the navigation landmark. */
  label?: string;
  /** Link component, e.g. Next's `Link`. Defaults to a plain `<a>`. */
  linkComponent?: ElementType;
  className?: string;
};

/**
 * Switch between app modes (Dashboard / Chat). Each mode is a page, so the options are links in a
 * `nav`, styled like SegmentedControl, not a radio group.
 */
export function ModeSwitch({
  items,
  label = 'Mode',
  linkComponent: Link = 'a',
  className,
}: ModeSwitchProps) {
  return (
    <nav aria-label={label} className={[styles.root, className].filter(Boolean).join(' ')}>
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={item.current ? 'page' : undefined}
          className={styles.item}
        >
          {item.icon === 'orca' ? (
            <OrcaIcon className={styles.orca} />
          ) : (
            <Icon name={item.icon} size={20} className={styles.icon} />
          )}
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
