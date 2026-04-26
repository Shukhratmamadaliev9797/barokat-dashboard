export type TrendTone = 'up' | 'down' | 'neutral';

export type KpiCard = {
  label: string;
  value: string;
  delta: string;
  tone: TrendTone;
};

export type ModuleMetric = {
  label: string;
  value: string;
  delta?: string;
  tone?: TrendTone;
};

export type ModuleSection = {
  title: string;
  subtitle: string;
  accent: string;
  metrics: ModuleMetric[];
};

export type PieDatum = {
  name: string;
  value: number;
};

export type BarDatum = {
  name: string;
  value: number;
};

export type SummaryCard = {
  title: string;
  value: string;
  note: string;
  color: string;
};
