import type { RefundFilterTab } from '../types/online-refunds.types';

export const REFUND_TABS: Array<{ key: RefundFilterTab; label: string }> = [
  { key: 'requested', label: "So'rov" },
  { key: 'approved', label: 'Tasdiqlash' },
  { key: 'received', label: "Mahsulot qaytarib olindi" },
  { key: 'paid', label: "To'landi" },
  { key: 'cancelled', label: 'Bekor qilingan' },
];
