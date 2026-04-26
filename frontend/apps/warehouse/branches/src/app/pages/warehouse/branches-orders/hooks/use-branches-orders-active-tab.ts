import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { OrderStatusTab } from '../data';

export function useBranchesOrdersActiveTab() {
  const [searchParams, setSearchParams] = useSearchParams();

  const activeTab = useMemo<OrderStatusTab>(() => {
    const tab = searchParams.get('tab');
    return tab === 'tasdiqlangan' ||
      tab === 'yetkazilgan' ||
      tab === 'rad-etilgan' ||
      tab === 'bekor-qilingan'
      ? tab
      : 'sorovlar';
  }, [searchParams]);

  const setActiveTab = (tab: OrderStatusTab) => {
    const next = new URLSearchParams(searchParams);
    next.set('tab', tab);
    setSearchParams(next);
  };

  return {
    activeTab,
    setActiveTab,
  };
}
