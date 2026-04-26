import { CustomerRefund } from '../entities/customer-refund.entity';
import {
  CustomerRefundListItemDto,
  CustomerRefundResponseDto,
} from '../dto/customer-refund-response.dto';

type WithClientName = CustomerRefund & { clientName?: string };

export function toCustomerRefundResponse(
  item: WithClientName,
): CustomerRefundResponseDto {
  return {
    id: item.id,
    documentNumber: item.documentNumber,
    clientId: item.clientId,
    clientName: item.clientName,
    warehouseName: item.warehouseName,
    paymentType: item.paymentType,
    refundDate: item.refundDate,
    dueDate: item.dueDate,
    exchangeRate: item.exchangeRate,
    customerAmount: item.customerAmount,
    cashAmount: item.cashAmount,
    status: item.status,
    notes: item.notes,
    createdByUser: item.createdByUser,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}

export function toCustomerRefundListItem(
  item: WithClientName,
): CustomerRefundListItemDto {
  return {
    id: item.id,
    documentNumber: item.documentNumber,
    clientId: item.clientId,
    clientName: item.clientName,
    paymentType: item.paymentType,
    refundDate: item.refundDate,
    customerAmount: item.customerAmount,
    status: item.status,
    createdAt: item.createdAt,
  };
}
