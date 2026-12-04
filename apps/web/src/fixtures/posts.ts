import type { ListResponse, Post } from './types';

/** The wireframe's December 2026 calendar (design-reference/Main.dc.html). */
export const posts: ListResponse<Post> = {
  data: [
    {
      id: 'p1',
      network: 'IG',
      scheduledAt: '2026-12-03T12:00',
      title: 'Holiday hours are here',
      status: 'scheduled',
    },
    {
      id: 'p2',
      network: 'IN',
      scheduledAt: '2026-12-04T09:30',
      title: '2026 year in review',
      status: 'awaiting',
    },
    {
      id: 'p3',
      network: 'FB',
      scheduledAt: '2026-12-08T11:00',
      title: 'Gift guide: 10 local makers',
      status: 'revision',
    },
    {
      id: 'p4',
      network: 'IG',
      scheduledAt: '2026-12-10T14:00',
      title: 'Behind the scenes: packing day',
      status: 'approved',
    },
    {
      id: 'p5',
      network: 'PI',
      scheduledAt: '2026-12-15T10:00',
      title: 'Winter tablescape ideas',
      status: 'draft',
    },
    {
      id: 'p6',
      network: 'GB',
      scheduledAt: '2026-12-17T13:00',
      title: 'Extended hours this week',
      status: 'scheduled',
    },
    {
      id: 'p7',
      network: 'IG',
      scheduledAt: '2026-12-17T16:00',
      title: 'Last call for shipping',
      status: 'awaiting',
    },
    {
      id: 'p8',
      network: 'YT',
      scheduledAt: '2026-12-21T18:00',
      title: 'Holiday recap reel',
      status: 'awaiting',
    },
    {
      id: 'p9',
      network: 'IN',
      scheduledAt: '2026-12-30T10:00',
      title: 'Thank you, 2026',
      status: 'draft',
    },
  ],
};
