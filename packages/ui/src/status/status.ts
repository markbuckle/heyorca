import type { IconName } from '../icons/icons';
import type { StatusName } from '../tokens/tokens';

/** Label and icon for each post status. Status is never shown by colour alone. */
export const statusMeta: Record<StatusName, { label: string; icon: IconName }> = {
  scheduled: { label: 'Scheduled', icon: 'scheduled' },
  awaiting: { label: 'Awaiting approval', icon: 'awaiting' },
  approved: { label: 'Approved', icon: 'approved' },
  revision: { label: 'Needs revision', icon: 'revision' },
  draft: { label: 'Draft', icon: 'draft' },
};

/** Legend order used in the wireframe. */
export const legendOrder: readonly StatusName[] = [
  'scheduled',
  'awaiting',
  'revision',
  'approved',
  'draft',
];
