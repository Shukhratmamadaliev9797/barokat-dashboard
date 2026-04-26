import type {
  OnlineRefundRow,
  RefundStatus,
} from '../types/online-refunds.types';

type BackendOrder = {
  id: number;
  orderNumber?: string;
  customerName?: string;
  phone?: string | null;
  region?: string | null;
  district?: string | null;
  status?: string;
  paymentProvider?: string | null;
  total?: number;
};

type BackendRefund = {
  id: number;
  orderId: number;
  amount?: number;
  status?: RefundStatus;
  reason?: string | null;
  createdAt?: string;
  processedAt?: string | null;
  failedAt?: string | null;
  failureReason?: string | null;
};

function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

function toArray<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === 'object') {
    const data = (payload as { data?: unknown }).data;
    if (Array.isArray(data)) return data as T[];
    const results = (payload as { results?: unknown }).results;
    if (Array.isArray(results)) return results as T[];
  }
  return [];
}

function toNumber(value: unknown): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
}

function mapStatus(value: unknown): RefundStatus {
  if (value === 'processing') return 'requested';
  if (value === 'succeeded') return 'approved';
  if (value === 'failed') return 'cancelled';
  if (value === 'received') return 'received';
  if (value === 'paid') return 'paid';
  if (value === 'approved') return 'approved';
  if (value === 'cancelled') return 'cancelled';
  return 'requested';
}

export async function fetchOnlineRefundRows(): Promise<OnlineRefundRow[]> {
  const ordersResponse = await fetch(`${gatewayApiBase()}/online-orders?page=1&limit=100`, {
    credentials: 'include',
  });
  if (!ordersResponse.ok) throw new Error(`HTTP ${ordersResponse.status}`);

  const ordersPayload = await ordersResponse.json().catch(() => null);
  const orders = toArray<BackendOrder>(ordersPayload);

  const refundResults = await Promise.allSettled(
    orders.map(async (order) => {
      const response = await fetch(
        `${gatewayApiBase()}/online-orders/${order.id}/refunds`,
        { credentials: 'include' },
      );
      if (!response.ok) return [] as BackendRefund[];
      const payload = await response.json().catch(() => null);
      return toArray<BackendRefund>(payload);
    }),
  );

  const mappedRows: OnlineRefundRow[] = [];
  orders.forEach((order, index) => {
    const refunds =
      refundResults[index]?.status === 'fulfilled'
        ? refundResults[index].value
        : [];
    refunds.forEach((refund) => {
      mappedRows.push({
        refundId: Number(refund.id),
        orderId: Number(order.id),
        orderNumber: order.orderNumber?.trim() || String(order.id),
        customerName: order.customerName?.trim() || '-',
        phone: order.phone?.trim() || '-',
        region: order.region?.trim() || '',
        district: order.district?.trim() || '',
        orderStatus: order.status?.trim() || '-',
        paymentProvider: order.paymentProvider?.trim() || '-',
        orderTotal: toNumber(order.total),
        refundAmount: toNumber(refund.amount),
        refundStatus: mapStatus(refund.status),
        reason: refund.reason?.trim() || '',
        createdAt: refund.createdAt || new Date().toISOString(),
        processedAt: refund.processedAt || null,
        failedAt: refund.failedAt || null,
        failureReason: refund.failureReason || null,
      });
    });
  });

  mappedRows.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
  return mappedRows;
}

export async function processOnlineRefundRow(
  row: OnlineRefundRow,
  targetStatus: RefundStatus,
): Promise<void> {
  const response = await fetch(
    `${gatewayApiBase()}/online-orders/${row.orderId}/refunds/${row.refundId}/process`,
    {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        provider: row.paymentProvider || 'manual',
        targetStatus,
      }),
    },
  );
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
}
