import type { ListResponse, Trial, Workspace } from './types';

/** Fictional workspace for the prototype. */
export const workspaces: ListResponse<Workspace> = {
  data: [{ id: 'markmade', name: 'MarkMade', plan: 'Free plan' }],
};

export const currentWorkspaceId = 'markmade';

export const accountInitial = 'M';

export const trial: Trial = {
  daysLeft: 14,
  body: 'Unlock reports, listening and inbox on Pro.',
};
