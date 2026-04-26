import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { useToast } from '@frontend-nx2/ui';
import {
  DEFAULT_LOCAL_SETTINGS,
  PREVIEW_CURRENCY,
  PREVIEW_LINES,
  PREVIEW_RECEIPT_DATE,
  PREVIEW_RECEIPT_NO,
} from '../constants';
import { loadReceiptTemplate, saveReceiptTemplate } from '../services';
import type { LocalPreviewSettings } from '../types';
import {
  normalizeLocalSettings,
  parseUpdatedAt,
  toSavePayload,
} from '../utils';

export function useCheckTemplatePage() {
  const toast = useToast();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [storeName, setStoreName] = useState('');
  const [footerText, setFooterText] = useState('');
  const [showQr, setShowQr] = useState(true);
  const [showSeller, setShowSeller] = useState(true);
  const [showParty, setShowParty] = useState(true);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [localSettings, setLocalSettings] =
    useState<LocalPreviewSettings>(DEFAULT_LOCAL_SETTINGS);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      setLoading(true);
      const data = await loadReceiptTemplate();

      if (!cancelled && data) {
        setStoreName(data.storeName ?? '');
        setFooterText(data.footerText ?? '');
        setShowQr(Boolean(data.showQr));
        setShowSeller(Boolean(data.showSeller));
        setShowParty(Boolean(data.showParty));
        setLocalSettings(normalizeLocalSettings(data));
        setUpdatedAt(parseUpdatedAt(data.updatedAt));
      }

      if (!cancelled) {
        setLoading(false);
      }
    };

    void run();

    return () => {
      cancelled = true;
    };
  }, []);

  const subtotal = useMemo(
    () => PREVIEW_LINES.reduce((acc, item) => acc + item.quantity * item.price, 0),
    [],
  );

  const total = subtotal;
  const paperWidthPx = localSettings.paperSize === '58mm' ? 250 : 340;

  const qrPayload = useMemo(() => {
    const products = PREVIEW_LINES
      .map((line) => `${line.title}|${line.quantity}|${line.price}`)
      .join(';');

    return JSON.stringify({
      receiptNo: PREVIEW_RECEIPT_NO,
      date: PREVIEW_RECEIPT_DATE,
      storeName: storeName || 'Barakot Book',
      total,
      currency: PREVIEW_CURRENCY,
      products,
    });
  }, [storeName, total]);

  useEffect(() => {
    let cancelled = false;

    if (!showQr) {
      setQrDataUrl(null);
      return;
    }

    void QRCode.toDataURL(qrPayload, {
      width: 180,
      margin: 0,
      errorCorrectionLevel: 'M',
    })
      .then((value: string) => {
        if (!cancelled) {
          setQrDataUrl(value);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setQrDataUrl(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [qrPayload, showQr]);

  const handleSave = async () => {
    setSaving(true);

    const saved = await saveReceiptTemplate(
      toSavePayload({
        storeName,
        footerText,
        showQr,
        showSeller,
        showParty,
        localSettings,
      }),
    );

    setSaving(false);

    if (!saved) {
      toast.error("Chek shablonini saqlashda xatolik yuz berdi");
      return;
    }

    setStoreName(saved.storeName ?? '');
    setFooterText(saved.footerText ?? '');
    setShowQr(Boolean(saved.showQr));
    setShowSeller(Boolean(saved.showSeller));
    setShowParty(Boolean(saved.showParty));
    setLocalSettings(normalizeLocalSettings(saved));
    setUpdatedAt(parseUpdatedAt(saved.updatedAt));
    toast.success('Chek shabloni saqlandi');
  };

  return {
    loading,
    saving,
    storeName,
    setStoreName,
    footerText,
    setFooterText,
    showQr,
    setShowQr,
    showSeller,
    setShowSeller,
    showParty,
    setShowParty,
    updatedAt,
    qrDataUrl,
    localSettings,
    setLocalSettings,
    handleSave,
    paperWidthPx,
    previewLines: PREVIEW_LINES,
    previewCurrency: PREVIEW_CURRENCY,
    previewReceiptNo: PREVIEW_RECEIPT_NO,
    previewReceiptDate: PREVIEW_RECEIPT_DATE,
    total,
  };
}
