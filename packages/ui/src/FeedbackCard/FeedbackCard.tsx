import { Icon } from '../icons/icons';
import { statusMeta } from '../status/status';
import { statusDot, statusTone } from '../status/status.css';
import type { StatusName } from '../tokens/tokens';
import * as styles from './FeedbackCard.css';

export type FeedbackCardProps = {
  /** e.g. "Client feedback" */
  source: string;
  /** e.g. "just now" */
  time: string;
  /** The client's comment, without quote marks. */
  quote: string;
  postTitle: string;
  networkName: string;
  /** Status the comment led to; sets the dot and chip colour and icon. */
  status?: StatusName;
  /** Chip text, e.g. "Approved without logging in". */
  outcome: string;
  className?: string;
};

/** The client-feedback card that floats on the hero preview. */
export function FeedbackCard({
  source,
  time,
  quote,
  postTitle,
  networkName,
  status = 'approved',
  outcome,
  className,
}: FeedbackCardProps) {
  return (
    <figure className={[styles.card, className].filter(Boolean).join(' ')}>
      <figcaption className={styles.meta}>
        <span aria-hidden="true" className={[styles.dot, statusDot[status]].join(' ')} />
        {source} · {time}
      </figcaption>
      <blockquote className={styles.quote}>
        <p className={styles.quoteText}>“{quote}”</p>
      </blockquote>
      <span className={styles.context}>
        {postTitle} · {networkName}
      </span>
      <span className={[styles.outcome, statusTone[status]].join(' ')}>
        <Icon name={statusMeta[status].icon} size={13} />
        {outcome}
      </span>
    </figure>
  );
}
