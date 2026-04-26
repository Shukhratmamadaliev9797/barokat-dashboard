import type { OrderStatusFilterTab } from '../types/online-orders.types';

export const REGION_DISTRICTS: Record<string, string[]> = {
  'Toshkent shahri': ['Yunusobod', 'Chilonzor', 'Olmazor', 'Mirobod'],
  'Toshkent viloyati': ['Chirchiq', 'Olmaliq', 'Angren', 'Bekobod'],
  Samarqand: ['Samarqand shahri', 'Urgut', 'Pastdargom', 'Jomboy'],
  Fargona: ['Fargona shahri', 'Kokand', 'Margilon', 'Rishton'],
  Andijon: ['Andijon shahri', 'Asaka', 'Shahrixon', 'Baliqchi'],
};

export const ORDER_TABS: Array<{ key: OrderStatusFilterTab; label: string }> = [
  { key: 'paid', label: "To'langan" },
  { key: 'delivered', label: 'Yetkazilgan' },
  { key: 'returned', label: 'Qaytarilgan' },
  { key: 'failed', label: 'Muvaffaqiyatsiz' },
  { key: 'cancelled', label: 'Bekor qilingan' },
];
