import { type ComponentPropsWithRef } from 'react';

import { formatTime } from '../CalendarMonthGrid/dates';
import { Icon } from '../icons/icons';
import { visuallyHidden } from '../recipes/visuallyHidden.css';
import { statusMeta } from '../status/status';
import { statusTone } from '../status/status.css';
import type { StatusName } from '../tokens/tokens';
import * as styles from './EventChip.css';

export type EventChipProps = Omit<ComponentPropsWithRef<'button'>, 'children' | 'title'> & {
  status: StatusName;
  /** Short network code shown on the tag, e.g. "IG". */
  networkCode: string;
  /** Full network name for the accessible name, e.g. "Instagram". */
  networkName: string;
  /** Wall-clock time, `YYYY-MM-DDTHH:mm`. */
  scheduledAt: string;
  title: string;
};

/**
 * A post in the calendar: status icon + network tag + time + title.
 * Accessible name: "Scheduled: Holiday hours are here on Instagram at 12:00 PM".
 */
// TODO(milestone 4): open the Create Post window for this post.
export function EventChip({
  status,
  networkCode,
  networkName,
  scheduledAt,
  title,
  className,
  type,
  ...props
}: EventChipProps) {
  const meta = statusMeta[status];
  const time = formatTime(scheduledAt);
  return (
    // The name comes from content, not aria-label, so the visible title is always part of it
    // (WCAG 2.5.3). The compact network code and time are swapped for spoken versions.
    <button
      type={type ?? 'button'}
      className={[styles.chip, statusTone[status], className].filter(Boolean).join(' ')}
      {...props}
    >
      {/* The {' '} text nodes keep words apart in the name; flex layout ignores them. */}
      <Icon name={meta.icon} size={13} />
      <span className={visuallyHidden}>{meta.label}:</span>{' '}
      <span aria-hidden="true" className={styles.network}>
        {networkCode}
      </span>{' '}
      <span className={styles.title}>
        <span aria-hidden="true">{time.short} </span>
        {title}
      </span>{' '}
      <span className={visuallyHidden}>
        on {networkName} at {time.long}
      </span>
    </button>
  );
}
