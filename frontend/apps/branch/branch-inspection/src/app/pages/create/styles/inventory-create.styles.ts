import type React from 'react';

export const headerRowStyle: React.CSSProperties = {
  backgroundColor: 'var(--inventory-table-head-bg)',
  color: 'var(--color-title)',
};

export const headerCellStyle: React.CSSProperties = {
  borderColor: 'var(--color-slate-border)',
  borderRightWidth: '1px',
  borderRightStyle: 'solid',
  fontSize: '12px',
  fontWeight: 600,
  whiteSpace: 'nowrap',
};

export const headerCellLastStyle: React.CSSProperties = {
  ...headerCellStyle,
  borderRightWidth: 0,
};

export const plusHeadStyle: React.CSSProperties = {
  ...headerCellStyle,
  color: 'var(--color-blue)',
};

export const minusHeadWithBorderStyle: React.CSSProperties = {
  ...headerCellStyle,
  color: 'var(--color-danger, #ef4444)',
};

export const minusHeadStyle: React.CSSProperties = {
  ...headerCellLastStyle,
  color: 'var(--color-danger, #ef4444)',
};

export const inlineEditorStyle: React.CSSProperties = {
  color: 'var(--color-title)',
  backgroundColor: 'transparent',
  border: 'none',
};

export const footerStyle: React.CSSProperties = {
  borderTop: '1px solid var(--color-slate-border)',
  backgroundColor: 'var(--inventory-table-foot-bg)',
};

export const splitCellBorderStyle: React.CSSProperties = {
  borderColor: 'var(--color-slate-border)',
};
