import { useEffect, useMemo, useState } from 'react';
import type { BranchDetail } from '../types';
import { gatewayApiBase, readJson, toObject } from '../utils';

export function useBranchUserContext() {
  const [primaryBranchName, setPrimaryBranchName] = useState('');
  const [branchMeId, setBranchMeId] = useState<number | null>(null);
  const [branchMeName, setBranchMeName] = useState('');
  const [userLabel, setUserLabel] = useState('-');

  const primaryBranchId = useMemo(() => branchMeId, [branchMeId]);

  useEffect(() => {
    let cancelled = false;
    const loadCurrentUser = async () => {
      try {
        const response = await fetch(`${gatewayApiBase()}/auth/me`, { credentials: 'include' });
        if (!response.ok) {
          if (!cancelled) setUserLabel('-');
          return;
        }
        const payload = await readJson(response);
        const userPayload = toObject<{
          user?: {
            id?: number | string;
            fullName?: string;
            name?: string;
            username?: string;
            phone?: string;
            email?: string;
          };
          id?: number | string;
          fullName?: string;
          name?: string;
          username?: string;
          phone?: string;
          email?: string;
        }>(payload);
        const resolvedLabel =
          userPayload?.user?.fullName?.trim() ||
          userPayload?.user?.name?.trim() ||
          userPayload?.user?.username?.trim() ||
          userPayload?.fullName?.trim() ||
          userPayload?.name?.trim() ||
          userPayload?.username?.trim() ||
          userPayload?.user?.phone?.trim() ||
          userPayload?.phone?.trim() ||
          userPayload?.user?.email?.trim() ||
          userPayload?.email?.trim() ||
          '-';
        if (!cancelled) {
          setUserLabel(resolvedLabel);
        }
      } catch {
        if (!cancelled) {
          setUserLabel('-');
        }
      }
    };
    void loadCurrentUser();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const loadBranchMe = async () => {
      const response = await fetch(`${gatewayApiBase()}/branch/me`, { credentials: 'include' });
      if (!response.ok) {
        if (!cancelled) {
          setBranchMeId(null);
          setBranchMeName('');
          setPrimaryBranchName(primaryBranchId ? `Filial #${primaryBranchId}` : '');
        }
        return;
      }
      const payload = await readJson(response);
      const item = toObject<BranchDetail>(payload);
      const branchId = Number(item?.id ?? 0);
      const normalizedId = Number.isInteger(branchId) && branchId > 0 ? branchId : null;
      const normalizedName = item?.name?.trim() || '';
      if (!cancelled) {
        setBranchMeId(normalizedId);
        setBranchMeName(normalizedName);
        if (normalizedId) {
          setPrimaryBranchName(normalizedName || `Filial #${normalizedId}`);
        } else {
          setPrimaryBranchName(primaryBranchId ? `Filial #${primaryBranchId}` : '');
        }
      }
    };
    void loadBranchMe();
    return () => {
      cancelled = true;
    };
  }, [primaryBranchId]);

  useEffect(() => {
    if (!primaryBranchId) {
      setPrimaryBranchName('');
      return;
    }
    if (branchMeName) {
      setPrimaryBranchName(branchMeName);
      return;
    }
    setPrimaryBranchName(`Filial #${primaryBranchId}`);
  }, [branchMeName, primaryBranchId]);

  return {
    assignments: [],
    isBranchUser: !!branchMeId,
    primaryBranchId,
    primaryBranchName,
    userLabel,
  };
}
