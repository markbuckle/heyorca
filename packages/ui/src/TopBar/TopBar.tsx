import { Button } from '../Button/Button';
import { IconButton } from '../IconButton/IconButton';
import { Icon } from '../icons/icons';
import { ModeSwitch, type ModeSwitchProps } from '../ModeSwitch/ModeSwitch';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import type { ThemeName } from '../tokens/tokens';
import * as styles from './TopBar.css';

export type TopBarProps = {
  /** Applies and persists the theme (the app's `setTheme`). */
  onThemeChange: (theme: ThemeName) => void;
  /** Initial shown on the account button. */
  accountInitial: string;
  /** Dashboard / Chat switch, shown after the wordmark. */
  modes?: ModeSwitchProps;
  className?: string;
};

/**
 * Dashboard top bar: wordmark, Dashboard / Chat switch, account alerts, theme toggle, notifications
 * and account. Actions other than the theme toggle are placeholders.
 */
export function TopBar({ onThemeChange, accountInitial, modes, className }: TopBarProps) {
  return (
    <header className={[styles.bar, className].filter(Boolean).join(' ')}>
      <div className={styles.brand}>
        <span className={styles.wordmark}>
          Hey<span className={styles.wordmarkAccent}>Orca</span>
        </span>
      </div>
      {modes && <ModeSwitch {...modes} />}
      <div className={styles.actions}>
        <Button>
          <span aria-hidden="true" className={styles.warningDot} />
          Reconnect accounts
        </Button>
        <ThemeToggle onThemeChange={onThemeChange} track="sunken" />
        <IconButton label="Notifications">
          <Icon name="bell" />
        </IconButton>
        <IconButton label="Account" shape="round" tone="brand">
          {accountInitial}
        </IconButton>
      </div>
    </header>
  );
}
