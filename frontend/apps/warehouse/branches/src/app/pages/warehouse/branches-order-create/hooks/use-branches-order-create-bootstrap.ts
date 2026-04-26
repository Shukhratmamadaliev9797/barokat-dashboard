import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';
import {
  fetchBranchReplenishmentRequestById,
  fetchBranches,
  type BranchItem,
} from '../../../../services/branches.api';
import {
  fetchCurrentUserLabel,
  fetchUserDisplayLabel,
  fetchVariantPrefill,
} from '../../branches-order-details/api';
import type { EditableOrderLine } from '../../branches-order-details/types';

type UseBranchesOrderCreateBootstrapParams = {
  isEditMode: boolean;
  editRequestId: number | null;
  onError: (message: string) => void;
};

type UseBranchesOrderCreateBootstrapResult = {
  branches: BranchItem[];
  userLabel: string;
  selectedBranchId: string;
  setSelectedBranchId: (value: string) => void;
  editableItems: EditableOrderLine[];
  setEditableItems: Dispatch<SetStateAction<EditableOrderLine[]>>;
  prefillLoading: boolean;
  editOriginalStatus: string | null;
  sourceWarehouseId: number;
};

export function useBranchesOrderCreateBootstrap({
  isEditMode,
  editRequestId,
  onError,
}: UseBranchesOrderCreateBootstrapParams): UseBranchesOrderCreateBootstrapResult {
  const [branches, setBranches] = useState<BranchItem[]>([]);
  const [userLabel, setUserLabel] = useState('-');
  const [selectedBranchId, setSelectedBranchId] = useState('');
  const [editableItems, setEditableItems] = useState<EditableOrderLine[]>([]);
  const [prefillLoading, setPrefillLoading] = useState(false);
  const [editOriginalStatus, setEditOriginalStatus] = useState<string | null>(null);
  const [sourceWarehouseId, setSourceWarehouseId] = useState(1);

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      try {
        const [rows, currentUser] = await Promise.all([
          fetchBranches(),
          fetchCurrentUserLabel(),
        ]);
        if (cancelled) return;
        setBranches(rows);
        setUserLabel(currentUser);
      } catch {
        if (!cancelled) onError("Filiallar ro'yxatini yuklab bo'lmadi");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [onError]);

  useEffect(() => {
    if (!isEditMode || !editRequestId) return;
    let cancelled = false;

    void (async () => {
      setPrefillLoading(true);
      try {
        const request = await fetchBranchReplenishmentRequestById(editRequestId);
        if (!request) throw new Error("So'rov topilmadi");
        if (request.status !== 'submitted' && request.status !== 'approved') {
          throw new Error("Faqat \"So'rovlar\" yoki \"Tasdiqlangan\" holatdagi buyurtma tahrirlanadi");
        }

        const requestedBy = await fetchUserDisplayLabel(request.requestedByUserId);
        const rows = await Promise.all(
          (request.lines ?? []).map(async (line, index) => {
            const variant = await fetchVariantPrefill(Number(line.bookVariantId));
            const qty = Number(line.requestedQuantity ?? 0);
            const unitPrice = Number(line.transferUnitPrice ?? variant.salePrice ?? 0);

            return {
              id: index + 1,
              productCode: String(line.bookVariantId),
              productName: variant.productName || `Variant #${line.bookVariantId}`,
              quantity: String(Math.max(1, qty || 1)),
              salePrice: String(Math.max(0, unitPrice || 0)),
              sourceStock: '',
            } satisfies EditableOrderLine;
          }),
        );

        if (cancelled) return;
        setSelectedBranchId(String(request.branchId));
        setEditOriginalStatus(request.status);
        setSourceWarehouseId(
          Number.isInteger(Number(request.sourceWarehouseId))
            ? Number(request.sourceWarehouseId)
            : 1,
        );
        setEditableItems(rows);
        setUserLabel(requestedBy || '-');
      } catch (errorValue) {
        if (!cancelled) {
          onError(
            errorValue instanceof Error
              ? errorValue.message
              : "So'rovni yuklab bo'lmadi",
          );
        }
      } finally {
        if (!cancelled) setPrefillLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [editRequestId, isEditMode, onError]);

  return {
    branches,
    userLabel,
    selectedBranchId,
    setSelectedBranchId,
    editableItems,
    setEditableItems,
    prefillLoading,
    editOriginalStatus,
    sourceWarehouseId,
  };
}
