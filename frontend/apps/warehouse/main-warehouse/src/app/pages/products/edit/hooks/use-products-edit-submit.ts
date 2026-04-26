import type { FormEvent } from 'react';
import type { FieldValues, UseFormClearErrors, UseFormSetError } from 'react-hook-form';
import {
  ensureCategoryIds,
  ensureSimpleOptionId,
  normalizeApiBaseUrl,
  uploadBookVariantImage,
} from '../../../books/create/services/inventory-add-book.api';
import {
  updateInventoryBook,
  updateInventoryVariant,
  type InventoryEditData,
} from '../../../books/services/inventory-data.api';

type Params = {
  toast: { error: (message: string) => void; success: (message: string) => void };
  navigate: (path: string) => void;
  editData: InventoryEditData | null;
  imageFiles: File[];
  existingImageUrls: string[];
  barcodeType: string;
  barcode: string;
  name: string;
  mainCategoryId: string;
  mainCategoryName: string;
  publisherName: string;
  marking: string;
  unit: 'gram' | 'dona' | 'qadoq';
  warningQuantity: string;
  autoProductName: string;
  isNewBook: boolean;
  hideFromWebApp: boolean;
  isBestSeller: boolean;
  setIsSaving: (value: boolean) => void;
  setError: UseFormSetError<FieldValues>;
  clearErrors: UseFormClearErrors<FieldValues>;
  setMainCategoryError: (value: string) => void;
  setPublisherError: (value: string) => void;
};

export function useProductsEditSubmit(params: Params) {
  return async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!params.editData) return;
    params.clearErrors();
    params.setMainCategoryError('');
    params.setPublisherError('');
    let hasValidationError = false;

    if (!params.name.trim()) {
      params.setError('name', { type: 'manual', message: "Tovar nomini kiriting" });
      hasValidationError = true;
    }
    if (!params.mainCategoryName.trim()) {
      params.setMainCategoryError('Kategoriyani kiriting');
      hasValidationError = true;
    }
    if (!params.unit) {
      params.setError('unit', { type: 'manual', message: "O'lchov birligini tanlang" });
      hasValidationError = true;
    }
    if (!params.publisherName.trim()) {
      params.setPublisherError("Ishlab chiqarilgan joyini kiriting");
      hasValidationError = true;
    }
    if (!params.barcode.trim()) {
      params.setError('barcode', { type: 'manual', message: 'Shtrixkodni kiriting' });
      hasValidationError = true;
    }
    if (hasValidationError) return;

    params.setIsSaving(true);
    try {
      const apiBase = normalizeApiBaseUrl();
      const publisherId = await ensureSimpleOptionId(
        apiBase,
        '/publishers',
        params.publisherName.trim(),
        (value) => ({ name: value, itemType: 'product' }),
      );
      const categoryIds = await ensureCategoryIds(apiBase, {
        itemType: 'product',
        mainCategoryId: params.mainCategoryId || undefined,
        mainCategoryName: params.mainCategoryName.trim() || undefined,
      });

      const uploadedImageUrls = await uploadBookVariantImage(apiBase, {
        bookId: params.editData.bookId,
        files: params.imageFiles,
      });
      const mergedImageUrls = [...params.existingImageUrls, ...uploadedImageUrls].filter(Boolean);

      const bookOk = await updateInventoryBook(params.editData.bookId, {
        title: params.name.trim(),
        itemType: 'product',
        marking: params.marking.trim() || undefined,
        unit: params.unit,
        productName: params.autoProductName || undefined,
      });
      const variantOk = await updateInventoryVariant(params.editData.variantId, {
        publisherId,
        categoryId: categoryIds.categoryId,
        warningQuantity:
          Number(params.warningQuantity || '0') > 0
            ? Number(params.warningQuantity)
            : undefined,
        barcodeType: params.barcodeType,
        barcode: params.barcode || undefined,
        isNewBook: params.isNewBook,
        hideFromWebApp: params.hideFromWebApp,
        isBestSeller: params.isBestSeller,
        imageUrls: mergedImageUrls,
      });

      if (!bookOk || !variantOk) {
        params.toast.error('Tovarni saqlashda xatolik');
        return;
      }

      params.toast.success("Muvaffaqiyatli saqlandi");
      setTimeout(() => {
        params.navigate('/main-warehouse/products');
      }, 180);
    } catch {
      params.toast.error('Tovarni saqlashda xatolik');
    } finally {
      params.setIsSaving(false);
    }
  };
}
