import { useState, type FormEvent } from 'react';
import type { FieldValues, UseFormClearErrors, UseFormSetError } from 'react-hook-form';
import {
  createBookVariant,
  createOrResolveBook,
  ensureCategoryIds,
  ensureSimpleOptionId,
  normalizeApiBaseUrl,
  rollbackCreatedResources,
  type CreatedResource,
  uploadBookVariantImage,
} from '../services/inventory-add-book.api';
import {
  buildLanguageDocument,
  mapBookCreateFormValues,
  validateBookCreateForm,
} from '../utils/book-create-form.utils';

type Params = {
  t: (key: string) => string;
  toast: { error: (message: string) => void; success: (message: string) => void };
  navigate: (path: string) => void;
  categories: {
    mainCategoryId: string;
    subCategoryId: string;
    mainCategoryQuery: string;
    subCategoryQuery: string;
  };
  imagePicker: { images: Array<{ file?: File | null }> };
  barcode: string;
  warningQuantity: string;
  variantMode: boolean;
  prefillBookId: number | null;
  setError: UseFormSetError<FieldValues>;
  clearErrors: UseFormClearErrors<FieldValues>;
};

export function useBookCreateSubmit(params: Params) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const values = mapBookCreateFormValues(formData, {
      barcode: params.barcode,
      warningQuantity: params.warningQuantity,
    });
    params.clearErrors();
    const validationErrors = validateBookCreateForm(values, {
      mainCategoryId: params.categories.mainCategoryId,
    });
    const validationEntries = Object.entries(validationErrors);
    if (validationEntries.length > 0) {
      for (const [fieldName, message] of validationEntries) {
        params.setError(fieldName, { type: 'manual', message });
      }
      setIsSubmitting(false);
      return;
    }

    const createdResources: CreatedResource[] = [];
    try {
      const apiBase = normalizeApiBaseUrl();
      const [authorId, publisherId] = await Promise.all([
        ensureSimpleOptionId(apiBase, '/authors', values.authorName, (name) => ({ name })),
        ensureSimpleOptionId(
          apiBase,
          '/publishers',
          values.publisherName,
          (name) => ({ name, itemType: 'book' }),
          createdResources,
        ),
      ]);
      const writtenLanguageId = await ensureSimpleOptionId(
        apiBase,
        '/languages',
        values.writtenLanguageName,
        (name) => ({ languageDocument: buildLanguageDocument(name), name }),
        createdResources,
        { caseSensitive: true },
      );
      const sameLanguage =
        String(values.writtenLanguageName ?? '').trim() ===
        String(values.contentLanguageName ?? '').trim();
      const contentLanguageId = sameLanguage
        ? writtenLanguageId
        : await ensureSimpleOptionId(
            apiBase,
            '/languages',
            values.contentLanguageName,
            (name) => ({ languageDocument: buildLanguageDocument(name), name }),
            createdResources,
            { caseSensitive: true },
          );
      const categoryIds = await ensureCategoryIds(
        apiBase,
        {
          itemType: 'book',
          mainCategoryId: params.categories.mainCategoryId,
          subCategoryId: params.categories.subCategoryId,
          mainCategoryName: params.categories.mainCategoryQuery,
          subCategoryName: params.categories.subCategoryQuery,
        },
        createdResources,
      );
      const bookId =
        params.variantMode && params.prefillBookId
          ? params.prefillBookId
          : await createOrResolveBook(
              apiBase,
              values.title,
              values.description,
              'book',
              undefined,
              createdResources,
            );
      if (params.variantMode && !bookId) {
        throw new Error("Asosiy kitob topilmadi. Iltimos ro'yxatdan qayta oching.");
      }

      const imageFiles = params.imagePicker.images
        .map((item) => item.file)
        .filter((file): file is File => Boolean(file));
      const imageUrls = await uploadBookVariantImage(apiBase, { bookId, files: imageFiles });
      const variantId = await createBookVariant(apiBase, {
        bookId,
        authorId,
        publisherId,
        categoryId: categoryIds.categoryId,
        subCategoryId: categoryIds.subCategoryId,
        coverType: values.coverType,
        format: values.format,
        writtenLanguageId,
        contentLanguageId,
        barcode: params.barcode || undefined,
        barcodeType: values.formBarcodeType,
        pageCount: values.pageCountValue > 0 ? values.pageCountValue : undefined,
        isNewBook: values.isNewBookChecked,
        hideFromWebApp: values.hideFromWebAppChecked,
        isBestSeller: values.isBestSellerChecked,
        warningQuantity: values.warningQuantityValue > 0 ? values.warningQuantityValue : undefined,
        imageUrls: imageUrls.length > 0 ? imageUrls : undefined,
      });
      if (!variantId) throw new Error(params.t('app.inventoryAdd.error'));

      params.toast.success(
        params.variantMode
          ? "Yangi variant muvaffaqiyatli yaratildi"
          : 'Kitob muvaffaqiyatli yaratildi',
      );
      params.navigate('/main-warehouse/inventory');
    } catch (error) {
      const apiBase = normalizeApiBaseUrl();
      const resourcesToRollback = createdResources.filter(
        (resource) => resource.endpoint !== '/authors',
      );
      if (resourcesToRollback.length > 0) {
        await rollbackCreatedResources(apiBase, resourcesToRollback);
      }
      const message = error instanceof Error ? error.message : params.t('app.inventoryAdd.error');
      params.toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return { isSubmitting, onSubmit };
}
