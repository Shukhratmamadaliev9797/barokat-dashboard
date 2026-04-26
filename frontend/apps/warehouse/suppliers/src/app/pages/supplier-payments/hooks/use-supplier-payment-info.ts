import { useMemo } from 'react';

export function useSupplierPaymentInfo(currentUser: unknown) {
  const currentDate = useMemo(() => new Date().toLocaleString('ru-RU'), []);

  const currentUserName = useMemo(() => {
    const user = currentUser as any;
    const fullName = [user?.name, user?.surname]
      .map((item: unknown) => String(item ?? '').trim())
      .filter(Boolean)
      .join(' ');
    if (fullName) return fullName;
    return String(user?.username ?? '').trim() || 'Aniqlanmagan';
  }, [currentUser]);

  const warehouseName = useMemo(() => {
    const user = currentUser as any;
    const candidates = [
      user?.warehouseName,
      user?.warehouse?.name,
      user?.branchName,
      user?.branch?.name,
      user?.buildingName,
      user?.building?.name,
    ];
    const matched = candidates
      .map((item) => String(item ?? '').trim())
      .find(Boolean);
    return matched || 'Asosiy ombor';
  }, [currentUser]);

  return { currentDate, currentUserName, warehouseName };
}
