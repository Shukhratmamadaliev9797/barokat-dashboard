import { useEffect, type MutableRefObject } from 'react';
import { buildDefaultDueDateInput } from '../../../shared/sales-window/utils/due-date';
import { toUserSafeError } from '../../../shared/network/utils/error-message';
import { LAST_ARCHIVED_SALE_STORAGE_KEY } from '../constants';
import { isEditableField } from '../utils';
import { requestGatewayJson, requestJson } from '../services';
import type {
  BannerState,
  EditableField,
  ReceiptTemplateResponse,
  SalesWindowContextResponse,
} from '../types';

type Params = {
  lastArchivedSale: { id: number; documentNumber: string } | null;
  selectedPartyId?: number;
  setPartyPaymentAmountInput: (value: string) => void;
  setPartyDueDateInput: (value: string | ((prev: string) => string)) => void;
  setNow: (value: Date) => void;
  setTheme: (value: 'light' | 'dark') => void;
  isAnyModalOpen: boolean;
  searchInputRef: MutableRefObject<HTMLInputElement | null>;
  lastFocusedEditableFieldRef: MutableRefObject<EditableField | null>;
  setContextData: (value: SalesWindowContextResponse | null) => void;
  setBanner: (value: BannerState | null) => void;
  setReceiptTemplate: (value: ReceiptTemplateResponse | null) => void;
};

const FALLBACK_RECEIPT_TEMPLATE: ReceiptTemplateResponse = {
  warehouseId: 1,
  storeName: 'Barakot Book',
  footerText: 'Xaridingiz uchun rahmat!',
  showQr: true,
  showSeller: true,
  showParty: true,
  storePhone: '+998 90 123 45 67',
  storeAddress: 'Toshkent sh., Chilonzor',
  paperSize: '80mm',
  showDateTime: true,
  showDocumentNumber: true,
  showHeaderDivider: true,
  headerAlign: 'center',
  footerAlign: 'center',
  qrPosition: 'bottom',
  updatedAt: new Date().toISOString(),
};

export function useSalesWindowUiEffects({
  lastArchivedSale,
  selectedPartyId,
  setPartyPaymentAmountInput,
  setPartyDueDateInput,
  setNow,
  setTheme,
  isAnyModalOpen,
  searchInputRef,
  lastFocusedEditableFieldRef,
  setContextData,
  setBanner,
  setReceiptTemplate,
}: Params) {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!lastArchivedSale) {
      window.localStorage.removeItem(LAST_ARCHIVED_SALE_STORAGE_KEY);
      return;
    }
    window.localStorage.setItem(
      LAST_ARCHIVED_SALE_STORAGE_KEY,
      JSON.stringify(lastArchivedSale),
    );
  }, [lastArchivedSale]);

  useEffect(() => {
    setPartyPaymentAmountInput('');
    setPartyDueDateInput((prev) =>
      selectedPartyId ? prev || buildDefaultDueDateInput(7) : '',
    );
  }, [selectedPartyId, setPartyDueDateInput, setPartyPaymentAmountInput]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, [setNow]);

  useEffect(() => {
    const saved = window.localStorage.getItem('tabarok-theme');
    const nextTheme = saved === 'light' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
  }, [setTheme]);

  useEffect(() => {
    if (isAnyModalOpen) return;
    const timer = window.setTimeout(() => searchInputRef.current?.focus(), 0);
    return () => window.clearTimeout(timer);
  }, [isAnyModalOpen, searchInputRef]);

  useEffect(() => {
    const onFocusIn = (event: FocusEvent) => {
      if (isEditableField(event.target)) {
        lastFocusedEditableFieldRef.current = event.target;
      }
    };
    document.addEventListener('focusin', onFocusIn);
    return () => document.removeEventListener('focusin', onFocusIn);
  }, [lastFocusedEditableFieldRef]);

  useEffect(() => {
    let cancelled = false;
    const loadContext = async () => {
      try {
        const context = await requestJson<SalesWindowContextResponse>(
          '/pos/sales-window/context',
        );
        if (!cancelled) setContextData(context);
      } catch (error) {
        if (!cancelled) {
          setBanner({
            tone: 'error',
            text: `POS context olinmadi: ${toUserSafeError((error as Error)?.message ?? error, 'Server bilan aloqa vaqtincha uzildi.')}`,
          });
        }
      }
    };
    void loadContext();
    return () => {
      cancelled = true;
    };
  }, [setBanner, setContextData]);

  useEffect(() => {
    let cancelled = false;
    const loadReceiptTemplate = async () => {
      try {
        const template = await requestGatewayJson<ReceiptTemplateResponse>(
          '/pos/receipt-template',
        );
        if (!cancelled) setReceiptTemplate(template);
      } catch {
        if (!cancelled) setReceiptTemplate(FALLBACK_RECEIPT_TEMPLATE);
      }
    };
    void loadReceiptTemplate();
    return () => {
      cancelled = true;
    };
  }, [setReceiptTemplate]);
}

