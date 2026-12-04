import Link from 'next/link';
import type { ReactNode } from 'react';

import * as styles from './layout.css';

// Placeholder shell: the sidebar and top bar are built from the wireframes in a later step.
export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <nav aria-label="Main" className={styles.sidebar}>
        <Link href="/">HeyOrca</Link>
        <ul className={styles.navList}>
          <li>
            <Link href="/app/calendar" aria-current="page">
              Calendar
            </Link>
          </li>
        </ul>
      </nav>
      <header className={styles.topBar}>Top bar placeholder</header>
      <main className={styles.content}>{children}</main>
    </div>
  );
}
