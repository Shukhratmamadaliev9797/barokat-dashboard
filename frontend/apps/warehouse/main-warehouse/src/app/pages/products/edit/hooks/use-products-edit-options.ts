import { useEffect } from 'react';
import { normalizeApiBaseUrl } from '../../../books/create/services/inventory-add-book.api';
import { fetchOptions } from '../../create/utils/products-create.utils';
import type { Option } from '../../create/types/products-create.types';

type Params = {
  setCategoryOptions: (value: Option[]) => void;
  setPublisherOptions: (value: Option[]) => void;
};

export function useProductsEditOptions({
  setCategoryOptions,
  setPublisherOptions,
}: Params) {
  useEffect(() => {
    const controller = new AbortController();
    const loadCategories = async () => {
      try {
        setCategoryOptions(
          await fetchOptions(
            normalizeApiBaseUrl(),
            '/categories?itemType=product',
            controller.signal,
          ),
        );
      } catch {
        setCategoryOptions([]);
      }
    };
    void loadCategories();
    return () => controller.abort();
  }, [setCategoryOptions]);

  useEffect(() => {
    const controller = new AbortController();
    const loadPublishers = async () => {
      try {
        setPublisherOptions(
          await fetchOptions(
            normalizeApiBaseUrl(),
            '/publishers?itemType=product',
            controller.signal,
          ),
        );
      } catch {
        setPublisherOptions([]);
      }
    };
    void loadPublishers();
    return () => controller.abort();
  }, [setPublisherOptions]);
}
