import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useToast } from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import type { FieldValues, UseFormClearErrors, UseFormSetError } from 'react-hook-form';
import { useImagePicker } from '../../../books/create/hooks/use-image-picker';
import { normalizeApiBaseUrl } from '../../../books/create/services/inventory-add-book.api';
import type { InventoryEditData } from '../../../books/services/inventory-data.api';
import { generateNoBarcode } from '../../create/utils/products-create.utils';
import type { Option } from '../../create/types/products-create.types';
import { resolveImageCandidatesFactory } from '../utils/products-edit.utils';
import { useProductsEditLoad } from './use-products-edit-load';
import { useProductsEditOptions } from './use-products-edit-options';
import { useProductsEditSubmit } from './use-products-edit-submit';

type ValidationApi = {
  setError: UseFormSetError<FieldValues>;
  clearErrors: UseFormClearErrors<FieldValues>;
};

export function useProductsEditController(validationApi: ValidationApi) {
  const { t } = useTranslation();
  const toast = useToast();
  const navigate = useNavigate();
  const params = useParams<{ id: string }>();
  const imagePicker = useImagePicker();

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [editData, setEditData] = useState<InventoryEditData | null>(null);
  const [existingImageUrls, setExistingImageUrls] = useState<string[]>([]);

  const [barcodeType, setBarcodeType] = useState('book_barcode');
  const [barcode, setBarcode] = useState('');
  const [name, setName] = useState('');
  const [mainCategoryId, setMainCategoryId] = useState('');
  const [mainCategoryName, setMainCategoryName] = useState('');
  const [publisherName, setPublisherName] = useState('');
  const [marking, setMarking] = useState('');
  const [unit, setUnit] = useState<'gram' | 'dona' | 'qadoq'>('dona');
  const [warningQuantity, setWarningQuantity] = useState('');
  const [isNewBook, setIsNewBook] = useState(false);
  const [hideFromWebApp, setHideFromWebApp] = useState(false);
  const [isBestSeller, setIsBestSeller] = useState(false);

  const [categoryOptions, setCategoryOptions] = useState<Option[]>([]);
  const [publisherOptions, setPublisherOptions] = useState<Option[]>([]);
  const [mainCategoryError, setMainCategoryError] = useState('');
  const [publisherError, setPublisherError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const resolveImageCandidates = useMemo(
    () =>
      resolveImageCandidatesFactory(normalizeApiBaseUrl()),
    [],
  );

  const autoProductName = useMemo(() => {
    const namePart = name.trim();
    const markingPart = marking.trim();
    if (!namePart && !markingPart) return '';
    if (!markingPart) return namePart;
    if (!namePart) return markingPart;
    return `${namePart} ${markingPart}`;
  }, [marking, name]);

  const filteredCategories = useMemo(() => {
    const query = mainCategoryName.trim().toLowerCase();
    return query
      ? categoryOptions.filter((item) => item.name.toLowerCase().includes(query))
      : categoryOptions;
  }, [categoryOptions, mainCategoryName]);

  const filteredPublishers = useMemo(() => {
    const query = publisherName.trim().toLowerCase();
    return query
      ? publisherOptions.filter((item) => item.name.toLowerCase().includes(query))
      : publisherOptions;
  }, [publisherName, publisherOptions]);

  useProductsEditOptions({ setCategoryOptions, setPublisherOptions });

  useProductsEditLoad({
    id: params.id,
    t,
    reloadKey,
    setIsLoading,
    setError,
    setEditData,
    setExistingImageUrls,
    setBarcodeType,
    setBarcode,
    setName,
    setMainCategoryName,
    setPublisherName,
    setWarningQuantity,
    setIsNewBook,
    setHideFromWebApp,
    setIsBestSeller,
    setMarking,
    setUnit,
  });

  useEffect(() => {
    if (!mainCategoryName.trim() || categoryOptions.length === 0) return;
    const matched = categoryOptions.find(
      (item) => item.name.toLowerCase().trim() === mainCategoryName.toLowerCase().trim(),
    );
    if (matched) setMainCategoryId(matched.id);
  }, [categoryOptions, mainCategoryName]);

  const handleBarcodeTypeChange = async (value: string) => {
    setBarcodeType(value);
    if (value === 'no_barcode') {
      setBarcode(await generateNoBarcode(normalizeApiBaseUrl()));
      return;
    }
    setBarcode('');
  };

  const onSubmit = useProductsEditSubmit({
    toast,
    navigate,
    editData,
    imageFiles: imagePicker.images
      .map((item) => item.file)
      .filter((file): file is File => Boolean(file)),
    existingImageUrls,
    barcodeType,
    barcode,
    name,
    mainCategoryId,
    mainCategoryName,
    publisherName,
    marking,
    unit,
    warningQuantity,
    autoProductName,
    isNewBook,
    hideFromWebApp,
    isBestSeller,
    setIsSaving,
    setError: validationApi.setError,
    clearErrors: validationApi.clearErrors,
    setMainCategoryError,
    setPublisherError,
  });

  return {
    t,
    navigate,
    imagePicker,
    isLoading,
    isSaving,
    error,
    editData,
    existingImageUrls,
    setExistingImageUrls,
    barcodeType,
    setBarcodeType: handleBarcodeTypeChange,
    barcode,
    setBarcode,
    name,
    setName,
    mainCategoryName,
    setMainCategoryName: (value: string) => {
      if (mainCategoryError) setMainCategoryError('');
      setMainCategoryName(value);
    },
    mainCategoryId,
    setMainCategoryId,
    publisherName,
    setPublisherName: (value: string) => {
      if (publisherError) setPublisherError('');
      setPublisherName(value);
    },
    marking,
    setMarking,
    unit,
    setUnit,
    warningQuantity,
    setWarningQuantity,
    isNewBook,
    setIsNewBook,
    hideFromWebApp,
    setHideFromWebApp,
    isBestSeller,
    setIsBestSeller,
    filteredCategories,
    filteredPublishers,
    categoryOptions,
    mainCategoryError,
    publisherError,
    autoProductName,
    onSubmit,
    resolveImageCandidates,
    retryLoad: () => setReloadKey((prev) => prev + 1),
  };
}
