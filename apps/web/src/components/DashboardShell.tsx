'use client';

import { Sidebar, TopBar } from '@heyorca/ui';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

import { accountInitial, currentWorkspaceId, trial, workspaces } from '@/fixtures/account';
import { chatHref, dashboardHome, dashboardLinks, dashboardModes } from '@/fixtures/navigation';
import { setTheme } from '@/lib/theme-script';

import * as styles from './DashboardShell.css';

/** Top bar + sidebar around every dashboard page. */
export function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const chatting = pathname.replace(/\/$/, '') === chatHref;
  const modes = dashboardModes.map((mode) => ({
    ...mode,
    current: (mode.href === chatHref) === chatting,
  }));
  return (
    <div className={styles.shell}>
      <TopBar
        onThemeChange={setTheme}
        accountInitial={accountInitial}
        modes={{ items: modes, linkComponent: Link }}
      />
      <div className={styles.body}>
        <Sidebar
          currentPath={pathname}
          home={dashboardHome}
          links={dashboardLinks}
          workspace={{ workspaces: workspaces.data, currentId: currentWorkspaceId }}
          trial={trial}
          linkComponent={Link}
          className={styles.sidebar}
        />
        <main className={styles.main}>{children}</main>
      </div>
    </div>
  );
}
