// Story-only sample data, copied from the wireframe's renderVals() (design-reference/Main.dc.html).
// The app's real mock data lives in apps/web/src/fixtures.
import type { CalendarEvent, CalendarHoliday } from '../CalendarMonthGrid/CalendarMonthGrid';
import type { PreviewDay } from '../ProductPreviewCard/ProductPreviewCard';
import type { SidebarLink } from '../Sidebar/Sidebar';
import type { FooterColumn, FooterLink } from '../SiteFooter/SiteFooter';
import type { SiteLink } from '../SiteHeader/SiteHeader';

const NETWORKS: Record<string, string> = {
  IG: 'Instagram',
  IN: 'LinkedIn',
  FB: 'Facebook',
  PI: 'Pinterest',
  GB: 'Google Business Profile',
  YT: 'YouTube',
  TT: 'TikTok',
};

const post = (
  id: string,
  scheduledAt: string,
  networkCode: string,
  title: string,
  status: CalendarEvent['status'],
): CalendarEvent => ({
  id,
  scheduledAt,
  networkCode,
  networkName: NETWORKS[networkCode] ?? networkCode,
  title,
  status,
});

export const sampleEvents: CalendarEvent[] = [
  post('p1', '2026-12-03T12:00', 'IG', 'Holiday hours are here', 'scheduled'),
  post('p2', '2026-12-04T09:30', 'IN', '2026 year in review', 'awaiting'),
  post('p3', '2026-12-08T11:00', 'FB', 'Gift guide: 10 local makers', 'revision'),
  post('p4', '2026-12-10T14:00', 'IG', 'Behind the scenes: packing day', 'approved'),
  post('p5', '2026-12-15T10:00', 'PI', 'Winter tablescape ideas', 'draft'),
  post('p6', '2026-12-17T13:00', 'GB', 'Extended hours this week', 'scheduled'),
  post('p7', '2026-12-17T16:00', 'IG', 'Last call for shipping', 'awaiting'),
  post('p8', '2026-12-21T18:00', 'YT', 'Holiday recap reel', 'awaiting'),
  post('p9', '2026-12-30T10:00', 'IN', 'Thank you, 2026', 'draft'),
];

export const sampleHolidays: CalendarHoliday[] = [
  { date: '2026-12-11', name: 'Statute of Westminster Day' },
  { date: '2026-12-24', name: 'Christmas Eve' },
  { date: '2026-12-25', name: 'Christmas Day' },
  { date: '2026-12-26', name: 'Boxing Day' },
  { date: '2026-12-28', name: 'Boxing Day (observed)' },
  { date: '2026-12-31', name: 'New Year’s Eve' },
  { date: '2027-01-01', name: 'New Year’s Day' },
];

export const sampleCounts = { scheduled: 2, awaiting: 3, approved: 1, revision: 1, draft: 2 };

export const sampleHome: SidebarLink = { href: '/app/home', label: 'Home', icon: 'home' };

export const sampleLinks: SidebarLink[] = [
  { href: '/app/calendar', label: 'Calendar', icon: 'calendar' },
  { href: '/app/inspo', label: 'Inspo', icon: 'inspo' },
  { href: '/app/notes', label: 'Notes', icon: 'notes' },
  { href: '/app/library', label: 'Library', icon: 'library' },
  { href: '/app/reports', label: 'Reports', icon: 'reports', pro: true },
  { href: '/app/listening', label: 'Listening', icon: 'listening', pro: true },
  { href: '/app/inbox', label: 'Inbox', icon: 'inbox', pro: true },
  { href: '/app/settings', label: 'Settings', icon: 'settings' },
];

export const sampleWorkspaces = [{ id: 'markmade', name: 'MarkMade', plan: 'Free plan' }];

// Landing page (design-reference/Landing.dc.html).

export const sampleSiteLinks: SiteLink[] = [
  { label: 'Features', href: '#features' },
  { label: 'For agencies', href: '#agencies' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Resources', href: '#resources' },
];

const preview = (
  id: string,
  networkCode: string,
  title: string,
  status: CalendarEvent['status'],
) => ({ id, networkCode, networkName: NETWORKS[networkCode] ?? networkCode, title, status });

export const samplePreviewWeek: PreviewDay[] = [
  {
    date: '2026-12-07',
    posts: [
      preview('w1', 'IG', 'Holiday hours are here', 'approved'),
      preview('w2', 'IN', 'Team spotlight', 'scheduled'),
    ],
  },
  { date: '2026-12-08', posts: [preview('w3', 'FB', 'Gift guide: local makers', 'revision')] },
  {
    date: '2026-12-09',
    posts: [
      preview('w4', 'TT', 'Packing day, sped up', 'awaiting'),
      preview('w5', 'PI', 'Winter tablescapes', 'scheduled'),
    ],
  },
  { date: '2026-12-10', posts: [preview('w6', 'IG', 'Behind the scenes', 'approved')] },
  {
    date: '2026-12-11',
    posts: [
      preview('w7', 'YT', 'Holiday recap reel', 'awaiting'),
      preview('w8', 'GB', 'Extended hours', 'scheduled'),
    ],
  },
];

const links = (...labels: string[]): FooterLink[] =>
  labels.map((label) => ({ label, href: '#footer' }));

export const sampleFooterColumns: FooterColumn[] = [
  { title: 'Product', links: links('Scheduling', 'Approvals', 'Inbox', 'Reports', 'Listening') },
  { title: 'Resources', links: links('Blog', 'Help centre', 'Webinars', 'Social trends') },
  { title: 'Company', links: links('About', 'Careers', 'Customer care', 'Contact') },
];

export const sampleLegalLinks: FooterLink[] = links('Privacy', 'Terms', 'Accessibility');
