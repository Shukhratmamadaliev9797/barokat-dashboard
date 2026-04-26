import { useEffect, useMemo, useRef } from 'react';
import * as echarts from 'echarts';
import { Button, DateRangePicker, Typography } from '@frontend-nx2/ui';
import {
  type DashboardNetProfitMode,
  useDashboardNetProfit,
} from '../hooks/use-dashboard-net-profit';

const modeItems: Array<{ key: DashboardNetProfitMode; label: string }> = [
  { key: 'daily', label: 'Kunlik' },
  { key: 'weekly', label: 'Haftalik' },
  { key: 'monthly', label: 'Oylik' },
  { key: 'custom', label: 'Custom' },
];

function formatMoney(value: number): string {
  return new Intl.NumberFormat('uz-UZ', {
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

export function DashboardNetProfitChart() {
  const chartRef = useRef<HTMLDivElement | null>(null);
  const {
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
  } = useDashboardNetProfit();

  const subtitle = useMemo(() => {
    const from = range.dateFrom || '-';
    const to = range.dateTo || '-';
    return `${from} dan ${to} gacha`;
  }, [range.dateFrom, range.dateTo]);

  useEffect(() => {
    if (!chartRef.current) return;

    const chart = echarts.init(chartRef.current);
    chart.setOption({
      backgroundColor: 'transparent',
      grid: { left: 36, right: 20, top: 42, bottom: 38, containLabel: true },
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(11, 18, 32, 0.92)',
        borderColor: 'rgba(148, 163, 184, 0.35)',
        textStyle: { color: '#e2e8f0' },
      },
      xAxis: {
        type: 'category',
        data: chartData.map((item) => item.label),
        axisLine: { lineStyle: { color: 'var(--color-slate-border)' } },
        axisLabel: { color: 'var(--color-text-muted)' },
      },
      yAxis: {
        type: 'value',
        axisLine: { show: false },
        splitLine: { lineStyle: { color: 'var(--color-slate-border)' } },
        axisLabel: { color: 'var(--color-text-muted)' },
      },
      series: [
        {
          name: "Sof foyda (so'm)",
          type: 'line',
          smooth: true,
          symbol: 'circle',
          symbolSize: 7,
          data: chartData.map((item) => item.value),
          lineStyle: { width: 3, color: '#06b6d4' },
          itemStyle: { color: '#22d3ee' },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(34, 211, 238, 0.45)' },
                { offset: 1, color: 'rgba(34, 211, 238, 0.04)' },
              ],
            },
          },
        },
      ],
    });

    const onResize = () => chart.resize();
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      chart.dispose();
    };
  }, [chartData]);

  return (
    <div
      className="rounded-xl border p-4"
      style={{
        borderColor: 'var(--color-slate-border)',
        backgroundColor: 'var(--color-panel)',
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Typography variant="label" tone="white">
            Sof foyda diagrammasi
          </Typography>
          <Typography variant="caption" tone="muted">
            {subtitle}
          </Typography>
        </div>
        <div className="rounded-lg border px-3 py-2" style={{ borderColor: 'var(--color-slate-border)' }}>
          <Typography variant="caption" tone="muted">
            Jami sof foyda
          </Typography>
          <Typography variant="p" tone="white" className="font-semibold">
            {formatMoney(totalProfit)} so'm
          </Typography>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {modeItems.map((item) => (
          <Button
            key={item.key}
            type="button"
            size="sm"
            tone={mode === item.key ? 'primary' : 'neutral'}
            label={item.label}
            onClick={() => setMode(item.key)}
          />
        ))}
      </div>

      {mode === 'custom' ? (
        <div className="mt-3">
          <DateRangePicker
            from={customFrom}
            to={customTo}
            onFromChange={setCustomFrom}
            onToChange={setCustomTo}
          />
        </div>
      ) : null}

      {error ? (
        <Typography variant="caption" tone="warning" className="mt-3 block">
          {error}
        </Typography>
      ) : null}

      {loading ? (
        <div className="mt-3 h-[360px] animate-pulse rounded-lg border" style={{ borderColor: 'var(--color-slate-border)' }} />
      ) : (
        <div ref={chartRef} className="mt-3 h-[360px] w-full" />
      )}
    </div>
  );
}
