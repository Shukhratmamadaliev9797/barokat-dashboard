import type { InventoryListRow } from '../../books/services/inventory-data.api';

export type AuthorRow = {
  id: number;
  name: string;
  imageUrl: string | null;
  isTop: boolean;
  description: string | null;
  linkedBooksCount: number;
  createdAt: string;
};

export type AuthorTopFilter = 'all' | 'top' | 'regular';

export type DeleteBlockedInfo = {
  author: AuthorRow;
  reason: string;
} | null;

export type AuthorsPageState = {
  query: string;
  topFilter: AuthorTopFilter;
  rows: AuthorRow[];
  books: InventoryListRow[];
  isLoading: boolean;
  isCreateOpen: boolean;
  newAuthorName: string;
  newAuthorDescription: string;
  newAuthorImageUrl: string;
  newAuthorImageFile: File | null;
  selectedAuthor: AuthorRow | null;
  editTarget: AuthorRow | null;
  editAuthorName: string;
  editAuthorDescription: string;
  editAuthorIsTop: boolean;
  editAuthorImageUrl: string;
  editAuthorImageFile: File | null;
  isSavingEdit: boolean;
  deleteTarget: AuthorRow | null;
  deleteBlocked: DeleteBlockedInfo;
  isDeleting: boolean;
  topUpdatingIds: Set<number>;
  currentPage: number;
};

