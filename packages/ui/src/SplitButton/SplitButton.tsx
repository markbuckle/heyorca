'use client';

import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { type ReactNode } from 'react';

import { Button } from '../Button/Button';
import { Icon } from '../icons/icons';
import { menuContent, menuItem } from '../recipes/menu.css';
import * as styles from './SplitButton.css';

export type SplitButtonItem = { label: string; onSelect?: () => void };

export type SplitButtonProps = {
  /** Main action label, e.g. "Create post". */
  label: string;
  /** Optional leading icon for the main action. */
  icon?: ReactNode;
  onClick?: () => void;
  /** Accessible name of the menu button, e.g. "More create options". */
  menuLabel: string;
  items: readonly SplitButtonItem[];
  className?: string;
};

/** Primary action with a menu of related actions (wireframe "Create post" + chevron). */
export function SplitButton({
  label,
  icon,
  onClick,
  menuLabel,
  items,
  className,
}: SplitButtonProps) {
  return (
    <div className={[styles.root, className].filter(Boolean).join(' ')}>
      <Button variant="primary" className={styles.main} onClick={onClick}>
        {icon}
        {label}
      </Button>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <Button variant="primary" className={styles.trigger} aria-label={menuLabel}>
            <Icon name="chevronDown" size={16} strokeWidth={2} />
          </Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content align="end" sideOffset={6} className={menuContent}>
            {items.map((item) => (
              <DropdownMenu.Item key={item.label} className={menuItem} onSelect={item.onSelect}>
                {item.label}
              </DropdownMenu.Item>
            ))}
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </div>
  );
}
