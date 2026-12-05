import { type ReactNode, useId } from 'react';

import { Badge } from '../Badge/Badge';
import { EmailCapture, type EmailCaptureProps } from '../EmailCapture/EmailCapture';
import { Icon } from '../icons/icons';
import * as styles from './Hero.css';

export type HeroProps = {
  /** The pill link above the heading, e.g. New + "Discover this week's social trends". */
  announcement: { badge: string; label: string; href: string };
  /** The page heading (h1). Wrap a word in <em> to give it the pink gradient. */
  title: ReactNode;
  lede: string;
  /** Small print under the form. */
  note: string;
  /** Passed to the email form. */
  emailCapture?: EmailCaptureProps;
  /** Usually a ProductPreviewCard. */
  preview?: ReactNode;
  /** Usually a FeedbackCard; floats over the preview's bottom-right corner. */
  feedback?: ReactNode;
  id?: string;
  className?: string;
};

/** Landing hero: announcement, heading, lede, email sign-up, note and product showcase. */
export function Hero({
  announcement,
  title,
  lede,
  note,
  emailCapture,
  preview,
  feedback,
  id,
  className,
}: HeroProps) {
  const titleId = useId();
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={[styles.hero, className].filter(Boolean).join(' ')}
    >
      <a href={announcement.href} className={styles.announcement}>
        <Badge variant="new">{announcement.badge}</Badge> {announcement.label}
        <Icon name="chevronRight" size={14} />
      </a>
      <h1 id={titleId} className={styles.title}>
        {title}
      </h1>
      <p className={styles.lede}>{lede}</p>
      <EmailCapture {...emailCapture} className={styles.capture} />
      <p className={styles.note}>{note}</p>
      {(preview || feedback) && (
        <div className={styles.showcase}>
          {preview}
          {feedback && <div className={styles.feedback}>{feedback}</div>}
        </div>
      )}
    </section>
  );
}
