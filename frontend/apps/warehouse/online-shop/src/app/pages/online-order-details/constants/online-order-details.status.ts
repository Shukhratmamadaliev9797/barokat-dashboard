import type { CSSProperties } from 'react';
import type { OnlineOrderRow } from '../../online-orders/types/online-orders.types';
import type { RefundStatus } from '../types/online-order-details.types';

export function statusLabel(status: OnlineOrderRow['status']): string {
  if (status === 'bekor-qilingan') return 'Bekor qilingan';
  if (status === 'muvaffaqiyatsiz') return 'Muvaffaqiyatsiz';
  if (status === 'qaytarilgan') return 'Qaytarilgan';
  if (status === 'yetkazildi') return 'Yetkazildi';
  if (status === 'sotilgan') return "To'langan";
  return 'Yangi';
}

export function statusBadgeStyle(
  status: OnlineOrderRow['status'],
): CSSProperties {
  if (status === 'sotilgan') {
    return {
      borderColor: '#22c55e',
      backgroundColor: '#dcfce7',
      color: '#166534',
    };
  }
  if (status === 'yetkazildi') {
    return {
      borderColor: '#14b8a6',
      backgroundColor: '#ccfbf1',
      color: '#115e59',
    };
  }
  if (status === 'qaytarilgan') {
    return {
      borderColor: '#3b82f6',
      backgroundColor: '#dbeafe',
      color: '#1d4ed8',
    };
  }
  if (status === 'muvaffaqiyatsiz') {
    return {
      borderColor: '#f97316',
      backgroundColor: '#ffedd5',
      color: '#9a3412',
    };
  }
  if (status === 'bekor-qilingan') {
    return {
      borderColor: '#ef4444',
      backgroundColor: '#fee2e2',
      color: '#991b1b',
    };
  }
  return {
    borderColor: '#94a3b8',
    backgroundColor: '#f1f5f9',
    color: '#334155',
  };
}

export function refundStatusLabel(status: RefundStatus): string {
  if (status === 'paid') return "Qaytarish: To'landi";
  if (status === 'received') return "Qaytarish: Mahsulot qaytarib olindi";
  if (status === 'approved') return 'Qaytarish: Tasdiqlangan';
  if (status === 'cancelled') return 'Qaytarish: Bekor qilingan';
  return "Qaytarish: So'rov qilingan";
}

export function refundStatusBadgeStyle(status: RefundStatus): CSSProperties {
  if (status === 'paid') {
    return {
      borderColor: '#16a34a',
      backgroundColor: '#dcfce7',
      color: '#166534',
    };
  }
  if (status === 'received') {
    return {
      borderColor: '#3b82f6',
      backgroundColor: '#dbeafe',
      color: '#1d4ed8',
    };
  }
  if (status === 'approved') {
    return {
      borderColor: '#22c55e',
      backgroundColor: '#dcfce7',
      color: '#166534',
    };
  }
  if (status === 'cancelled') {
    return {
      borderColor: '#ef4444',
      backgroundColor: '#fee2e2',
      color: '#991b1b',
    };
  }
  return {
    borderColor: '#f59e0b',
    backgroundColor: '#fef3c7',
    color: '#92400e',
  };
}
