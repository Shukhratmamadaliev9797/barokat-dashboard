import { formatUzsInput, formatUsdInput } from '@frontend-nx2/ui';
import type {
  ClientItem,
  CustomerRefundItem,
} from '../../../services/clients.api';

export type CustomerRefundRow = {
  id: number;
  clientId: number;
  paymentType: 'SOM' | 'DOLLAR' | 'KARTA';
  refundDate: string;
  createdByUser: string;
  date: string;
  documentNumber: string;
  clientName: string;
  phone: string;
  amount: number;
  currency: string;
  note: string;
};

export type PaymentTypeValue = 'som' | 'dollar' | 'karta';

export function formatCustomerAmountInput(
  raw: string,
  paymentType: PaymentTypeValue,
): string {
  if (paymentType === 'dollar') return formatUsdInput(raw, 2);
  return formatUzsInput(raw, 2);
}

export function mapCustomerRefundItemToRow(
  item: CustomerRefundItem,
  clients: ClientItem[],
  selectedClient?: ClientItem,
): CustomerRefundRow {
  const client =
    selectedClient ??
    clients.find(
      (clientItem) => Number(clientItem.id) === Number(item.clientId),
    );
  const phone = String(client?.telephone ?? client?.telephone2 ?? '').trim();
  const currency =
    item.paymentType === 'DOLLAR'
      ? 'USD'
      : item.paymentType === 'KARTA'
        ? 'KARTA'
        : "SO'M";
  return {
    id: Number(item.id),
    clientId: Number(item.clientId ?? 0),
    paymentType: item.paymentType ?? 'SOM',
    refundDate: String(item.refundDate ?? ''),
    createdByUser: String(item.createdByUser ?? '').trim(),
    date: item.refundDate
      ? new Date(item.refundDate).toLocaleString('ru-RU')
      : '-',
    documentNumber: String(item.documentNumber ?? ''),
    clientName:
      String(item.clientName ?? '').trim() ||
      [client?.name ?? '', client?.surname ?? ''].join(' ').trim() ||
      '-',
    phone: phone || '-',
    amount: Number(item.customerAmount ?? 0),
    currency,
    note: String(item.notes ?? '').trim(),
  };
}
