import { Button } from '@heyorca/ui';
import Link from 'next/link';

import * as styles from './page.css';

// Placeholder: the landing page is built from the wireframes in a later step.
export default function LandingPage() {
  return (
    <main className={styles.main}>
      <h1>HeyOrca, reimagined</h1>
      <p className={styles.lead}>
        Landing page placeholder. Concept redesign by Mark Buckle. Not affiliated with or endorsed
        by HeyOrca.
      </p>
      <Button asChild size="lg">
        <Link href="/app/calendar">Open the calendar</Link>
      </Button>
    </main>
  );
}
