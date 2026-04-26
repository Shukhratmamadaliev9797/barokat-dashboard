import type { PosNumpadKey } from '../types';

export const POS_NUMPAD_KEYS: PosNumpadKey[] = [
  { label: '7', action: '7' },
  { label: '8', action: '8' },
  { label: '9', action: '9' },
  { label: '4', action: '4' },
  { label: '5', action: '5' },
  { label: '6', action: '6' },
  { label: '1', action: '1' },
  { label: '2', action: '2' },
  { label: '3', action: '3' },
  { label: '0', action: '0' },
  { label: '.', action: '.' },
  { label: '00', action: '00' },
];

export type SalesWindowActionConfig = {
  key: string;
  label: string;
  icon?:
    | 'customer'
    | 'discount'
    | 'currency'
    | 'wholesale'
    | 'check'
    | 'noCheck'
    | 'clear'
    | 'cash'
    | 'terminal'
    | 'archive'
    | 'unarchive'
    | 'history'
    | 'return'
    | 'default';
  variant?: 'default' | 'finish';
  fullWidth?: boolean;
};

export const ACTIONS: SalesWindowActionConfig[] = [
  { key: 'customer', label: 'Haridor', icon: 'customer' },
  { key: 'discount', label: 'Chegirma', icon: 'discount' },
  { key: 'supplier-payment', label: "Taminotchiga to'lov", icon: 'cash' },
  { key: 'customer-payment', label: "Xaridor to'lovi", icon: 'cash' },
  { key: 'currency', label: 'Valyuta', icon: 'currency' },
  { key: 'archive', label: 'Arxivlash', icon: 'archive' },
  { key: 'unarchive', label: 'Arxivdan chiqarish', icon: 'unarchive' },
  { key: 'sales-history', label: 'Savdo tarixi', icon: 'history' },
  { key: 'print-check', label: 'Check chiqarish', icon: 'check' },
  { key: 'clear', label: 'Tozalash', icon: 'clear' },
  { key: 'return', label: 'Qaytarish', icon: 'return' },
  { key: 'wholesale-price', label: 'Ulgurchi narx', icon: 'wholesale' },
  { key: 'check', label: 'Chek', icon: 'check' },
  { key: 'no-check', label: 'Cheksiz', icon: 'noCheck' },
  { key: 'cash', label: 'Naqd', icon: 'cash' },
  { key: 'terminal', label: 'Terminal', icon: 'terminal' },
  {
    key: 'finish',
    label: 'Savdoni tugatish',
    icon: 'check',
    variant: 'finish',
    fullWidth: true,
  },
];

export const LAST_ARCHIVED_SALE_STORAGE_KEY = 'pos-last-archived-sale';
