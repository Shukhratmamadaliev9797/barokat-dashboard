import { useEffect } from 'react';
import { extractDueDateMeta, stripDueDateMeta } from '../../../shared/sales-window/utils/due-date';
import { toUserSafeError } from '../../../shared/network/utils/error-message';
import { mapSaleDocumentLineToRow } from '../utils';
import { requestGatewayJson, requestJson } from '../services';
import type {
  AuthMeResponse,
  BannerState,
  PartyOption,
  PosPartyBalanceResponse,
  SaleDocumentResponse,
  SearchStatus,
  SellerOption,
} from '../types';

type Params = {
  locationSearch: string;
  setEditingSaleId: (value: number | null) => void;
  setBanner: (value: BannerState | null) => void;
  setRows: (value: (prev: never[]) => never[] | any[] | any) => void;
  setNoteText: (value: string) => void;
  setPartyDueDateInput: (value: string) => void;
  setCheckMode: (value: 'check' | 'no-check' | null) => void;
  setPaymentMode: (value: 'cash' | 'terminal' | null) => void;
  setCurrencyMode: (value: 'USD' | 'UZS') => void;
  setSelectedParty: (value: PartyOption | null) => void;
  setSelectedSeller: (value: SellerOption | null) => void;
  setSellerStatus: (value: SearchStatus) => void;
};

export function useSalesWindowEditingEffects({
  locationSearch,
  setEditingSaleId,
  setBanner,
  setRows,
  setNoteText,
  setPartyDueDateInput,
  setCheckMode,
  setPaymentMode,
  setCurrencyMode,
  setSelectedParty,
  setSelectedSeller,
  setSellerStatus,
}: Params) {
  useEffect(() => {
    const params = new URLSearchParams(locationSearch);
    const editSaleId = Number(params.get('editSaleId') ?? 0);
    if (!Number.isInteger(editSaleId) || editSaleId <= 0) {
      setEditingSaleId(null);
      return;
    }
    let cancelled = false;
    const loadDraft = async () => {
      try {
        const sale = await requestJson<SaleDocumentResponse>(
          `/sale-documents/${editSaleId}`,
        );
        if (cancelled) return;
        if (sale.status !== 'draft') {
          setBanner({
            tone: 'error',
            text: "Faqat qoralama (draft) hujjatni tahrirlash mumkin.",
          });
          setEditingSaleId(null);
          return;
        }
        setEditingSaleId(editSaleId);
        setRows((sale.lines ?? []).map(mapSaleDocumentLineToRow));
        const saleNote = String(sale.notes ?? '').trim();
        const dueDateFromNote = extractDueDateMeta(saleNote);
        setNoteText(stripDueDateMeta(saleNote));
        const dueDate =
          typeof sale.dueDate === 'string' && sale.dueDate.trim()
            ? sale.dueDate.trim()
            : (dueDateFromNote ?? '');
        setPartyDueDateInput(dueDate);
        setCheckMode(
          sale.receiptMode === 'check'
            ? 'check'
            : sale.receiptMode === 'no_check'
              ? 'no-check'
              : null,
        );
        setPaymentMode(
          sale.paymentChannel === 'cash' || sale.paymentChannel === 'terminal'
            ? sale.paymentChannel
            : null,
        );
        const saleCurrency = String(sale.currency ?? 'UZS').toUpperCase();
        setCurrencyMode(saleCurrency === 'USD' ? 'USD' : 'UZS');
        if (
          (sale.partyType === 'customer' || sale.partyType === 'supplier') &&
          Number.isInteger(Number(sale.partyId ?? 0)) &&
          Number(sale.partyId ?? 0) > 0
        ) {
          const partyType = sale.partyType;
          const partyId = Number(sale.partyId);
          try {
            const balance = await requestJson<PosPartyBalanceResponse>(
              `/pos/party-balance?partyType=${partyType}&partyId=${partyId}&currency=${saleCurrency === 'USD' ? 'USD' : 'UZS'}`,
            );
            if (!cancelled) {
              setSelectedParty({
                id: partyId,
                type: partyType,
                name: String(balance.partyName ?? '').trim() || `#${partyId}`,
                phone: null,
              });
            }
          } catch {
            if (!cancelled) {
              setSelectedParty({
                id: partyId,
                type: partyType,
                name: `#${partyId}`,
                phone: null,
              });
            }
          }
        } else if (!cancelled) {
          setSelectedParty(null);
        }
        setBanner({ tone: 'info', text: `Tahrirlash rejimi: #${sale.documentNumber}` });
      } catch (error) {
        if (!cancelled) {
          setBanner({
            tone: 'error',
            text: `Qoralama hujjat yuklanmadi: ${toUserSafeError((error as Error)?.message ?? error, "Hujjatni yuklab bo'lmadi.")}`,
          });
        }
      }
    };
    void loadDraft();
    return () => {
      cancelled = true;
    };
  }, [locationSearch]);

  useEffect(() => {
    let cancelled = false;
    const loadLoggedInSeller = async () => {
      setSellerStatus('loading');
      try {
        const mePayload = await requestGatewayJson<AuthMeResponse>('/auth/me');
        if (cancelled) return;
        const meUser = mePayload?.user ?? null;
        const meId = Number(meUser?.id ?? 0);
        const username = String(meUser?.username ?? '').trim();
        const fullName = [meUser?.name, meUser?.surname]
          .map((value) => String(value ?? '').trim())
          .filter(Boolean)
          .join(' ');
        const displayName = fullName || username || (meId > 0 ? `Sotuvchi #${meId}` : '');
        if (meId > 0 && displayName) {
          setSelectedSeller({ id: meId, username: username || displayName, displayName });
          setSellerStatus('success');
          return;
        }
        setSelectedSeller(null);
        setSellerStatus('error');
        setBanner({ tone: 'error', text: "Sotuvchi aniqlanmadi. Qayta login qilib ko'ring." });
      } catch (error) {
        if (cancelled) return;
        setSelectedSeller(null);
        setSellerStatus('error');
        setBanner({
          tone: 'error',
          text: `Sotuvchi aniqlanmadi: ${toUserSafeError((error as Error)?.message ?? error, "Profil ma'lumotini olib bo'lmadi.")}`,
        });
      }
    };
    void loadLoggedInSeller();
    return () => {
      cancelled = true;
    };
  }, [setBanner, setSelectedSeller, setSellerStatus]);
}

