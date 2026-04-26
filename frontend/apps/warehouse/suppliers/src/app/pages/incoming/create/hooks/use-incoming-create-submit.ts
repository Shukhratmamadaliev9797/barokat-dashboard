import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@frontend-nx2/ui';
import { normalizeApiBaseUrl } from '../../services/incoming.api';
import { Me, Oe, XtUser, isLikelyUsdUzsRate, y, ze } from '../utils';
import type { IncomingCreateRow, IncomingCurrency } from '../types/incoming-create.types';

type UseIncomingCreateSubmitParams = {
  isEditMode: boolean;
  editReceiptId: number;
  supplierId?: number;
  currency: IncomingCurrency;
  supplierPaymentMethod: 'CASH_UZS' | 'CASH_USD' | 'CARD' | 'TRANSFER';
  usdRate: string;
  totalExtraCost: string;
  paymentAmount: string;
  dueDate: string;
  notes: string;
  receivedAt: string;
  rows: IncomingCreateRow[];
  supplierTotal: number;
};

export function useIncomingCreateSubmit(params: UseIncomingCreateSubmitParams) {
  const navigate = useNavigate();
  const toast = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [saveAttempted, setSaveAttempted] = useState(false);

  const save = async () => {
    setSaveAttempted(true);
    if (isSaving) return false;

    if (!params.supplierId) {
      toast.error("Ta'minotchi tanlanmagan");
      return false;
    }

    const exchangeRate = ze(params.usdRate);
    if (params.currency === 'USD' && !isLikelyUsdUzsRate(exchangeRate)) {
      toast.error('USD uchun dollar kursini kiriting');
      return false;
    }

    const selectedRows = params.rows.filter((row) => Number(row.bookVariantId) > 0);
    if (!selectedRows.length) {
      toast.error("Kamida bitta mahsulot tanlang");
      return false;
    }

    for (let index = 0; index < selectedRows.length; index += 1) {
      const row = selectedRows[index];
      const prefix = `${index + 1}-qator`;
      if (y(row.quantity) <= 0) return void toast.error(`${prefix}: miqdor kiriting`);
      if (y(row.supplierPrice) <= 0) return void toast.error(`${prefix}: ta'minotchi narxini kiriting`);
      if (y(row.incomingPrice) <= 0) return void toast.error(`${prefix}: kirim narxini kiriting`);
      if (y(row.wholesalePrice) <= 0) return void toast.error(`${prefix}: ulgurji narxini kiriting`);
      if (y(row.salePrice) <= 0) return void toast.error(`${prefix}: 3-narxni kiriting`);
      if (y(row.retailPrice) <= 0) return void toast.error(`${prefix}: chakana narxini kiriting`);
    }

    const lines = selectedRows.map((row) => ({
      bookVariantId: Number(row.bookVariantId),
      lotNumber: row.batch.trim() || Me(params.receivedAt, row.id),
      quantity: Math.max(0, y(row.quantity)),
      supplierPrice: Math.max(0, y(row.supplierPrice)),
      extraCostPerUnit: Math.max(0, y(row.extraPerUnit)),
      incomingPrice: Math.max(0, y(row.incomingPrice)),
      wholesalePercent: Math.max(0, y(row.wholesalePercent)),
      wholesalePrice: Math.max(0, y(row.wholesalePrice)),
      salePrice: Math.max(0, y(row.salePrice)),
      retailPrice: Math.max(0, y(row.retailPrice)),
      printLabel: Boolean(row.printLabel),
    }));

    const payment = Oe(params.paymentAmount);
    const debt = Math.max(0, params.supplierTotal - payment);
    if (payment - params.supplierTotal > 0.000001) {
      toast.error("To'lov summasi ta'minotchi summasidan katta bo'lmasligi kerak");
      return false;
    }
    if (Math.abs(debt) > 0.000001 && !params.dueDate) {
      toast.error("To'lov summasi ta'minotchi summasiga teng bo'lmasa, muddat majburiy");
      return false;
    }

    setIsSaving(true);
    try {
      const payload: Record<string, any> = {
        supplierId: params.supplierId,
        purchaseCurrency: params.currency,
        exchangeRate: exchangeRate > 0 ? exchangeRate : undefined,
        totalExtraCost: Math.max(0, Oe(params.totalExtraCost)),
        supplierPaymentAmount: payment,
        supplierPaymentMethod:
          payment > 0 ? params.supplierPaymentMethod : undefined,
        dueDate: params.dueDate || undefined,
        notes: params.notes.trim() || undefined,
        lines,
      };
      const response = await fetch(
        params.isEditMode
          ? `${normalizeApiBaseUrl()}/purchase-receipts/${params.editReceiptId}`
          : `${normalizeApiBaseUrl()}/purchase-receipts`,
        {
          method: params.isEditMode ? 'PATCH' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(payload),
        },
      );
      if (!response.ok) {
        toast.error(
          await XtUser(
            response,
            params.isEditMode
              ? "Kirimni yangilashda xatolik yuz berdi"
              : 'Kirimni saqlashda xatolik yuz berdi',
          ),
        );
        return false;
      }
      toast.success(params.isEditMode ? "Kirim ma'lumoti yangilandi" : 'Kirim saqlandi va tasdiqlandi');
      navigate('/suppliers/incoming');
      return true;
    } catch {
      toast.error('Kirimni saqlashda xatolik yuz berdi');
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  return { isSaving, saveAttempted, setSaveAttempted, save };
}
