import { useEffect, useState } from 'react';
import { normalizeApiBaseUrl } from '../services/inventory-add-book.api';

export function useBookCreateBarcode() {
  const [barcodeType, setBarcodeType] = useState('book_barcode');
  const [barcode, setBarcode] = useState('');

  const generateAutoBarcode = async () => {
    const apiBase = normalizeApiBaseUrl();
    const response = await fetch(`${apiBase}/book-variants`, {
      credentials: 'include',
    });
    if (!response.ok) return '';
    const payload = await response.json().catch(() => []);
    const list = Array.isArray(payload)
      ? payload
      : payload &&
          typeof payload === 'object' &&
          Array.isArray((payload as { data?: unknown }).data)
        ? (payload as { data: unknown[] }).data
        : [];
    const nextNumber = list.length + 1;
    return `25${String(nextNumber).padStart(11, '0')}`;
  };

  const handleBarcodeTypeChange = async (value: string) => {
    setBarcodeType(value);
    if (value === 'no_barcode') {
      const generated = await generateAutoBarcode();
      setBarcode(generated || '2500000000001');
      return;
    }
    setBarcode('');
  };

  useEffect(() => {
    if (!barcode && barcodeType === 'no_barcode') {
      void handleBarcodeTypeChange('no_barcode');
    }
  }, [barcode, barcodeType]);

  return {
    barcodeType,
    barcode,
    setBarcode,
    setBarcodeType: handleBarcodeTypeChange,
  };
}
