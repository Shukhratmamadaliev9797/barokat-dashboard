import { useEffect, useState } from 'react';
import { fetchRoles, type SystemRole } from '../../../services/system-access.api';

export function useUserCreateRoles(onError: () => void) {
  const [roles, setRoles] = useState<SystemRole[]>([]);

  useEffect(() => {
    let cancelled = false;

    const loadRoles = async () => {
      try {
        const roleRows = await fetchRoles();
        if (cancelled) return;
        setRoles(roleRows);
      } catch {
        if (cancelled) return;
        onError();
      }
    };

    void loadRoles();
    return () => {
      cancelled = true;
    };
  }, [onError]);

  return { roles };
}
