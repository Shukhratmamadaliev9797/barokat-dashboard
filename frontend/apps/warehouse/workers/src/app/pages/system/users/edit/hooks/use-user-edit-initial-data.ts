import { useEffect, useState } from 'react';
import type { UseFormReturn } from 'react-hook-form';
import {
  fetchRoles,
  fetchUser,
  type SystemRole,
} from '../../../services/system-access.api';
import type { SystemUserEditFormValues } from '../types';
import { mapUserToEditFormValues } from '../utils/user-edit-form.utils';

type UseUserEditInitialDataOptions = {
  userId: number | null;
  methods: UseFormReturn<SystemUserEditFormValues>;
  onNotFound: () => void;
  onError: () => void;
};

export function useUserEditInitialData({
  userId,
  methods,
  onNotFound,
  onError,
}: UseUserEditInitialDataOptions) {
  const [roles, setRoles] = useState<SystemRole[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      onNotFound();
      return;
    }

    let cancelled = false;

    const load = async () => {
      setLoading(true);
      try {
        const [user, roleRows] = await Promise.all([fetchUser(userId), fetchRoles()]);
        if (cancelled) return;

        setRoles(roleRows);

        if (!user) {
          onNotFound();
          return;
        }

        methods.reset(mapUserToEditFormValues(user));
      } catch {
        if (cancelled) return;
        onError();
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [methods, onError, onNotFound, userId]);

  return {
    roles,
    loading,
  };
}
