import { useId } from 'react';

import { formatDayLong, formatDayShort } from '../CalendarMonthGrid/dates';
import { Icon } from '../icons/icons';
import { visuallyHidden } from '../recipes/visuallyHidden.css';
import { statusMeta } from '../status/status';
import { statusTone } from '../status/status.css';
import type { StatusName } from '../tokens/tokens';
import * as styles from './ProductPreviewCard.css';

export type PreviewPost = {
  id: string;
  status: StatusName;
  networkCode: string;
  networkName: string;
  title: string;
};

export type PreviewDay = {
  /** `YYYY-MM-DD` */
  date: string;
  posts: PreviewPost[];
};

export type ProductPreviewCardProps = {
  /** e.g. "Week of December 7" */
  title: string;
  /** e.g. "MarkMade workspace" */
  workspace: string;
  days: PreviewDay[];
  className?: string;
};

/**
 * A static picture of the product for the landing hero: one week of posts.
 * Each post reads like "Approved: Holiday hours are here, Instagram".
 */
export function ProductPreviewCard({ title, workspace, days, className }: ProductPreviewCardProps) {
  const titleId = useId();
  return (
    <figure
      aria-labelledby={titleId}
      className={[styles.card, className].filter(Boolean).join(' ')}
    >
      <div className={styles.header}>
        <p id={titleId} className={styles.title}>
          {title}
        </p>
        <span className={styles.workspace}>{workspace}</span>
      </div>
      <ul className={styles.week}>
        {days.map((day) => (
          <li key={day.date} className={styles.day}>
            <p className={styles.dayLabel}>
              <span aria-hidden="true">{formatDayShort(day.date)}</span>
              <span className={visuallyHidden}>{formatDayLong(day.date)}</span>
            </p>
            <ul className={styles.posts}>
              {day.posts.map((post) => {
                const meta = statusMeta[post.status];
                return (
                  <li key={post.id} className={[styles.post, statusTone[post.status]].join(' ')}>
                    <Icon name={meta.icon} size={13} className={styles.statusIcon} />
                    <span className={visuallyHidden}>{meta.label}:</span>{' '}
                    <span aria-hidden="true" className={styles.network}>
                      {post.networkCode}
                    </span>{' '}
                    <span className={styles.postTitle}>{post.title}</span>
                    <span className={visuallyHidden}>, {post.networkName}</span>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
    </figure>
  );
}
