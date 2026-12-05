import { Button } from '../Button/Button';
import { Surface } from '../Surface/Surface';
import * as styles from './TrialCard.css';

export type TrialCardProps = {
  daysLeft: number;
  body: string;
  onUpgrade?: () => void;
  onBookTour?: () => void;
  className?: string;
};

/** Sidebar trial reminder with Upgrade and Book a tour (pink-tinted glow card). */
export function TrialCard({ daysLeft, body, onUpgrade, onBookTour, className }: TrialCardProps) {
  return (
    <Surface glow="accent" radius="2xl" className={[styles.card, className].join(' ')}>
      <p className={styles.title}>
        Your trial ends in {daysLeft} {daysLeft === 1 ? 'day' : 'days'}
      </p>
      <p className={styles.body}>{body}</p>
      <Button variant="primary" onClick={onUpgrade}>
        Upgrade
      </Button>
      <Button onClick={onBookTour}>Book a tour</Button>
    </Surface>
  );
}
