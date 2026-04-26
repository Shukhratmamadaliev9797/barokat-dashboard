export const CASH_FLOW_STATUSES = ['confirmed', 'cancelled'] as const;
export const CASH_FLOW_LINE_FLOW_TYPES = ['KIRIM', 'CHIQIM'] as const;

export type CashFlowStatus = (typeof CASH_FLOW_STATUSES)[number];
export type CashFlowLineFlowType = (typeof CASH_FLOW_LINE_FLOW_TYPES)[number];
