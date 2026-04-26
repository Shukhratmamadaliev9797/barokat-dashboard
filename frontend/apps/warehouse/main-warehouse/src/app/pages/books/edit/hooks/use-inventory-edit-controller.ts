import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from '@frontend-nx2/i18n';
import { useToast } from '@frontend-nx2/ui';
import { useImagePicker } from '../../create/hooks/use-image-picker';
import { useCategorySelect } from '../../create/hooks/use-category-select';
import { normalizeApiBaseUrl } from '../../create/services/inventory-add-book.api';
import { loadInventoryEditData, type InventoryDetail } from '../../services/inventory-data.api';
import { useInventoryEditSubmit } from './use-inventory-edit-submit';
import { resolveImageCandidates } from '../utils/inventory-edit.utils';

type LoadError = {
  type: 'network' | 'unknown';
  message: string;
};

function isNetworkErrorMessage(message: string) {
  const normalized = message.toLowerCase();
  return (
    normalized.includes('failed to fetch') ||
    normalized.includes('network') ||
    normalized.includes('load failed') ||
    normalized.includes('connection') ||
    normalized.includes('timeout')
  );
}

export function useInventoryEditController() {
  const { t } = useTranslation();
  const toast = useToast();
  const navigate = useNavigate();
  const params = useParams<{ id: string }>();
  const imagePicker = useImagePicker();
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<LoadError | null>(null);
  const [editData, setEditData] = useState<InventoryDetail | null>(null);
  const [existingImageUrls, setExistingImageUrls] = useState<string[]>([]);
  const [barcodeType, setBarcodeType] = useState('book_barcode');
  const [barcode, setBarcode] = useState('');
  const [warningQuantity, setWarningQuantity] = useState('');
  const [isNewBook, setIsNewBook] = useState(false);
  const [hideFromWebApp, setHideFromWebApp] = useState(false);
  const [isBestSeller, setIsBestSeller] = useState(false);
  const [code, setSku] = useState('');

  const categoryInitialValues = useMemo(
    () => ({ mainCategoryName: editData?.mainCategory, subCategoryName: editData?.subCategory }),
    [editData?.mainCategory, editData?.subCategory],
  );
  const categories = useCategorySelect('book', categoryInitialValues);
  const mainWarehouseApiBase = normalizeApiBaseUrl();

  const generateNoBarcode = async () => {
    const apiBase = normalizeApiBaseUrl();
    const response = await fetch(`${apiBase}/book-variants`, { credentials: 'include' });
    if (!response.ok) return '2500000000001';
    const payload = await response.json().catch(() => []);
    const list = Array.isArray(payload)
      ? payload
      : payload &&
          typeof payload === 'object' &&
          Array.isArray((payload as { data?: unknown }).data)
        ? (payload as { data: unknown[] }).data
        : [];
    return `25${String(list.length + 1).padStart(11, '0')}`;
  };

  const handleBarcodeTypeChange = async (value: string) => {
    setBarcodeType(value);
    if (value === 'no_barcode') {
      setBarcode((await generateNoBarcode()) || '2500000000001');
      return;
    }
    setBarcode('');
  };

  const submit = useInventoryEditSubmit({
    t,
    toast,
    navigate,
    editData,
    categories,
    imageFiles: imagePicker.images
      .map((item) => item.file)
      .filter((file): file is File => Boolean(file)),
    existingImageUrls,
    barcodeType,
    barcode,
    warningQuantity,
    isNewBook,
    hideFromWebApp,
    isBestSeller,
    code,
  });

  useEffect(() => {
    const load = async () => {
      const id = Number(params.id);
      if (!id) {
        setLoadError({ type: 'unknown', message: "Noto'g'ri identifikator" });
        return setIsLoading(false);
      }
      setLoadError(null);
      try {
        const data = await loadInventoryEditData(id);
        if (!data) {
          setLoadError({ type: 'unknown', message: t('common.error') });
          return setIsLoading(false);
        }
        setEditData(data);
        setExistingImageUrls(data.imageUrls ?? []);
        setBarcodeType(data.barcodeType || 'book_barcode');
        setBarcode(data.barcode || '');
        setWarningQuantity(data.warningQuantity || '');
        setIsNewBook(data.isNewBook);
        setHideFromWebApp(data.hideFromWebApp);
        setIsBestSeller(data.isBestSeller);
        setSku(data.code || '');
      } catch (error) {
        const message = error instanceof Error ? error.message : t('common.error');
        setLoadError({
          type: isNetworkErrorMessage(message) ? 'network' : 'unknown',
          message,
        });
        setEditData(null);
      }
      setIsLoading(false);
    };
    setIsLoading(true);
    void load();
  }, [params.id, t]);

  return {
    t,
    navigate,
    imagePicker,
    categories,
    isLoading,
    loadError,
    isSaving: submit.isSaving,
    error: submit.error,
    editData,
    existingImageUrls,
    setExistingImageUrls,
    barcodeType,
    setBarcodeType: handleBarcodeTypeChange,
    barcode,
    setBarcode,
    warningQuantity,
    setWarningQuantity,
    isNewBook,
    setIsNewBook,
    hideFromWebApp,
    setHideFromWebApp,
    isBestSeller,
    setIsBestSeller,
    code,
    onSubmit: submit.onSubmit,
    resolveImageCandidates: (url: string) => resolveImageCandidates(url, mainWarehouseApiBase),
    retryLoad: () => {
      setIsLoading(true);
      setLoadError(null);
      const id = Number(params.id);
      if (!id) {
        setLoadError({ type: 'unknown', message: "Noto'g'ri identifikator" });
        setIsLoading(false);
        return;
      }
      void (async () => {
        try {
          const data = await loadInventoryEditData(id);
          if (!data) {
            setLoadError({ type: 'unknown', message: t('common.error') });
            setEditData(null);
          } else {
            setEditData(data);
            setExistingImageUrls(data.imageUrls ?? []);
            setBarcodeType(data.barcodeType || 'book_barcode');
            setBarcode(data.barcode || '');
            setWarningQuantity(data.warningQuantity || '');
            setIsNewBook(data.isNewBook);
            setHideFromWebApp(data.hideFromWebApp);
            setIsBestSeller(data.isBestSeller);
            setSku(data.code || '');
          }
        } catch (error) {
          const message = error instanceof Error ? error.message : t('common.error');
          setLoadError({
            type: isNetworkErrorMessage(message) ? 'network' : 'unknown',
            message,
          });
          setEditData(null);
        } finally {
          setIsLoading(false);
        }
      })();
    },
  };
}
