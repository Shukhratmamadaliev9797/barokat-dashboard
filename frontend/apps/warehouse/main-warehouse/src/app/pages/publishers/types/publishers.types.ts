import type { InventoryListRow } from '../../books/services/inventory-data.api';

export type PublisherRow = {
  id: number;
  name: string;
  itemType?: 'book' | 'product' | string | null;
  imageUrl: string | null;
  description: string | null;
  linkedItemsCount: number;
  createdAt: string;
};

export type DeleteBlockedInfo = {
  publisher: PublisherRow;
  reason: string;
} | null;

export type PublishersPageState = {
  query: string;
  rows: PublisherRow[];
  inventoryRows: InventoryListRow[];
  isLoading: boolean;
  isCreateOpen: boolean;
  newPublisherName: string;
  newPublisherDescription: string;
  newPublisherImageUrl: string;
  newPublisherImageFile: File | null;
  selectedPublisher: PublisherRow | null;
  editTarget: PublisherRow | null;
  editPublisherName: string;
  editPublisherDescription: string;
  editPublisherIsTop: boolean;
  editPublisherImageUrl: string;
  editPublisherImageFile: File | null;
  isSavingEdit: boolean;
  deleteTarget: PublisherRow | null;
  deleteBlocked: DeleteBlockedInfo;
  isDeleting: boolean;
  currentPage: number;
};
