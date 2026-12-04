'use client';

import * as DropdownMenu from '@radix-ui/react-dropdown-menu';

import { Button } from '../Button/Button';
import { Icon } from '../icons/icons';
import { menuContent, menuItem, menuSeparator } from '../recipes/menu.css';
import { visuallyHidden } from '../recipes/visuallyHidden.css';
import * as styles from './WorkspaceSwitcher.css';

export type Workspace = { id: string; name: string; plan: string };

export type WorkspaceSwitcherProps = {
  workspaces: readonly Workspace[];
  currentId: string;
  onSelect?: (id: string) => void;
  onCreate?: () => void;
  className?: string;
};

/** Sidebar workspace button and menu (Radix DropdownMenu). */
export function WorkspaceSwitcher({
  workspaces,
  currentId,
  onSelect,
  onCreate,
  className,
}: WorkspaceSwitcherProps) {
  const current = workspaces.find((w) => w.id === currentId) ?? workspaces[0];
  if (!current) return null;

  return (
    <div className={className}>
      {/* Visible caption; the button repeats it in its accessible name. */}
      <div aria-hidden="true" className={styles.caption}>
        Workspace
      </div>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <Button className={styles.trigger}>
            <span className={visuallyHidden}>Workspace:</span>{' '}
            <span aria-hidden="true" className={styles.avatar}>
              {current.name.charAt(0)}
            </span>
            <span className={styles.text}>
              <span className={styles.name}>{current.name}</span>{' '}
              <span className={styles.plan}>{current.plan}</span>
            </span>
            <Icon name="chevronDown" size={16} className={styles.chevron} />
          </Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content align="start" sideOffset={6} className={menuContent}>
            <DropdownMenu.RadioGroup value={current.id} onValueChange={onSelect}>
              {workspaces.map((w) => (
                <DropdownMenu.RadioItem key={w.id} value={w.id} className={menuItem}>
                  {w.name}
                  <DropdownMenu.ItemIndicator className={styles.check}>
                    <Icon name="approved" size={14} />
                  </DropdownMenu.ItemIndicator>
                </DropdownMenu.RadioItem>
              ))}
            </DropdownMenu.RadioGroup>
            <DropdownMenu.Separator className={menuSeparator} />
            <DropdownMenu.Item className={menuItem} onSelect={onCreate}>
              Create workspace
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </div>
  );
}
