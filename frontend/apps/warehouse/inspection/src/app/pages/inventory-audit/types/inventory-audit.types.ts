import type { ReactNode } from 'react';

export type InfoModalStatus = 'info' | 'success' | 'warning' | 'danger';

export type InfoModalPreviewProps = {
  label: string;
  status: InfoModalStatus;
  title: string;
  description: string;
  message?: string;
  buttonLabel: string;
  children?: ReactNode;
};

export type InfoModalPalette = {
  iconBg: string;
  iconColor: string;
  borderColor: string;
  buttonTone: 'primary' | 'accent' | 'neutralMono' | 'danger';
};
