import { useEffect, type MutableRefObject } from 'react';
import { toUserSafeError } from '../../../shared/network/utils/error-message';
import { buildGatewayApiUrl, buildPosApiUrl } from '../services';
import type {
  BannerState,
  PartyOption,
  PartyType,
  SalesWindowPartyResponse,
  SearchStatus,
} from '../types';

type Params = {
  isPartyModalOpen: boolean;
  partyQuery: string;
  partyTab: PartyType;
  latestPartyRequestRef: MutableRefObject<number>;
  setPartyOptions: (value: PartyOption[]) => void;
  setIsPartySearchPending: (value: boolean) => void;
  setPartyStatus: (value: SearchStatus) => void;
  setBanner: (value: BannerState | null) => void;
};

export function useSalesWindowPartyEffects({
  isPartyModalOpen,
  partyQuery,
  partyTab,
  latestPartyRequestRef,
  setPartyOptions,
  setIsPartySearchPending,
  setPartyStatus,
  setBanner,
}: Params) {
  useEffect(() => {
    if (!isPartyModalOpen) return;
    const requestId = latestPartyRequestRef.current + 1;
    latestPartyRequestRef.current = requestId;
    const controller = new AbortController();
    void (async () => {
      setIsPartySearchPending(true);
      setPartyStatus('loading');
      try {
        const q = partyQuery.trim();
        const endpoint = `/pos/sales-window/parties?types=${partyTab}&limit=30${q ? `&q=${encodeURIComponent(q)}` : ''}`;
        const response = await (async () => {
          const requestInit: RequestInit = {
            method: 'GET',
            signal: controller.signal,
            credentials: 'include',
            headers: { Accept: 'application/json' },
          };
          try {
            const primary = await fetch(buildPosApiUrl(endpoint), requestInit);
            if (primary.ok) return primary;
            return fetch(buildGatewayApiUrl(endpoint), requestInit);
          } catch {
            return fetch(buildGatewayApiUrl(endpoint), requestInit);
          }
        })();
        if (latestPartyRequestRef.current !== requestId) return;
        const text = await response.text();
        let payload: unknown = [];
        if (text) {
          try {
            payload = JSON.parse(text) as unknown;
          } catch {
            payload = [];
          }
        }
        if (!response.ok) {
          setPartyStatus('error');
          const errorLabel =
            partyTab === 'supplier'
              ? "Yetkazib beruvchilar ro'yxati olinmadi"
              : "Haridorlar ro'yxati olinmadi";
          setBanner({
            tone: 'error',
            text: `${errorLabel}: ${toUserSafeError(payload, "Qidiruvni bajarib bo'lmadi.")}`,
          });
          return;
        }
        const mapped = (Array.isArray(payload) ? payload : [])
          .map((item) => {
            const row = item as SalesWindowPartyResponse;
            const id = Number(row.id ?? 0);
            if (!Number.isInteger(id) || id <= 0) return null;
            const name = String(row.name ?? '').trim();
            if (!name) return null;
            const rawType = String(row.type ?? '').trim().toLowerCase();
            const type: PartyType =
              rawType === 'supplier'
                ? 'supplier'
                : rawType === 'customer'
                  ? 'customer'
                  : partyTab;
            if (type !== partyTab) return null;
            return {
              id,
              name,
              type,
              phone: row.phone ?? null,
              balanceUzs: Number(row.balanceUzs ?? 0),
              balanceUsd: Number(row.balanceUsd ?? 0),
            } as PartyOption;
          })
          .filter((item): item is PartyOption => Boolean(item));
        setPartyOptions(mapped);
        setPartyStatus('success');
      } catch (error) {
        if ((error as Error).name === 'AbortError') return;
        if (latestPartyRequestRef.current !== requestId) return;
        setPartyStatus('error');
      } finally {
        if (latestPartyRequestRef.current === requestId) {
          setIsPartySearchPending(false);
        }
      }
    })();
    return () => {
      setIsPartySearchPending(false);
      controller.abort();
    };
  }, [
    isPartyModalOpen,
    partyQuery,
    partyTab,
    latestPartyRequestRef,
    setPartyOptions,
    setIsPartySearchPending,
    setPartyStatus,
    setBanner,
  ]);
}
