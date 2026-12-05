import type { ListResponse, Post } from './types';

/** The landing preview's week (design-reference/Landing.dc.html). */
export const previewWeek = {
  title: 'Week of December 7',
  workspace: 'MarkMade workspace',
  days: ['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11'],
};

export const previewPosts: ListResponse<Post> = {
  data: [
    {
      id: 'w1',
      network: 'IG',
      scheduledAt: '2026-12-07T09:00',
      title: 'Holiday hours are here',
      status: 'approved',
    },
    {
      id: 'w2',
      network: 'IN',
      scheduledAt: '2026-12-07T12:00',
      title: 'Team spotlight',
      status: 'scheduled',
    },
    {
      id: 'w3',
      network: 'FB',
      scheduledAt: '2026-12-08T10:00',
      title: 'Gift guide: local makers',
      status: 'revision',
    },
    {
      id: 'w4',
      network: 'TT',
      scheduledAt: '2026-12-09T11:00',
      title: 'Packing day, sped up',
      status: 'awaiting',
    },
    {
      id: 'w5',
      network: 'PI',
      scheduledAt: '2026-12-09T15:00',
      title: 'Winter tablescapes',
      status: 'scheduled',
    },
    {
      id: 'w6',
      network: 'IG',
      scheduledAt: '2026-12-10T13:00',
      title: 'Behind the scenes',
      status: 'approved',
    },
    {
      id: 'w7',
      network: 'YT',
      scheduledAt: '2026-12-11T09:00',
      title: 'Holiday recap reel',
      status: 'awaiting',
    },
    {
      id: 'w8',
      network: 'GB',
      scheduledAt: '2026-12-11T15:00',
      title: 'Extended hours',
      status: 'scheduled',
    },
  ],
};

/** GET /posts/w1/comments (latest) */
export const latestFeedback = {
  source: 'Client feedback',
  time: 'just now',
  quote: 'Love this one, ship it!',
  postId: 'w1',
  outcome: 'Approved without logging in',
};

export const heroCopy = {
  announcement: { badge: 'New', label: 'Discover this week’s social trends', href: '#trends' },
  lede:
    'Plan, approve and publish in one place, then reply to every comment from the same inbox. ' +
    'Clients approve posts without logging in.',
  note: 'No credit card required · Unlimited users on every paid plan',
};

export const footerTagline = 'Making marketing human by helping teams build authentic communities.';
