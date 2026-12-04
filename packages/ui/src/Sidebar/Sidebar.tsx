import { type ElementType } from 'react';

import type { IconName } from '../icons/icons';
import { NavItem } from '../NavItem/NavItem';
import { TrialCard, type TrialCardProps } from '../TrialCard/TrialCard';
import {
  WorkspaceSwitcher,
  type WorkspaceSwitcherProps,
} from '../WorkspaceSwitcher/WorkspaceSwitcher';
import * as styles from './Sidebar.css';

export type SidebarLink = { href: string; label: string; icon: IconName; pro?: boolean };

export type SidebarProps = {
  /** Pathname of the current page; the matching link gets aria-current="page". */
  currentPath: string;
  /** Link shown above the workspace switcher (Home). */
  home: SidebarLink;
  /** Main navigation links. */
  links: readonly SidebarLink[];
  workspace: WorkspaceSwitcherProps;
  trial: TrialCardProps;
  /** Link component, e.g. Next's `Link`. */
  linkComponent?: ElementType;
  id?: string;
  className?: string;
};

const isCurrent = (href: string, path: string) =>
  path === href || path.replace(/\/$/, '') === href.replace(/\/$/, '');

/** Dashboard sidebar: Home, workspace switcher, main navigation and the trial card. */
export function Sidebar({
  currentPath,
  home,
  links,
  workspace,
  trial,
  linkComponent,
  id,
  className,
}: SidebarProps) {
  return (
    <aside
      id={id}
      aria-label="Sidebar"
      className={[styles.sidebar, className].filter(Boolean).join(' ')}
    >
      <NavItem
        {...home}
        current={isCurrent(home.href, currentPath)}
        linkComponent={linkComponent}
      />
      <WorkspaceSwitcher {...workspace} />
      <nav aria-label="Main">
        <ul className={styles.navList}>
          {links.map((link) => (
            <li key={link.href}>
              <NavItem
                {...link}
                current={isCurrent(link.href, currentPath)}
                linkComponent={linkComponent}
              />
            </li>
          ))}
        </ul>
      </nav>
      <TrialCard {...trial} className={styles.trial} />
    </aside>
  );
}
