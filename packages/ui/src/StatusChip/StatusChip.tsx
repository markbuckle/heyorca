import { type ComponentPropsWithRef } from 'react';

import { Icon } from '../icons/icons';
import { visuallyHidden } from '../recipes/visuallyHidden.css';
import { statusMeta } from '../status/status';
import { statusTone } from '../status/status.css';
import type { StatusName } from '../tokens/tokens';
import * as styles from './StatusChip.css';

export type StatusChipProps = Omit<ComponentPropsWithRef<'span'>, 'children'> & {
  status: StatusName;
  /** Optional count, shown as "Label · 3" and read as "Label, 3 posts". */
  count?: number;
};

/** A status pill: icon + label (+ count). Status is never colour-only. */
export function StatusChip({ status, count, className, ...props }: StatusChipProps) {
  const meta = statusMeta[status];
  return (
    <span
      className={[styles.chip, statusTone[status], className].filter(Boolean).join(' ')}
      {...props}
    >
      <Icon name={meta.icon} size={13} />
      {meta.label}
      {count !== undefined && (
        <>
          <span aria-hidden="true"> · {count}</span>
          <span className={visuallyHidden}>
            , {count} {count === 1 ? 'post' : 'posts'}
          </span>
        </>
      )}
    </span>
  );
}
