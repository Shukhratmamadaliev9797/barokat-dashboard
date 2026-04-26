import { CashFlowDocument } from '../entities/cash-flow-document.entity';
import { CashFlowLine } from '../entities/cash-flow-line.entity';
import {
  CashFlowLineResponseDto,
  CashFlowListResponseDto,
  CashFlowResponseDto,
} from '../dto/cash-flow-response.dto';

export function toCashFlowLineResponse(
  line: CashFlowLine,
): CashFlowLineResponseDto {
  return {
    id: line.id,
    action: line.action,
    paymentMethod: line.paymentMethod,
    flowType: line.flowType,
    amount: line.amount,
    currency: line.currency,
    exchangeRate: line.exchangeRate,
    amountInUzs: line.amountInUzs,
    note: line.note ?? null,
  };
}

export function toCashFlowResponse(doc: CashFlowDocument): CashFlowResponseDto {
  return {
    id: doc.id,
    documentNumber: doc.documentNumber,
    documentDate: doc.documentDate,
    status: doc.status,
    financialAccountId: doc.financialAccountId,
    branchId: doc.branchId ?? null,
    totalInUzs: doc.totalInUzs,
    totalOutUzs: doc.totalOutUzs,
    usdRateSnapshot: doc.usdRateSnapshot ?? null,
    confirmedBy: doc.confirmedBy ?? null,
    notes: doc.notes ?? null,
    lines: (doc.lines ?? []).map((line) => toCashFlowLineResponse(line)),
  };
}

export function toCashFlowListResponse(
  items: CashFlowDocument[],
  count: number,
  page: number,
  limit: number,
): CashFlowListResponseDto {
  return {
    count,
    results: items.map((item) => toCashFlowResponse(item)),
    page,
    limit,
    totalPages: Math.ceil(count / limit) || 1,
  };
}
