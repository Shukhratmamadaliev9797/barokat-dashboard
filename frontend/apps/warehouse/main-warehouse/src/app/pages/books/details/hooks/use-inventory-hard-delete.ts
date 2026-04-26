import { useState } from 'react';
import { checkVariantHardDelete, hardDeleteInventoryVariant } from '../../services/inventory-data.api';
import { simplifyHardDeleteReasons } from '../utils/inventory-detail-format.utils';

type Params = {
  t: (key: string) => string;
  toast: { error: (message: string) => void; success: (message: string) => void };
  onDeleted: () => void;
};

export function useInventoryHardDelete({ t, toast, onDeleted }: Params) {
  const [hardDeleteTargetId, setHardDeleteTargetId] = useState<number | null>(null);
  const [isHardDeleting, setIsHardDeleting] = useState(false);
  const [hardDeleteBlockedReasons, setHardDeleteBlockedReasons] = useState<string[]>([]);

  const requestHardDelete = async (id: number) => {
    const status = await checkVariantHardDelete(id);
    if (!status) {
      toast.error("O'chirishni tekshirib bo'lmadi");
      return;
    }
    if (!status.canDelete) {
      setHardDeleteBlockedReasons(simplifyHardDeleteReasons(status.reasons));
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
      setHardDeleteBlockedReasons(simplifyHardDeleteReasons(status.reasons));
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
    onDeleted();
  };

  return {
    hardDeleteTargetId,
    setHardDeleteTargetId,
    isHardDeleting,
    hardDeleteBlockedReasons,
    setHardDeleteBlockedReasons,
    requestHardDelete,
    confirmHardDelete,
    deleteTitle: "O'chirish",
    deleteText: "Bu amal qaytarilmaydi. Mahsulot butunlay o'chiriladi.",
    blockedTitle: "O'chirib bo'lmaydi",
    blockedMessage: "Bu mahsulotni hozircha o'chirib bo'lmaydi. Sababi:",
    cancelLabel: t('common.cancel'),
    loadingLabel: t('common.loading'),
  };
}
