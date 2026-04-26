import { useEffect, useState } from 'react';
import { normalizeApiBaseUrl } from '../services/inventory-add-book.api';
import type { VariantPrefillValues } from '../types/book-create-page.types';

type Params = {
  searchParams: URLSearchParams;
  sourceVariantId: number | null;
  setFormDescription: (value: string) => void;
};

export function useBookCreatePrefill({
  searchParams,
  sourceVariantId,
  setFormDescription,
}: Params) {
  const [prefillValues, setPrefillValues] = useState<VariantPrefillValues>({});
  const [initialTitle, setInitialTitle] = useState('');
  const [prefillBookId, setPrefillBookId] = useState<number | null>(null);
  const [warningQuantity, setWarningQuantity] = useState('');

  useEffect(() => {
    const queryVariantId = Number(searchParams.get('fromVariantId'));
    const variantId = Number.isInteger(sourceVariantId)
      ? Number(sourceVariantId)
      : queryVariantId;
    if (!Number.isInteger(variantId) || variantId <= 0) return;

    const controller = new AbortController();
    const loadPrefill = async () => {
      try {
        const apiBase = normalizeApiBaseUrl();
        const variantResponse = await fetch(
          `${apiBase}/book-variants/${variantId}`,
          { credentials: 'include', signal: controller.signal },
        );
        if (!variantResponse.ok) return;

        const variantPayload = (await variantResponse
          .json()
          .catch(() => null)) as { bookId?: unknown } | null;
        const bookId = Number(variantPayload?.bookId);
        if (!Number.isInteger(bookId) || bookId <= 0) return;
        setPrefillBookId(bookId);

        const bookResponse = await fetch(`${apiBase}/books/${bookId}`, {
          credentials: 'include',
          signal: controller.signal,
        });
        if (!bookResponse.ok) return;

        const bookPayload = (await bookResponse.json().catch(() => null)) as {
          title?: unknown;
          description?: unknown;
        } | null;

        const fetchNameById = async (endpoint: string, id?: unknown) => {
          const numericId = Number(id);
          if (!Number.isInteger(numericId) || numericId <= 0) return '';
          const response = await fetch(`${apiBase}/${endpoint}/${numericId}`, {
            credentials: 'include',
            signal: controller.signal,
          });
          if (!response.ok) return '';
          const payload = (await response.json().catch(() => null)) as {
            name?: unknown;
          } | null;
          return String(payload?.name ?? '').trim();
        };

        const [authorName, mainCategoryName, subCategoryName] = await Promise.all([
          fetchNameById('authors', (variantPayload as { authorId?: unknown })?.authorId),
          fetchNameById('categories', (variantPayload as { categoryId?: unknown })?.categoryId),
          fetchNameById(
            'categories',
            (variantPayload as { subCategoryId?: unknown })?.subCategoryId,
          ),
        ]);

        const title = String(bookPayload?.title ?? '').trim();
        const description = String(bookPayload?.description ?? '').trim();
        setPrefillValues({ title, author: authorName, mainCategoryName, subCategoryName });
        setWarningQuantity(
          String((variantPayload as { warningQuantity?: unknown })?.warningQuantity ?? '').trim(),
        );
        setInitialTitle(title);
        setFormDescription(description);
      } catch {
        /* Prefill optional: ignore load errors. */
      }
    };

    void loadPrefill();
    return () => controller.abort();
  }, [searchParams, setFormDescription, sourceVariantId]);

  return {
    prefillValues,
    initialTitle,
    prefillBookId,
    warningQuantity,
    setWarningQuantity,
  };
}
