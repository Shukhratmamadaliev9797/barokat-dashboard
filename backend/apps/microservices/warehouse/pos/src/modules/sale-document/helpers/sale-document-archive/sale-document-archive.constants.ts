export const ARCHIVE_RESERVE_PREFIX = '[ARCHIVE_RESERVE]';
export const ARCHIVE_RELEASE_PREFIX = '[ARCHIVE_RELEASE]';

export type LatestPriceRow = {
  bookVariantId: number | string;
  wholesalePrice: number | string | null;
  salePrice: number | string | null;
  retailPrice: number | string | null;
};

export type ArchiveMovementRow = {
  bookVariantId: number | string;
  sourceLineId: number | string | null;
  batchId: number | string | null;
  quantity: number | string;
  unitCost: number | string | null;
  amountInUzs: number | string | null;
};
