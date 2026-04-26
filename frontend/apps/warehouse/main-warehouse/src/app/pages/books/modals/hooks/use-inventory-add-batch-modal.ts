import { useState } from 'react';
import { createInventoryBatchEntry, updateVariantPrices } from '../../services/inventory-data.api';
import { parseMoney } from '../utils/inventory-add-batch.utils';

type Params = {
  t: (key: string) => string;
  variantId: number;
  onSaved: () => Promise<void>;
  onClose: () => void;
};

export function useInventoryAddBatchModal({ t, variantId, onSaved, onClose }: Params) {
  const [supplierId, setSupplierId] = useState<number | undefined>(undefined);
  const [quantity, setQuantity] = useState('');
  const [purchaseCurrency, setPurchaseCurrency] = useState<'UZS' | 'USD'>('UZS');
  const [purchasePrice, setPurchasePrice] = useState('');
  const [sellingPrice, setSellingPrice] = useState('');
  const [averagePrice, setAveragePrice] = useState('');
  const [wholesalePrice, setWholesalePrice] = useState('');
  const [receivedAt, setReceivedAt] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  const save = async () => {
    setError('');
    const quantityValue = Number(quantity || '0');
    const purchasePriceValue = parseMoney(purchasePrice);
    const sellingPriceValue = parseMoney(sellingPrice);
    const averagePriceValue = parseMoney(averagePrice);
    const wholesalePriceValue = parseMoney(wholesalePrice);

    if (
      !quantityValue ||
      !purchasePriceValue ||
      !sellingPriceValue ||
      !averagePriceValue ||
      !wholesalePriceValue
    ) {
      setError(t('app.inventoryAdd.error'));
      return;
    }

    setIsSaving(true);
    const ok = await createInventoryBatchEntry({
      bookVariantId: variantId,
      supplierId,
      quantity: quantityValue,
      purchasePrice: purchasePriceValue,
      purchaseCurrency,
      sellingPrice: sellingPriceValue,
      averagePrice: averagePriceValue,
      receivedAt: receivedAt ? new Date(receivedAt).toISOString() : new Date().toISOString(),
    });
    setIsSaving(false);
    if (!ok) {
      setError(t('app.inventoryAdd.error'));
      return;
    }

    await updateVariantPrices({
      id: variantId,
      retailPrice: sellingPriceValue,
      averagePrice: averagePriceValue,
      wholesalePrice: wholesalePriceValue,
    });
    await onSaved();
    onClose();
  };

  return {
    supplierId,
    setSupplierId,
    quantity,
    setQuantity,
    purchaseCurrency,
    setPurchaseCurrency,
    purchasePrice,
    setPurchasePrice,
    sellingPrice,
    setSellingPrice,
    averagePrice,
    setAveragePrice,
    wholesalePrice,
    setWholesalePrice,
    receivedAt,
    setReceivedAt,
    isSaving,
    error,
    save,
  };
}
