import { useEffect, useState } from 'react';
import { fetchCurrentUserLabel } from '../api';

export function useOrderDetailsCurrentUserLabel() {
  const [currentUserLabel, setCurrentUserLabel] = useState('-');

  useEffect(() => {
    let mounted = true;
    void (async () => {
      const label = await fetchCurrentUserLabel();
      if (mounted) setCurrentUserLabel(label);
    })();

    return () => {
      mounted = false;
    };
  }, []);

  return currentUserLabel;
}
