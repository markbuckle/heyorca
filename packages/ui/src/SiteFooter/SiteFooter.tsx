import * as styles from './SiteFooter.css';

export type FooterLink = { label: string; href: string };
export type FooterColumn = { title: string; links: FooterLink[] };

/** Required on every page, word for word. Not a prop, so it can't drift. */
export const DISCLAIMER =
  'Concept redesign by Mark Buckle. Not affiliated with or endorsed by HeyOrca.';

export type SiteFooterProps = {
  tagline: string;
  columns: FooterColumn[];
  /** Privacy, Terms, Accessibility. */
  legalLinks: FooterLink[];
  className?: string;
};

/** Landing footer: brand, link columns, the concept disclaimer and legal links. */
export function SiteFooter({ tagline, columns, legalLinks, className }: SiteFooterProps) {
  return (
    <footer className={[styles.footer, className].filter(Boolean).join(' ')}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <span className={styles.wordmark}>HeyOrca</span>
          <p className={styles.tagline}>{tagline}</p>
        </div>
        <nav aria-label="Footer" className={styles.nav}>
          {columns.map((column) => (
            <div key={column.title} className={styles.column}>
              <h2 className={styles.columnTitle}>{column.title}</h2>
              <ul className={styles.list}>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className={styles.link}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className={styles.bottom}>
        <p className={styles.disclaimer}>{DISCLAIMER}</p>
        <ul aria-label="Legal" className={styles.legal}>
          {legalLinks.map((link, i) => (
            <li key={link.label} className={styles.legalItem}>
              {i > 0 && <span aria-hidden="true">·</span>}
              <a href={link.href} className={styles.legalLink}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
