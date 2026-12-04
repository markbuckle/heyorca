/**
 * Shapes of the mock data, written to match the future Laravel REST responses so the
 * fixtures can be swapped for API calls without touching the pages.
 */

export type NetworkCode = 'IG' | 'IN' | 'FB' | 'PI' | 'GB' | 'YT' | 'TT';

/** GET /networks */
export type Network = { code: NetworkCode; name: string };

export type PostStatus = 'scheduled' | 'awaiting' | 'approved' | 'revision' | 'draft';

/** GET /posts */
export type Post = {
  id: string;
  network: NetworkCode;
  /** Wall-clock time in the workspace's time zone, `YYYY-MM-DDTHH:mm`. */
  scheduledAt: string;
  title: string;
  status: PostStatus;
};

/** GET /holidays */
export type Holiday = { date: string; name: string };

/** GET /workspaces */
export type Workspace = { id: string; name: string; plan: string };

/** GET /me/trial */
export type Trial = { daysLeft: number; body: string };

/** List responses wrap their items, as Laravel API resources do. */
export type ListResponse<T> = { data: T[] };
