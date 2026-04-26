import { getCurrencyConversionFactor, round2, roundByCurrency, toNumber } from '../utils';
import type { Dispatch, SetStateAction } from 'react';
import type { PosRowItem, SalesWindowContextResponse } from '../types';

type CurrencyActionParams = {
  returnSourceSale: unknown;
  currencyMode: 'USD' | 'UZS';
  contextData: SalesWindowContextResponse | null;
  setRows: Dispatch<SetStateAction<PosRowItem[]>>;
  setAppliedDiscount: Dispatch<
    SetStateAction<
      | {
          mode: 'percent' | 'amount';
          value: number;
        }
      | null
    >
  >;
  discountModeDraft: 'percent' | 'amount';
  setDiscountValueDraft: Dispatch<SetStateAction<string>>;
  setProductPriceDraft: Dispatch<SetStateAction<string>>;
  setCurrencyMode: (value: 'USD' | 'UZS') => void;
  setBanner: (value: { tone: 'info' | 'error'; text: string }) => void;
};

export function createCurrencyAction(params: CurrencyActionParams) {
  const {
    returnSourceSale,
    currencyMode,
    contextData,
    setRows,
    setAppliedDiscount,
    discountModeDraft,
    setDiscountValueDraft,
    setProductPriceDraft,
    setCurrencyMode,
    setBanner,
  } = params;

  return () => {
    if (returnSourceSale) {
      setBanner({ tone: 'info', text: "Qaytarish rejimida valyutani o'zgartirib bo'lmaydi." });
      return;
    }
    const nextCurrency: 'UZS' | 'USD' = currencyMode === 'USD' ? 'UZS' : 'USD';
    const factor = getCurrencyConversionFactor(currencyMode, nextCurrency, Number(contextData?.usdRate ?? 0));
    if (factor === null) {
      setBanner({ tone: 'error', text: 'Valyuta kursi topilmadi. Context endpointni tekshiring.' });
      return;
    }
    setRows((prev) =>
      prev.map((item) => {
        const wholesalePrice = roundByCurrency(item.wholesalePrice * factor, nextCurrency);
        const salePrice = roundByCurrency(item.salePrice * factor, nextCurrency);
        const retailPrice = roundByCurrency(item.retailPrice * factor, nextCurrency);
        const convertedManualPrice = roundByCurrency(item.price * factor, nextCurrency);
        const nextPrice = item.priceTier === 'wholesale' ? wholesalePrice : item.priceTier === 'sale' ? salePrice : item.priceTier === 'retail' ? retailPrice : convertedManualPrice;
        return { ...item, price: nextPrice, wholesalePrice, salePrice, retailPrice };
      }),
    );
    setAppliedDiscount((prev) =>
      !prev || prev.mode === 'percent'
        ? prev
        : { ...prev, value: roundByCurrency(prev.value * factor, nextCurrency) },
    );
    setDiscountValueDraft((prev) => {
      if (discountModeDraft === 'percent') return prev;
      const parsed = Number(prev.replace(',', '.'));
      return Number.isFinite(parsed) ? String(roundByCurrency(parsed * factor, nextCurrency)) : prev;
    });
    setProductPriceDraft((prev) => {
      const parsed = toNumber(prev);
      return parsed <= 0 ? prev : String(roundByCurrency(parsed * factor, nextCurrency));
    });
    setCurrencyMode(nextCurrency);
    setBanner({ tone: 'info', text: `Valyuta ${nextCurrency} ga o'tdi, savat narxlari kurs bo'yicha yangilandi.` });
  };
}

export function createWholesalePriceAction(params: {
  returnSourceSale: unknown;
  rows: PosRowItem[];
  setRows: Dispatch<SetStateAction<PosRowItem[]>>;
  setBanner: (value: { tone: 'info' | 'error'; text: string }) => void;
}) {
  const { returnSourceSale, rows, setRows, setBanner } = params;
  return () => {
    if (returnSourceSale) {
      setBanner({ tone: 'info', text: "Qaytarish rejimida narx turini o'zgartirib bo'lmaydi." });
      return;
    }
    if (rows.length === 0) {
      setBanner({ tone: 'error', text: "Avval savatga mahsulot qo'shing." });
      return;
    }
    setRows((prev) =>
      prev.map((item) => {
        const wholesalePrice = Number(item.wholesalePrice);
        if (Number.isFinite(wholesalePrice) && wholesalePrice > 0) {
          return { ...item, price: round2(wholesalePrice), priceTier: 'wholesale' };
        }
        return { ...item, priceTier: 'wholesale' };
      }),
    );
    setBanner({
      tone: 'info',
      text: "Jadvaldagi barcha mahsulotlar ulgurji narxga o'tkazildi.",
    });
  };
}
