import type { CalendarEvent, PreviewDay } from '@heyorca/ui';

import { networkName } from '@/fixtures/networks';
import type { Post, PostStatus } from '@/fixtures/types';

/** API post to the calendar grid's event shape. */
export const toCalendarEvent = (post: Post): CalendarEvent => ({
  id: post.id,
  status: post.status,
  networkCode: post.network,
  networkName: networkName(post.network),
  scheduledAt: post.scheduledAt,
  title: post.title,
});

/** Posts per status within a `YYYY-MM` month, for the status legend. */
export function countByStatus(posts: readonly Post[], month: string): Record<PostStatus, number> {
  const counts: Record<PostStatus, number> = {
    scheduled: 0,
    awaiting: 0,
    approved: 0,
    revision: 0,
    draft: 0,
  };
  for (const post of posts) if (post.scheduledAt.startsWith(month)) counts[post.status] += 1;
  return counts;
}

/** Group posts into the given days, in time order, for the landing preview. */
export function toPreviewDays(posts: readonly Post[], days: readonly string[]): PreviewDay[] {
  const sorted = [...posts].sort((a, b) => a.scheduledAt.localeCompare(b.scheduledAt));
  return days.map((date) => ({
    date,
    posts: sorted
      .filter((post) => post.scheduledAt.startsWith(date))
      .map(({ id, status, network, title }) => ({
        id,
        status,
        networkCode: network,
        networkName: networkName(network),
        title,
      })),
  }));
}
