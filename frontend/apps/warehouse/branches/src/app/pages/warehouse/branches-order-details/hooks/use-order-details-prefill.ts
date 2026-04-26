import { useEffect, useState, type Dispatch, type SetStateAction } from 'react';
import {
  fetchBranchById,
  fetchBranchReplenishmentRequestById,
  type BranchRequestStatus,
} from '../../../../services/branches.api';
import {
  createNewOrderTemplate,
  type OnlineOrderRow,
} from '../../branches-orders/data';
import { fetchUserDisplayLabel, fetchVariantPrefill } from '../api';
import { requestStatusLabel, requestStatusToOrderTab } from '../constants';
import { buildBranchAddress, normalizeRequestNumber } from '../utils';

type UseOrderDetailsPrefillParams = {
  activeRequestId: number | null;
  branchIdFromQuery: number | null;
  currentUserLabel: string;
};

type UseOrderDetailsPrefillResult = {
  prefillOrder: OnlineOrderRow | null;
  setPrefillOrder: Dispatch<SetStateAction<OnlineOrderRow | null>>;
  prefillLoading: boolean;
  prefillError: string;
  requestNumber: string;
  requestTypeLabel: string;
  sourceWarehouseId: number | null;
  requestedByLabel: string;
  requestStatus: BranchRequestStatus;
  setRequestStatus: Dispatch<SetStateAction<BranchRequestStatus>>;
  setStatusError: Dispatch<SetStateAction<string>>;
  setStatusUpdating: Dispatch<SetStateAction<boolean>>;
  retryLoad: () => void;
};

export function useOrderDetailsPrefill({
  activeRequestId,
  branchIdFromQuery,
  currentUserLabel,
}: UseOrderDetailsPrefillParams): UseOrderDetailsPrefillResult {
  const [prefillOrder, setPrefillOrder] = useState<OnlineOrderRow | null>(null);
  const [requestNumber, setRequestNumber] = useState('');
  const [requestTypeLabel, setRequestTypeLabel] = useState('-');
  const [sourceWarehouseId, setSourceWarehouseId] = useState<number | null>(null);
  const [requestedByLabel, setRequestedByLabel] = useState('-');
  const [prefillLoading, setPrefillLoading] = useState(false);
  const [prefillError, setPrefillError] = useState('');
  const [requestStatus, setRequestStatus] = useState<BranchRequestStatus>('submitted');
  const [reloadTick, setReloadTick] = useState(0);
  const [, setStatusUpdating] = useState(false);
  const [, setStatusError] = useState('');

  useEffect(() => {
    if (!activeRequestId) {
      setPrefillOrder(null);
      setPrefillError('');
      setPrefillLoading(false);
      setRequestNumber('');
      setRequestTypeLabel('-');
      setSourceWarehouseId(null);
      setRequestedByLabel('-');
      setRequestStatus('submitted');
      setStatusUpdating(false);
      setStatusError('');
      return;
    }

    let mounted = true;
    void (async () => {
      setPrefillLoading(true);
      setPrefillError('');
      setStatusError('');
      try {
        const request = await fetchBranchReplenishmentRequestById(activeRequestId);
        if (!mounted || !request) {
          if (mounted) setPrefillError("Buyurtma uchun ma'lumot topilmadi");
          return;
        }

        setRequestStatus(request.status);
        setRequestNumber(normalizeRequestNumber(request.requestNumber, request.id));
        setRequestTypeLabel(
          request.originType === 'warehouse_direct_sale'
            ? "Ombor to'g'ridan to'g'ri"
            : 'Branch so\'rovi',
        );
        setSourceWarehouseId(request.sourceWarehouseId ?? null);

        const requesterLabel = await fetchUserDisplayLabel(request.requestedByUserId);
        if (!mounted) return;
        setRequestedByLabel(requesterLabel);

        const targetBranchId = request.branchId || branchIdFromQuery;
        let customerName = targetBranchId ? `Filial #${targetBranchId}` : '-';
        let customerPhone = '';
        let customerAddress = '-';

        if (targetBranchId) {
          try {
            const branch = await fetchBranchById(targetBranchId);
            customerName = branch?.name?.trim() || customerName;
            customerPhone = branch?.phoneNumber?.trim() || '';
            customerAddress = buildBranchAddress(branch);
          } catch {}
        }

        const lineItems = await Promise.all(
          (request.lines ?? []).map(async (line, index) => {
            const variant = await fetchVariantPrefill(line.bookVariantId);
            const lineQuantity =
              Number(line.fulfilledQuantity ?? line.approvedQuantity ?? line.requestedQuantity) || 0;
            const snapshotSalePrice = Number(line.transferUnitPrice ?? 0);
            const lineSalePrice =
              Number.isFinite(snapshotSalePrice) && snapshotSalePrice > 0
                ? snapshotSalePrice
                : variant.salePrice;

            return {
              id: index + 1,
              productCode: variant.productCode,
              productName: variant.productName,
              quantity: lineQuantity,
              salePrice: lineSalePrice,
            };
          }),
        );

        const totalAmount = lineItems.reduce(
          (sum, line) => sum + Number(line.quantity || 0) * Number(line.salePrice || 0),
          0,
        );
        if (!mounted) return;

        setPrefillOrder({
          ...createNewOrderTemplate(),
          id: request.id,
          documentNumber: normalizeRequestNumber(request.requestNumber, request.id),
          createdAt: request.requestedAt || new Date().toISOString(),
          customer: customerName,
          phone: customerPhone,
          address: customerAddress,
          status: requestStatusToOrderTab(request.status),
          warehouse:
            request.sourceWarehouseId === 1
              ? 'Asosiy ombor'
              : `Ombor #${request.sourceWarehouseId}`,
          operator: requesterLabel || currentUserLabel,
          orderType: requestStatusLabel(request.status),
          totalAmount,
          paidAmount: totalAmount,
          comment: request.notes?.trim() || '',
          items: lineItems,
        });
      } catch {
        if (mounted) setPrefillError("Buyurtma ma'lumotlarini yuklab bo'lmadi");
      } finally {
        if (mounted) setPrefillLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [activeRequestId, branchIdFromQuery, currentUserLabel, reloadTick]);

  return {
    prefillOrder,
    setPrefillOrder,
    prefillLoading,
    prefillError,
    requestNumber,
    requestTypeLabel,
    sourceWarehouseId,
    requestedByLabel,
    requestStatus,
    setRequestStatus,
    setStatusError,
    setStatusUpdating,
    retryLoad: () => setReloadTick((prev) => prev + 1),
  };
}
