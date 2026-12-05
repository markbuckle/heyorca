import { useId } from 'react';

import { legendOrder } from '../status/status';
import { StatusChip } from '../StatusChip/StatusChip';
import type { StatusName } from '../tokens/tokens';
import * as styles from './StatusLegend.css';

export type StatusLegendProps = {
  /** Posts per status. */
  counts: Record<StatusName, number>;
  /** Caption before the chips, e.g. "This month". Also names the list. */
  label: string;
  className?: string;
};

/** Status key with counts (wireframe "This month" row). */
export function StatusLegend({ counts, label, className }: StatusLegendProps) {
  const id = useId();
  return (
    <div className={[styles.root, className].filter(Boolean).join(' ')}>
      <span id={id} className={styles.caption}>
        {label}
      </span>
      {/* role="list" keeps list semantics, which display: contents can drop in Safari. */}
      {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
      <ul role="list" aria-labelledby={id} className={styles.list}>
        {legendOrder.map((status) => (
          <li key={status} className={styles.item}>
            <StatusChip status={status} count={counts[status]} />
          </li>
        ))}
      </ul>
    </div>
  );
}
