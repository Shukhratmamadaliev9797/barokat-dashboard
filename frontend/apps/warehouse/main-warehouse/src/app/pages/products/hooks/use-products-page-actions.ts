import { useMemo, useState } from 'react';
import type { InventoryListRow } from '../../books/services/inventory-data.api';
import {
  checkVariantHardDelete,
  hardDeleteInventoryVariant,
  updateVariantHideFromWebApp,
} from '../../books/services/inventory-data.api';
import { mapShortHardDeleteBlockedReasons } from '../utils/products-delete-reasons.utils';

type Params = {
  rows: InventoryListRow[];
  setRows: React.Dispatch<React.SetStateAction<InventoryListRow[]>>;
  reload: () => Promise<void>;
  toast: { error: (message: string) => void; success: (message: string) => void };
};

export function useProductsPageActions({ rows, setRows, reload, toast }: Params) {
  const [hardDeleteTargetId, setHardDeleteTargetId] = useState<number | null>(null);
  const [isHardDeleting, setIsHardDeleting] = useState(false);
  const [hardDeleteBlockedReasons, setHardDeleteBlockedReasons] = useState<string[]>([]);

  const shortHardDeleteBlockedReasons = useMemo(
    () => mapShortHardDeleteBlockedReasons(hardDeleteBlockedReasons ?? []),
    [hardDeleteBlockedReasons],
  );

  const openHardDeleteCheck = async (id: number) => {
    const status = await checkVariantHardDelete(id);
    if (!status) {
      toast.error("O'chirishni tekshirib bo'lmadi");
      return;
    }
    if (!status.canDelete) {
      setHardDeleteBlockedReasons(
        status.reasons?.length ? status.reasons : ["Bu tovarga bog'langan ma'lumotlar bor."],
      );
      return;
    }
    setHardDeleteTargetId(id);
  };

  const confirmHardDelete = async () => {
    if (hardDeleteTargetId === null) return;
    setIsHardDeleting(true);

    const status = await checkVariantHardDelete(hardDeleteTargetId);
    if (!status) {
      setIsHardDeleting(false);
      toast.error("O'chirishni tekshirib bo'lmadi");
      return;
    }
    if (!status.canDelete) {
      setIsHardDeleting(false);
      setHardDeleteTargetId(null);
      setHardDeleteBlockedReasons(
        status.reasons?.length ? status.reasons : ["Bu tovarga bog'langan ma'lumotlar bor."],
      );
      return;
    }

    const ok = await hardDeleteInventoryVariant(hardDeleteTargetId);
    setIsHardDeleting(false);
    if (!ok) {
      toast.error("O'chirib bo'lmadi");
      return;
    }

    setHardDeleteTargetId(null);
    toast.success("Muvaffaqiyatli o'chirildi");
    await reload();
  };

  const toggleHideFromWebApp = async (id: number, checked: boolean) => {
    const previousRows = rows;
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, hideFromWebApp: checked } : row)),
    );
    const ok = await updateVariantHideFromWebApp(id, checked);
    if (!ok) {
      setRows(previousRows);
      toast.error("Saqlab bo'lmadi");
      return;
    }
    toast.success('Saqlandi');
  };

  return {
    hardDeleteTargetId,
    setHardDeleteTargetId,
    isHardDeleting,
    hardDeleteBlockedReasons,
    setHardDeleteBlockedReasons,
    shortHardDeleteBlockedReasons,
    openHardDeleteCheck,
    confirmHardDelete,
    toggleHideFromWebApp,
  };
}
