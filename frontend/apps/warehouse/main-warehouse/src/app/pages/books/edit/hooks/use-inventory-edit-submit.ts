import { useState, type FormEvent } from 'react';
import {
  ensureCategoryIds,
  ensureSimpleOptionId,
  normalizeApiBaseUrl,
  uploadBookVariantImage,
} from '../../create/services/inventory-add-book.api';
import {
  updateInventoryBook,
  updateInventoryVariant,
  type InventoryDetail,
} from '../../services/inventory-data.api';
import { buildLanguageDocument } from '../../create/utils/book-create-form.utils';
import { parsePageCount } from '../utils/inventory-edit.utils';

type Params = {
  t: (key: string) => string;
  toast: { error: (message: string) => void; success: (message: string) => void };
  navigate: (path: string) => void;
  editData: InventoryDetail | null;
  categories: {
    mainCategoryId: string;
    subCategoryId: string;
    mainCategoryQuery: string;
    subCategoryQuery: string;
  };
  imageFiles: File[];
  existingImageUrls: string[];
  barcodeType: string;
  barcode: string;
  warningQuantity: string;
  isNewBook: boolean;
  hideFromWebApp: boolean;
  isBestSeller: boolean;
  code: string;
};

export function useInventoryEditSubmit(params: Params) {
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!params.editData) return;
    setError('');

    const formData = new FormData(event.currentTarget);
    const title = String(formData.get('titleUz') ?? '').trim();
    if (!title || !params.code.trim()) {
      const message = params.t('app.inventoryAdd.error');
      setError(message);
      params.toast.error(message);
      return;
    }

    const description = String(formData.get('fullDescriptionUz') ?? '').trim() || undefined;
    const authorName = String(formData.get('author') ?? '').trim() || undefined;
    const publisherName = String(formData.get('publisher') ?? '').trim() || undefined;
    const coverType = String(formData.get('coverType') ?? 'yumshoq').trim() || 'yumshoq';
    const format = String(formData.get('format') ?? '').trim() || undefined;
    const writtenLanguageName = String(formData.get('writtenLanguage') ?? '').trim() || undefined;
    const contentLanguageName = String(formData.get('contentLanguage') ?? '').trim() || undefined;
    const pageCountValue = parsePageCount(formData.get('pageCount'));

    setIsSaving(true);
    try {
      const apiBase = normalizeApiBaseUrl();
      const [authorId, publisherId, writtenLanguageId, contentLanguageId] = await Promise.all([
        ensureSimpleOptionId(apiBase, '/authors', authorName, (name) => ({ name })),
        ensureSimpleOptionId(apiBase, '/publishers', publisherName, (name) => ({
          name,
          itemType: 'book',
        })),
        ensureSimpleOptionId(apiBase, '/languages', writtenLanguageName, (name) => ({
          languageDocument: buildLanguageDocument(name),
          name,
        }), undefined, { caseSensitive: true }),
        ensureSimpleOptionId(apiBase, '/languages', contentLanguageName, (name) => ({
          languageDocument: buildLanguageDocument(name),
          name,
        }), undefined, { caseSensitive: true }),
      ]);

      const categoryIds = await ensureCategoryIds(apiBase, {
        itemType: 'book',
        mainCategoryId: params.categories.mainCategoryId || undefined,
        subCategoryId: params.categories.subCategoryId || undefined,
        mainCategoryName: params.categories.mainCategoryQuery || undefined,
        subCategoryName: params.categories.subCategoryQuery || undefined,
      });

      const uploadedImageUrls = await uploadBookVariantImage(apiBase, {
        bookId: params.editData.bookId,
        files: params.imageFiles,
      });
      const mergedImageUrls = [...params.existingImageUrls, ...uploadedImageUrls].filter(Boolean);

      const bookOk = await updateInventoryBook(params.editData.bookId, { title, description });
      const variantOk = await updateInventoryVariant(params.editData.variantId, {
        code: params.code.trim(),
        authorId,
        publisherId,
        categoryId: categoryIds.categoryId,
        subCategoryId: categoryIds.subCategoryId,
        coverType,
        format,
        writtenLanguageId,
        contentLanguageId,
        barcode: params.barcodeType === 'no_barcode' ? undefined : params.barcode.trim() || undefined,
        barcodeType: params.barcodeType,
        pageCount: pageCountValue > 0 ? pageCountValue : undefined,
        warningQuantity: params.warningQuantity ? Number(params.warningQuantity) : undefined,
        isNewBook: params.isNewBook,
        hideFromWebApp: params.hideFromWebApp,
        isBestSeller: params.isBestSeller,
        imageUrls: mergedImageUrls,
      });
      if (!bookOk || !variantOk) {
        const message = params.t('app.inventoryAdd.error');
        setError(message);
        params.toast.error(message);
        return;
      }

      params.toast.success("Muvaffaqiyatli saqlandi");
      setTimeout(() => params.navigate('/main-warehouse/inventory'), 180);
    } catch {
      const message = params.t('app.inventoryAdd.error');
      setError(message);
      params.toast.error(message);
    } finally {
      setIsSaving(false);
    }
  };

  return { isSaving, error, setError, onSubmit };
}
