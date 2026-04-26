import type { WorkerSearchItem } from '@frontend-nx2/ui';

export type AdvancePaymentTypeFilter = 'all' | 'advance' | 'salary';
export type AdvancePaymentEntryType = 'advance' | 'salary';

export type WorkerRow = WorkerSearchItem & {
  monthlySalary: number;
};

