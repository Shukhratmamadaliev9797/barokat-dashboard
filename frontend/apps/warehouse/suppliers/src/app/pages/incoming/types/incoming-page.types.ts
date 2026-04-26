import type { IncomingListItem } from './incoming-list.types';

export type IncomingStatusFilter = IncomingListItem['status'] | '';

export type IncomingLocationState = {
  incomingToastSuccess?: string;
} | null;
