import { CurrencyInput, Input, ModalLayout } from '@frontend-nx2/ui';
import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import type { PosCatalogItem, PriceMode } from '../types';

type Props = {
  isOpen: boolean;
  selectedProduct: PosCatalogItem | null;
  selectedProductAvailableStock: number;
  productPriceMode: PriceMode;
  productPriceDraft: string;
  productQuantityDraft: string;
  parsedProductPriceDraft: number;
  sanitizedProductQuantityDraft: number;
  productModalLineTotal: number;
  productModalError: string;
  formatCurrency: (value: number, currency?: 'UZS' | 'USD') => string;
  onClose: () => void;
  onSave: () => void;
  setProductPriceMode: (value: PriceMode) => void;
  setProductPriceDraft: (value: string) => void;
  setProductQuantityDraft: (value: string) => void;
  setProductModalError: (value: string) => void;
};

type ProductModalFormValues = {
  productPrice: number | '';
  productQuantity: string;
};

export function SalesWindowProductModal({
  isOpen,
  selectedProduct,
  selectedProductAvailableStock,
  productPriceMode,
  productPriceDraft,
  productQuantityDraft,
  parsedProductPriceDraft,
  sanitizedProductQuantityDraft,
  productModalLineTotal,
  productModalError,
  formatCurrency,
  onClose,
  onSave,
  setProductPriceMode,
  setProductPriceDraft,
  setProductQuantityDraft,
  setProductModalError,
}: Props) {
  if (!isOpen || !selectedProduct) return null;
  const methods = useForm<ProductModalFormValues>({
    defaultValues: {
      productPrice: productPriceDraft.trim() ? Number(productPriceDraft) : '',
      productQuantity: productQuantityDraft,
    },
  });

  const watchedPrice = methods.watch('productPrice');
  const watchedQuantity = methods.watch('productQuantity');

  useEffect(() => {
    const nextPrice = productPriceDraft.trim() ? Number(productPriceDraft) : '';
    if (methods.getValues('productPrice') !== nextPrice) {
      methods.setValue('productPrice', nextPrice, { shouldDirty: false });
    }
    const currentQuantity = methods.getValues('productQuantity') ?? '';
    if (currentQuantity !== productQuantityDraft) {
      methods.setValue('productQuantity', productQuantityDraft, { shouldDirty: false });
    }
  }, [methods, productPriceDraft, productQuantityDraft]);

  useEffect(() => {
    const next = watchedPrice === '' ? '' : String(watchedPrice ?? '');
    if (next !== productPriceDraft) setProductPriceDraft(next);
    if (next || watchedQuantity) setProductModalError('');
  }, [watchedPrice, watchedQuantity, productPriceDraft, setProductModalError, setProductPriceDraft]);

  useEffect(() => {
    const rawQuantity = String(watchedQuantity ?? '');
    const normalizedQuantity = rawQuantity.replace(/\D/g, '');
    if (rawQuantity !== normalizedQuantity) {
      methods.setValue('productQuantity', normalizedQuantity, { shouldDirty: true });
      return;
    }
    if (normalizedQuantity !== productQuantityDraft) {
      setProductQuantityDraft(normalizedQuantity);
    }
  }, [methods, productQuantityDraft, setProductQuantityDraft, watchedQuantity]);

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={onClose}
      title="Mahsulotni tasdiqlash"
      width="720px"
    >
      <div className="px-2">
        <div className="pos-product-meta">
          <div className="pos-product-meta-row">
            <span>Mahsulot</span>
            <strong>{selectedProduct.productName}</strong>
          </div>
          <div className="pos-product-meta-row">
            <span>Qoldiq</span>
            <strong>{selectedProductAvailableStock}</strong>
          </div>
        </div>
        <div className="pos-modal-mode pos-price-mode-grid">
          <button
            type="button"
            className={`pos-mode-btn pos-price-mode-btn ${productPriceMode === 'wholesale' ? 'is-active' : ''}`}
            onClick={() => {
              methods.setValue('productPrice', selectedProduct.wholesalePrice, {
                shouldDirty: true,
              });
              setProductPriceMode('wholesale');
              setProductPriceDraft(String(selectedProduct.wholesalePrice));
            }}
          >
            <span>Ulgurji</span>
            <strong>{formatCurrency(selectedProduct.wholesalePrice)}</strong>
          </button>
          <button
            type="button"
            className={`pos-mode-btn pos-price-mode-btn ${productPriceMode === 'sale' ? 'is-active' : ''}`}
            onClick={() => {
              methods.setValue('productPrice', selectedProduct.salePrice, {
                shouldDirty: true,
              });
              setProductPriceMode('sale');
              setProductPriceDraft(String(selectedProduct.salePrice));
            }}
          >
            <span>Sotish</span>
            <strong>{formatCurrency(selectedProduct.salePrice)}</strong>
          </button>
          <button
            type="button"
            className={`pos-mode-btn pos-price-mode-btn ${productPriceMode === 'retail' ? 'is-active' : ''}`}
            onClick={() => {
              methods.setValue('productPrice', selectedProduct.retailPrice, {
                shouldDirty: true,
              });
              setProductPriceMode('retail');
              setProductPriceDraft(String(selectedProduct.retailPrice));
            }}
          >
            <span>Chakana</span>
            <strong>{formatCurrency(selectedProduct.retailPrice)}</strong>
          </button>
        </div>
        <FormProvider {...methods}>
          <CurrencyInput
            name="productPrice"
            label="Tanlangan narx"
            currency="UZS"
            placeholder="0"
            className="mb-3"
          />
          <Input
            name="productQuantity"
            label="Miqdor"
            type="text"
            inputMode="numeric"
            placeholder="Miqdor kiriting"
            className="mb-4"
          />
        </FormProvider>
        <div className="pos-modal-overview">
          <div className="pos-modal-overview-row">
            <span>Birlik narx:</span>
            <strong>{formatCurrency(parsedProductPriceDraft)}</strong>
          </div>
          <div className="pos-modal-overview-row">
            <span>Miqdor:</span>
            <strong>{sanitizedProductQuantityDraft}</strong>
          </div>
          <div className="pos-modal-overview-row">
            <span>Jami summa:</span>
            <strong>{formatCurrency(productModalLineTotal)}</strong>
          </div>
        </div>
        {productModalError ? <p className="pos-modal-error">{productModalError}</p> : null}
        <div className="pos-modal-actions">
          <button type="button" className="pos-modal-btn ghost" onClick={onClose}>Bekor qilish</button>
          <button type="button" className="pos-modal-btn primary" onClick={onSave}>Tanlash</button>
        </div>
      </div>
    </ModalLayout>
  );
}
