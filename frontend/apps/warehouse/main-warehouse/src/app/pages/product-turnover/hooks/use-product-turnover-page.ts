import { useEffect, useState } from 'react';
import {
  fetchProductTurnoverReport,
  type ProductTurnoverCurrency,
  type ProductTurnoverPriceType,
  type ProductTurnoverRow,
  type ProductTurnoverTotals,
} from '../../product-akt-sverka/services/product-akt-sverka.api';
import { defaultDateRange, emptyTotals } from '../utils/product-turnover.utils';

export function useProductTurnoverPage() {
  const range = defaultDateRange();
  const [rows, setRows] = useState<ProductTurnoverRow[]>([]);
  const [totals, setTotals] = useState<ProductTurnoverTotals>(emptyTotals);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dateFrom, setDateFrom] = useState(range.from);
  const [dateTo, setDateTo] = useState(range.to);
  const [priceType, setPriceType] = useState<ProductTurnoverPriceType>('incoming');
  const [currency, setCurrency] = useState<ProductTurnoverCurrency>('UZS');

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError('');

      const payload = await fetchProductTurnoverReport({
        warehouseId: 1,
        dateFrom,
        dateTo,
        priceType,
        currency,
        page: 1,
        limit: 200,
      });

      if (cancelled) return;

      if (!payload) {
        setRows([]);
        setTotals(emptyTotals);
        setError("Mahsulot aylanmasi ma'lumotini yuklab bo'lmadi");
        setLoading(false);
        return;
      }

      setRows(payload.rows);
      setTotals(payload.totals ?? emptyTotals);
      setLoading(false);
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, [currency, dateFrom, dateTo, priceType]);

  return {
    rows,
    totals,
    loading,
    error,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    priceType,
    setPriceType,
    currency,
    setCurrency,
  };
}
