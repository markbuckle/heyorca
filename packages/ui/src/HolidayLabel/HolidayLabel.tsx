import { type ComponentPropsWithRef } from 'react';

import { Icon } from '../icons/icons';
import * as styles from './HolidayLabel.css';

export type HolidayLabelProps = Omit<ComponentPropsWithRef<'div'>, 'children'> & {
  name: string;
};

/** A holiday name with a flag, shown in a calendar day. */
export function HolidayLabel({ name, className, ...props }: HolidayLabelProps) {
  return (
    <div className={[styles.holiday, className].filter(Boolean).join(' ')} {...props}>
      <Icon name="holiday" size={12} />
      <span className={styles.name}>{name}</span>
    </div>
  );
}
