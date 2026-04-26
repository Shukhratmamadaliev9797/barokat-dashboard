import { Card, Typography } from '@frontend-nx2/ui';
import type { CSSProperties } from 'react';
import type { NamedItem } from '../types';

type Props = {
  inputStyle: CSSProperties;
  catalogItemType: 'book' | 'product';
  catalogQuery: string;
  filterCategoryId: string;
  filterAuthorId: string;
  filterPublisherId: string;
  filterStock: 'all' | 'in_stock' | 'out_of_stock';
  categoryOptions: NamedItem[];
  authorOptions: NamedItem[];
  publisherOptions: NamedItem[];
  setCatalogItemType: (value: 'book' | 'product') => void;
  setCatalogQuery: (value: string) => void;
  setFilterCategoryId: (value: string) => void;
  setFilterAuthorId: (value: string) => void;
  setFilterPublisherId: (value: string) => void;
  setFilterStock: (value: 'all' | 'in_stock' | 'out_of_stock') => void;
};

export function BranchReplenishmentCatalogFilters(props: Props) {
  const {
    inputStyle,
    catalogItemType,
    catalogQuery,
    filterCategoryId,
    filterAuthorId,
    filterPublisherId,
    filterStock,
    categoryOptions,
    authorOptions,
    publisherOptions,
    setCatalogItemType,
    setCatalogQuery,
    setFilterCategoryId,
    setFilterAuthorId,
    setFilterPublisherId,
    setFilterStock,
  } = props;

  return (
    <Card className="space-y-1.5 p-2.5" style={inputStyle}>
      <div className="grid w-full grid-cols-2 overflow-hidden rounded-xl border" style={inputStyle}>
        {[{ key: 'book', label: 'Kitoblar' }, { key: 'product', label: 'Tovarlar' }].map((tab, index) => {
          const isActive = catalogItemType === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setCatalogItemType(tab.key as 'book' | 'product')}
              className={`px-4 py-2 text-sm font-medium transition-colors ${index === 0 ? '' : 'border-l'}`}
              style={{
                borderColor: 'var(--color-slate-border)',
                backgroundColor: isActive ? 'var(--color-blue-primary)' : 'var(--color-panel)',
                color: isActive ? 'var(--color-white)' : 'var(--color-title)',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="space-y-1">
        <Typography as="span" variant="caption" tone="muted">Qidiruv</Typography>
        <input
          value={catalogQuery}
          onChange={(event) => setCatalogQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') event.preventDefault();
          }}
          placeholder="Qidiruv..."
          className="h-10 w-full rounded-lg border px-3 text-sm outline-none"
          style={inputStyle}
        />
      </div>

      <div className="grid gap-2 md:grid-cols-4">
        <LookupSelect label="Kategoriya" value={filterCategoryId} options={categoryOptions} onChange={setFilterCategoryId} inputStyle={inputStyle} emptyLabel="Hammasi" fallbackPrefix="Category" />
        <LookupSelect label="Muallif" value={filterAuthorId} options={authorOptions} onChange={setFilterAuthorId} inputStyle={inputStyle} emptyLabel="Hammasi" fallbackPrefix="Author" />
        <LookupSelect label="Nashriyot" value={filterPublisherId} options={publisherOptions} onChange={setFilterPublisherId} inputStyle={inputStyle} emptyLabel="Hammasi" fallbackPrefix="Publisher" />
        <div className="space-y-1">
          <Typography as="span" variant="caption" tone="muted">Ombor holati</Typography>
          <select
            value={filterStock}
            onChange={(event) => setFilterStock(event.target.value as 'all' | 'in_stock' | 'out_of_stock')}
            className="h-10 w-full rounded-lg border px-3 text-sm outline-none"
            style={inputStyle}
          >
            <option value="all">Hammasi</option>
            <option value="in_stock">Omborda bor</option>
            <option value="out_of_stock">Omborda yo&apos;q</option>
          </select>
        </div>
      </div>
    </Card>
  );
}

function LookupSelect({
  label,
  value,
  options,
  onChange,
  inputStyle,
  emptyLabel,
  fallbackPrefix,
}: {
  label: string;
  value: string;
  options: NamedItem[];
  onChange: (value: string) => void;
  inputStyle: CSSProperties;
  emptyLabel: string;
  fallbackPrefix: string;
}) {
  return (
    <div className="space-y-1">
      <Typography as="span" variant="caption" tone="muted">{label}</Typography>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="h-10 w-full rounded-lg border px-3 text-sm outline-none" style={inputStyle}>
        <option value="">{emptyLabel}</option>
        {options.map((item) => (
          <option key={item.id} value={String(item.id)}>
            {item.name || `${fallbackPrefix} #${item.id}`}
          </option>
        ))}
      </select>
    </div>
  );
}
