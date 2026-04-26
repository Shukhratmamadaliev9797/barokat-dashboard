import type { OrderStatusTab } from './types';

export const REGION_DISTRICTS: Record<string, string[]> = {
  'Toshkent shahri': ['Yunusobod', 'Chilonzor', 'Olmazor', 'Mirobod'],
  'Toshkent viloyati': ['Chirchiq', 'Olmaliq', 'Angren', 'Bekobod'],
  Samarqand: ['Samarqand shahri', 'Urgut', 'Pastdargom', 'Jomboy'],
  Fargona: ['Fargona shahri', 'Kokand', 'Margilon', 'Rishton'],
  Andijon: ['Andijon shahri', 'Asaka', 'Shahrixon', 'Baliqchi'],
};

export const ORDER_TABS: Array<{ key: OrderStatusTab; label: string }> = [
  { key: 'sorovlar', label: "So'rovlar" },
  { key: 'tasdiqlangan', label: 'Tasdiqlangan' },
  { key: 'yetkazilgan', label: 'Yetkazilgan' },
  { key: 'rad-etilgan', label: 'Rad etilgan' },
  { key: 'bekor-qilingan', label: 'Bekor qilingan' },
];
