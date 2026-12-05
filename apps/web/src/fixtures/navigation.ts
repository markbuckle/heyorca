import type { FooterColumn, FooterLink, ModeSwitchItem, SidebarLink, SiteLink } from '@heyorca/ui';

/** Dashboard sections. Calendar has its own page; the rest render "Coming soon". */
export const dashboardHome: SidebarLink = { href: '/app/home', label: 'Home', icon: 'home' };

export const dashboardLinks: SidebarLink[] = [
  { href: '/app/calendar', label: 'Calendar', icon: 'calendar' },
  { href: '/app/inspo', label: 'Inspo', icon: 'inspo' },
  { href: '/app/notes', label: 'Notes', icon: 'notes' },
  { href: '/app/library', label: 'Library', icon: 'library' },
  { href: '/app/reports', label: 'Reports', icon: 'reports', pro: true },
  { href: '/app/listening', label: 'Listening', icon: 'listening', pro: true },
  { href: '/app/inbox', label: 'Inbox', icon: 'inbox', pro: true },
  { href: '/app/settings', label: 'Settings', icon: 'settings' },
];

/** Top bar modes. Dashboard is every section above; Chat is Oscar AI (placeholder until built). */
export const chatHref = '/app/chat';

const chatMode: ModeSwitchItem = { href: chatHref, label: 'Chat', icon: 'orca' };

export const dashboardModes: ModeSwitchItem[] = [
  { href: '/app/calendar', label: 'Dashboard', icon: 'dashboard' },
  chatMode,
];

/** Sections without a page yet, keyed by their URL segment. */
export const comingSoonSections = [dashboardHome, ...dashboardLinks, chatMode]
  .filter((link) => link.href !== '/app/calendar')
  .map((link) => ({ slug: link.href.split('/').pop() ?? '', label: link.label }));

/** Landing header links (in-page anchors until those pages exist). */
export const siteLinks: SiteLink[] = [
  { label: 'Features', href: '#features' },
  { label: 'For agencies', href: '#agencies' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Resources', href: '#resources' },
];

const placeholder = (...labels: string[]): FooterLink[] =>
  labels.map((label) => ({ label, href: '#footer' }));

export const footerColumns: FooterColumn[] = [
  {
    title: 'Product',
    links: placeholder('Scheduling', 'Approvals', 'Inbox', 'Reports', 'Listening'),
  },
  { title: 'Resources', links: placeholder('Blog', 'Help centre', 'Webinars', 'Social trends') },
  { title: 'Company', links: placeholder('About', 'Careers', 'Customer care', 'Contact') },
];

export const legalLinks: FooterLink[] = placeholder('Privacy', 'Terms', 'Accessibility');
