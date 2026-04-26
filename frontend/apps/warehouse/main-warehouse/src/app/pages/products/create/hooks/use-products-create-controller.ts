import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import type { FieldValues, UseFormClearErrors, UseFormSetError } from 'react-hook-form';
import { useImagePicker } from '../../../books/create/hooks/use-image-picker';
import {
  normalizeApiBaseUrl,
} from '../../../books/create/services/inventory-add-book.api';
import { PRODUCT_BARCODE_FALLBACK } from '../constants/products-create.constants';
import type { Option } from '../types/products-create.types';
import { generateNoBarcode } from '../utils/products-create.utils';
import { useProductsCreateOptions } from './use-products-create-options';
import { useProductsCreateSubmit } from './use-products-create-submit';

type ValidationApi = {
  setError: UseFormSetError<FieldValues>;
  clearErrors: UseFormClearErrors<FieldValues>;
};

export function useProductsCreateController(validationApi: ValidationApi) {
  const navigate = useNavigate();
  const toast = useToast();
  const { t } = useTranslation();
  const imagePicker = useImagePicker();
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const autoProductName = useMemo(() => {
    const namePart = name.trim();
    const markingPart = marking.trim();
    if (!namePart && !markingPart) return '';
    if (!markingPart) return namePart;
    if (!namePart) return markingPart;
    return `${namePart} ${markingPart}`;
  }, [name, marking]);

  const handleBarcodeTypeChange = async (value: string) => {
    setBarcodeType(value);
    if (value === 'no_barcode') {
      setBarcode(
        (await generateNoBarcode(normalizeApiBaseUrl())) ||
          PRODUCT_BARCODE_FALLBACK,
      );
      return;
    }
    setBarcode('');
  };

  useEffect(() => {
    if (!barcode && barcodeType === 'no_barcode')
      void handleBarcodeTypeChange('no_barcode');
  }, [barcode, barcodeType]);

  useProductsCreateOptions({
    setCategoryOptions,
    setPublisherOptions,
  });

  const filteredCategories = useMemo(() => {
    const query = mainCategoryName.trim().toLowerCase();
    return query
      ? categoryOptions.filter((item) =>
          item.name.toLowerCase().includes(query),
        )
      : categoryOptions;
  }, [categoryOptions, mainCategoryName]);
  const filteredPublishers = useMemo(() => {
    const query = publisherName.trim().toLowerCase();
    return query
      ? publisherOptions.filter((item) =>
          item.name.toLowerCase().includes(query),
        )
      : publisherOptions;
  }, [publisherOptions, publisherName]);

  const onSubmit = useProductsCreateSubmit({
    toast,
    navigate,
    imageFiles: imagePicker.images
      .map((item) => item.file)
      .filter((file): file is File => Boolean(file)),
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
    setIsSubmitting,
    setError: validationApi.setError,
    clearErrors: validationApi.clearErrors,
    setMainCategoryError,
    setPublisherError,
  });

  return {
    t,
    navigate,
    imagePicker,
    isSubmitting,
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
  };
}
