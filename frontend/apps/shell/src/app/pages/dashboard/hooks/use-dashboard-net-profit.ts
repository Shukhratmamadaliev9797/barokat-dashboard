import { useEffect, useMemo, useState } from 'react';

type Mode = 'daily' | 'weekly' | 'monthly' | 'custom';

type NetProfitApiRow = {
  saleDate?: string;
  profitAmount?: string | number;
};

type ChartPoint = {
  label: string;
  value: number;
  sortTime: number;
};

function toYmd(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function startOfWeek(date: Date): Date {
  const next = new Date(date);
  const day = next.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  next.setDate(next.getDate() + diff);
  next.setHours(0, 0, 0, 0);
  return next;
}

function endOfWeek(date: Date): Date {
  const start = startOfWeek(date);
  const next = new Date(start);
  next.setDate(start.getDate() + 6);
  next.setHours(23, 59, 59, 999);
  return next;
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function addMonths(date: Date, months: number): Date {
  const next = new Date(date);
  next.setMonth(next.getMonth() + months);
  return next;
}

function formatDayLabel(date: Date): string {
  return date.toLocaleDateString('uz-UZ', { day: '2-digit', month: '2-digit' });
}

function formatMonthLabel(date: Date): string {
  return date.toLocaleDateString('uz-UZ', { month: 'short', year: 'numeric' });
}

function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

function buildRangeByMode(mode: Mode, customFrom: string, customTo: string) {
  const now = new Date();
  now.setHours(23, 59, 59, 999);

  if (mode === 'custom') {
    return {
      dateFrom: customFrom,
      dateTo: customTo,
    };
  }

  if (mode === 'daily') {
    const from = addDays(now, -13);
    from.setHours(0, 0, 0, 0);
    return { dateFrom: toYmd(from), dateTo: toYmd(now) };
  }

  if (mode === 'weekly') {
    const currentWeekStart = startOfWeek(now);
    const from = addDays(currentWeekStart, -7 * 11);
    return { dateFrom: toYmd(from), dateTo: toYmd(now) };
  }

  const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const from = addMonths(currentMonthStart, -11);
  return { dateFrom: toYmd(from), dateTo: toYmd(now) };
}

export function useDashboardNetProfit() {
  const [mode, setMode] = useState<Mode>('monthly');
  const [customFrom, setCustomFrom] = useState(() => {
    const now = new Date();
    const from = addDays(now, -30);
    return toYmd(from);
  });
  const [customTo, setCustomTo] = useState(() => toYmd(new Date()));
  const [rows, setRows] = useState<NetProfitApiRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const range = useMemo(
    () => buildRangeByMode(mode, customFrom, customTo),
    [mode, customFrom, customTo],
  );

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      setLoading(true);
      setError('');
      try {
        const params = new URLSearchParams({
          ...(range.dateFrom ? { dateFrom: range.dateFrom } : {}),
          ...(range.dateTo ? { dateTo: range.dateTo } : {}),
        });
        const response = await fetch(
          `${gatewayApiBase()}/pos/net-profit?${params.toString()}`,
          { credentials: 'include' },
        );
        if (!response.ok) throw new Error('load-failed');
        const payload = (await response.json().catch(() => [])) as NetProfitApiRow[];
        if (cancelled) return;
        setRows(Array.isArray(payload) ? payload : []);
      } catch {
        if (cancelled) return;
        setRows([]);
        setError("Sof foyda ma'lumoti yuklanmadi");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void run();
    return () => {
      cancelled = true;
    };
  }, [range.dateFrom, range.dateTo]);

  const chartData = useMemo<ChartPoint[]>(() => {
    const map = new Map<string, ChartPoint>();

    for (const row of rows) {
      const rawDate = String(row.saleDate ?? '');
      const date = new Date(rawDate);
      if (Number.isNaN(date.getTime())) continue;
      const profit = Number(row.profitAmount ?? 0);
      if (!Number.isFinite(profit)) continue;

      if (mode === 'monthly') {
        const bucket = new Date(date.getFullYear(), date.getMonth(), 1);
        const key = `${bucket.getFullYear()}-${String(bucket.getMonth() + 1).padStart(2, '0')}`;
        const existing = map.get(key);
        if (existing) {
          existing.value += profit;
        } else {
          map.set(key, {
            label: formatMonthLabel(bucket),
            value: profit,
            sortTime: bucket.getTime(),
          });
        }
        continue;
      }

      if (mode === 'weekly') {
        const bucket = startOfWeek(date);
        const end = endOfWeek(date);
        const key = `${toYmd(bucket)}_${toYmd(end)}`;
        const existing = map.get(key);
        const label = `${bucket.toLocaleDateString('uz-UZ', {
          day: '2-digit',
          month: '2-digit',
        })} - ${end.toLocaleDateString('uz-UZ', {
          day: '2-digit',
          month: '2-digit',
        })}`;
        if (existing) {
          existing.value += profit;
        } else {
          map.set(key, {
            label,
            value: profit,
            sortTime: bucket.getTime(),
          });
        }
        continue;
      }

      const bucket = new Date(date.getFullYear(), date.getMonth(), date.getDate());
      const key = toYmd(bucket);
      const existing = map.get(key);
      if (existing) {
        existing.value += profit;
      } else {
        map.set(key, {
          label: formatDayLabel(bucket),
          value: profit,
          sortTime: bucket.getTime(),
        });
      }
    }

    return Array.from(map.values()).sort((a, b) => a.sortTime - b.sortTime);
  }, [rows, mode]);

  const totalProfit = useMemo(
    () => chartData.reduce((sum, item) => sum + item.value, 0),
    [chartData],
  );

  return {
    mode,
    setMode,
    customFrom,
    setCustomFrom,
    customTo,
    setCustomTo,
    chartData,
    totalProfit,
    loading,
    error,
    range,
  };
}

export type DashboardNetProfitMode = Mode;
