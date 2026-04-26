export type {
  BasicOption,
  BookUnit,
  CategoryOption,
  CreateBookExtra,
  CreatedResource,
  SupplierOption,
} from '../types/inventory-add-book.types';

export {
  normalizeApiBaseUrl,
  normalizeBookTitleForIdentity,
  parseMoney,
  rollbackCreatedResources,
} from '../utils/inventory-add-book.shared';

export {
  createOrResolveBook,
  ensureSimpleOptionId,
} from './inventory-add-book.catalog';

export { ensureCategoryIds } from './inventory-add-book.categories';

export {
  createBookVariant,
  createInventoryBatch,
  createSupplierOption,
  fetchSuppliers,
  uploadBookVariantImage,
} from './inventory-add-book.variant';
