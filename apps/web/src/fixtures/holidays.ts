import type { Holiday, ListResponse } from './types';

export const holidays: ListResponse<Holiday> = {
  data: [
    { date: '2026-12-11', name: 'Statute of Westminster Day' },
    { date: '2026-12-24', name: 'Christmas Eve' },
    { date: '2026-12-25', name: 'Christmas Day' },
    { date: '2026-12-26', name: 'Boxing Day' },
    { date: '2026-12-28', name: 'Boxing Day (observed)' },
    { date: '2026-12-31', name: 'New Year’s Eve' },
    { date: '2027-01-01', name: 'New Year’s Day' },
  ],
};
