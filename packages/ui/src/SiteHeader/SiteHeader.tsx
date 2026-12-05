import { Button } from '../Button/Button';
import * as wordmarkStyles from '../recipes/wordmark.css';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import type { ThemeName } from '../tokens/tokens';
import * as styles from './SiteHeader.css';

export type SiteLink = { label: string; href: string };

export type SiteHeaderProps = {
  /** Primary navigation, shown in the glow pill. */
  links: SiteLink[];
  /** Applies and persists the theme (the app's `setTheme`). */
  onThemeChange: (theme: ThemeName) => void;
  homeHref?: string;
  loginHref?: string;
  trialHref?: string;
  className?: string;
};

/** Landing header: brand, primary links, theme toggle, Log in and Start free trial. */
export function SiteHeader({
  links,
  onThemeChange,
  homeHref = '/',
  loginHref = '#login',
  trialHref = '#trial',
  className,
}: SiteHeaderProps) {
  return (
    <header className={[styles.header, className].filter(Boolean).join(' ')}>
      <a href={homeHref} className={styles.brand}>
        <span className={wordmarkStyles.wordmark}>
          Hey<span className={wordmarkStyles.wordmarkAccent}>Orca</span>
        </span>
      </a>
      <nav aria-label="Primary" className={styles.nav}>
        <ul className={styles.navList}>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={styles.navLink}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.actions}>
        <ThemeToggle onThemeChange={onThemeChange} track="surface" />
        <Button asChild size="lg">
          <a href={loginHref}>Log in</a>
        </Button>
        <Button asChild variant="primary" size="lg">
          <a href={trialHref}>Start free trial</a>
        </Button>
      </div>
    </header>
  );
}
