import { Button } from '../Button/Button';
import { IconButton } from '../IconButton/IconButton';
import { Icon, LogoMark } from '../icons/icons';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import type { ThemeName } from '../tokens/tokens';
import * as styles from './TopBar.css';

export type TopBarProps = {
  /** Applies and persists the theme (the app's `setTheme`). */
  onThemeChange: (theme: ThemeName) => void;
  /** Initial shown on the account button. */
  accountInitial: string;
  onToggleSidebar?: () => void;
  className?: string;
};

/**
 * Dashboard top bar: brand, sidebar toggle, account alerts, Oscar AI, theme toggle,
 * notifications and account. Actions other than the theme toggle are placeholders.
 */
export function TopBar({ onThemeChange, accountInitial, onToggleSidebar, className }: TopBarProps) {
  return (
    <header className={[styles.bar, className].filter(Boolean).join(' ')}>
      <div className={styles.brand}>
        <LogoMark />
        <span className={styles.wordmark}>HeyOrca</span>
        {/* TODO: collapsed sidebar state is not designed yet. */}
        <IconButton label="Collapse sidebar" className={styles.collapse} onClick={onToggleSidebar}>
          <Icon name="sidebar" />
        </IconButton>
      </div>
      <div className={styles.actions}>
        <Button>
          <span aria-hidden="true" className={styles.warningDot} />
          Reconnect accounts
        </Button>
        <Button>
          <Icon name="sparkle" size={16} className={styles.sparkle} />
          Oscar AI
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
