import { useEffect } from 'react';
import { normalizeApiBaseUrl } from '../../../books/create/services/inventory-add-book.api';
import {
  loadInventoryEditData,
  type InventoryEditData,
} from '../../../books/services/inventory-data.api';
import type { ProductBookMeta } from '../types/products-edit.types';

type Params = {
  id?: string;
  t: (key: string) => string;
  reloadKey: number;
  setIsLoading: (value: boolean) => void;
  setError: (value: string) => void;
  setEditData: (value: InventoryEditData | null) => void;
  setExistingImageUrls: (value: string[]) => void;
  setBarcodeType: (value: string) => void;
  setBarcode: (value: string) => void;
  setName: (value: string) => void;
  setMainCategoryName: (value: string) => void;
  setPublisherName: (value: string) => void;
  setWarningQuantity: (value: string) => void;
  setIsNewBook: (value: boolean) => void;
  setHideFromWebApp: (value: boolean) => void;
  setIsBestSeller: (value: boolean) => void;
  setMarking: (value: string) => void;
  setUnit: (value: 'gram' | 'dona' | 'qadoq') => void;
};

export function useProductsEditLoad(params: Params) {
  useEffect(() => {
    const load = async () => {
      params.setIsLoading(true);
      params.setError('');
      params.setEditData(null);
      const numericId = Number(params.id);
      if (!numericId) {
        params.setIsLoading(false);
        return;
      }

      const data = await loadInventoryEditData(numericId);
      if (!data) {
        const message = params.t('common.error') || 'Xatolik yuz berdi';
        params.setError(message);
        params.setIsLoading(false);
        return;
      }

      params.setEditData(data);
      params.setExistingImageUrls(data.imageUrls ?? []);
      params.setBarcodeType(data.barcodeType || 'book_barcode');
      params.setBarcode(data.barcode || '');
      params.setName(data.title || '');
      params.setMainCategoryName(data.mainCategory || '');
      params.setPublisherName(data.publisher || '');
      params.setWarningQuantity(data.warningQuantity || '');
      params.setIsNewBook(data.isNewBook);
      params.setHideFromWebApp(data.hideFromWebApp);
      params.setIsBestSeller(data.isBestSeller);

      try {
        const bookResponse = await fetch(
          `${normalizeApiBaseUrl()}/books/${data.bookId}`,
          { credentials: 'include' },
        );
        if (bookResponse.ok) {
          const bookPayload = (await bookResponse.json().catch(() => null)) as ProductBookMeta;
          if (bookPayload) {
            params.setMarking(String(bookPayload.marking ?? ''));
            if (
              bookPayload.unit === 'gram' ||
              bookPayload.unit === 'dona' ||
              bookPayload.unit === 'qadoq'
            ) {
              params.setUnit(bookPayload.unit);
            } else if (bookPayload.unit === 'shtuk') {
              params.setUnit('dona');
            } else if (bookPayload.unit === 'upakovka') {
              params.setUnit('qadoq');
            }
          }
        }
      } catch {
        // ignore optional prefill errors
      }

      params.setIsLoading(false);
    };

    void load();
  }, [params.id, params.reloadKey]);
}
