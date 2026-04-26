import { useEffect, useMemo, useState } from 'react';
import type {
  BranchDetail,
  UserBranchAssignment,
} from '../types/branch-replenishment-requests.types';
import { gatewayApiBase, readJson, toArray, toObject } from '../utils';

export function useBranchUserContext() {
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);
  const [assignments, setAssignments] = useState<UserBranchAssignment[]>([]);
  const [primaryBranchName, setPrimaryBranchName] = useState('');

  const primaryBranchId = useMemo(() => {
    if (!assignments.length) return null;
    const primary = assignments.find((item) => item.isPrimary);
    return primary?.branchId ?? assignments[0]?.branchId ?? null;
  }, [assignments]);

  const isBranchUser = assignments.length > 0;

  useEffect(() => {
    let cancelled = false;
    const loadCurrentUser = async () => {
      try {
        const response = await fetch(`${gatewayApiBase()}/auth/me`, {
          credentials: 'include',
        });
        if (!response.ok) {
          if (!cancelled) setCurrentUserId(null);
          return;
        }
        const payload = await readJson(response);
        const userPayload = toObject<{
          user?: { id?: number | string };
          id?: number | string;
        }>(payload);
        const idCandidate = Number(userPayload?.user?.id ?? userPayload?.id ?? 0);
        if (!cancelled) {
          setCurrentUserId(
            Number.isInteger(idCandidate) && idCandidate > 0 ? idCandidate : null,
          );
        }
      } catch {
        if (!cancelled) setCurrentUserId(null);
      }
    };
    void loadCurrentUser();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const loadAssignments = async () => {
      const userId = Number(currentUserId);
      if (!Number.isInteger(userId) || userId <= 0) {
        if (!cancelled) setAssignments([]);
        return;
      }
      const response = await fetch(`${gatewayApiBase()}/users/${userId}/branches`, {
        credentials: 'include',
      });
      if (!response.ok) {
        if (!cancelled) setAssignments([]);
        return;
      }
      const payload = await readJson(response);
      if (!cancelled) setAssignments(toArray<UserBranchAssignment>(payload));
    };
    void loadAssignments();
    return () => {
      cancelled = true;
    };
  }, [currentUserId]);

  useEffect(() => {
    let cancelled = false;
    const loadPrimaryBranchName = async () => {
      if (!primaryBranchId) {
        if (!cancelled) setPrimaryBranchName('');
        return;
      }
      const response = await fetch(`${gatewayApiBase()}/branch/me`, {
        credentials: 'include',
      });
      if (!response.ok) {
        if (!cancelled) setPrimaryBranchName(`Filial #${primaryBranchId}`);
        return;
      }
      const payload = await readJson(response);
      const item = toObject<BranchDetail>(payload);
      if (!cancelled) {
        setPrimaryBranchName(item?.name?.trim() || `Filial #${primaryBranchId}`);
      }
    };
    void loadPrimaryBranchName();
    return () => {
      cancelled = true;
    };
  }, [primaryBranchId]);

  return {
    assignments,
    isBranchUser,
    primaryBranchId,
    primaryBranchName,
  };
}
