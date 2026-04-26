import { CustomerPayment } from '../entities/customer-payment.entity';
import {
  CustomerPaymentListItemDto,
  CustomerPaymentResponseDto,
} from '../dto/customer-payment-response.dto';

type WithClientName = CustomerPayment & {
  clientName?: string;
  clientPhone?: string;
};

export function toCustomerPaymentResponse(
  item: WithClientName,
): CustomerPaymentResponseDto {
  return {
    id: item.id,
    documentNumber: item.documentNumber,
    clientId: item.clientId,
    clientName: item.clientName,
    warehouseName: item.warehouseName,
    paymentType: item.paymentType,
    paymentDate: item.paymentDate,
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

export function toCustomerPaymentListItem(
  item: WithClientName,
): CustomerPaymentListItemDto {
  return {
    id: item.id,
    documentNumber: item.documentNumber,
    clientId: item.clientId,
    clientName: item.clientName,
    clientPhone: item.clientPhone,
    paymentType: item.paymentType,
    paymentDate: item.paymentDate,
    customerAmount: item.customerAmount,
    status: item.status,
    createdByUser: item.createdByUser,
    createdAt: item.createdAt,
  };
}
