import { useEffect, useMemo, useRef } from 'react';
import {
  FilterField,
  FilterInput,
  FilterSelect,
  InfoListTable,
  SectionContainer,
  Typography,
} from '@frontend-nx2/ui';
import type { EditableOrderLine } from '../../branches-order-details/types';
import type { SearchVariantItem } from '../types';
import { buildSearchPanelColumns } from './search-panel.columns';

type BranchesOrderSearchPanelProps = {
  search: string;
  onSearchChange: (value: string) => void;
  itemType?: 'book' | 'product';
  onItemTypeChange?: (value: 'book' | 'product') => void;
  categoryId?: string;
  onCategoryIdChange?: (value: string) => void;
  categoryOptions?: Array<{ id: number; name?: string }>;
  searching: boolean;
  searchResults: SearchVariantItem[];
  panelStyle: Record<string, string>;
  panelStrongStyle: Record<string, string>;
  onAddLine: (item: SearchVariantItem) => void;
  onRemoveLine?: (item: SearchVariantItem) => void;
  editableItems?: EditableOrderLine[];
  hasMoreResults?: boolean;
  loadingMoreResults?: boolean;
  onLoadMoreResults?: () => void;
  variant?: 'order' | 'transfer';
  searchLabel?: string;
};

export function BranchesOrderSearchPanel({
  search,
  onSearchChange,
  itemType = 'book',
  onItemTypeChange = () => {},
  categoryId = '',
  onCategoryIdChange = () => {},
  categoryOptions = [],
  searching,
  searchResults,
  panelStyle,
  panelStrongStyle: _panelStrongStyle,
  onAddLine,
  onRemoveLine,
  editableItems = [],
  hasMoreResults = false,
  loadingMoreResults = false,
  onLoadMoreResults,
  variant: _variant = 'order',
  searchLabel,
}: BranchesOrderSearchPanelProps) {
  const tableWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!onLoadMoreResults) return;
    const root = tableWrapRef.current;
    if (!root) return;
    const scrollEl = root.querySelector('[data-slot="card"]') as HTMLElement | null;
    if (!scrollEl) return;

    const handleScroll = () => {
      if (loadingMoreResults || !hasMoreResults) return;
      const remaining = scrollEl.scrollHeight - scrollEl.scrollTop - scrollEl.clientHeight;
      if (remaining <= 72) {
        onLoadMoreResults();
      }
    };

    scrollEl.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      scrollEl.removeEventListener('scroll', handleScroll);
    };
  }, [onLoadMoreResults, loadingMoreResults, hasMoreResults, searchResults.length]);

  const selectedQtyByVariantId = useMemo(
    () =>
      editableItems.reduce<Map<number, number>>((map, row) => {
        const variantId = Number(row.productCode);
        const qty = Math.max(0, Number(row.quantity || '0'));
        if (Number.isInteger(variantId) && variantId > 0 && qty > 0) {
          map.set(variantId, (map.get(variantId) ?? 0) + qty);
        }
        return map;
      }, new Map<number, number>()),
    [editableItems],
  );

  const resultColumns = useMemo(
    () =>
      buildSearchPanelColumns({
        panelStyle,
        selectedQtyByVariantId,
        onAddLine,
        onRemoveLine,
      }),
    [onAddLine, onRemoveLine, panelStyle, selectedQtyByVariantId],
  );

  return (
    <div className="space-y-2">
      <SectionContainer label="Qidiruv va filtrlar">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <FilterField label={searchLabel || 'Qidiruv'}>
            <FilterInput
              value={search}
              onChange={onSearchChange}
              placeholder="Mahsulot nomi yoki kodi bo'yicha qidiring"
            />
          </FilterField>
          <FilterField label="Tovar turi">
            <FilterSelect
              value={itemType}
              onChange={(value) => onItemTypeChange(value as 'book' | 'product')}
              options={[
                { value: 'book', label: 'Kitoblar' },
                { value: 'product', label: 'Tovarlar' },
              ]}
            />
          </FilterField>
          <FilterField label="Kategoriya">
            <FilterSelect
              value={categoryId}
              onChange={onCategoryIdChange}
              options={[
                { value: '', label: 'Barchasi' },
                ...categoryOptions.map((item) => ({
                  value: String(item.id),
                  label: item.name || `Kategoriya #${item.id}`,
                })),
              ]}
            />
          </FilterField>
        </div>
      </SectionContainer>
      <div ref={tableWrapRef}>
        <InfoListTable
          columns={resultColumns}
          rows={searchResults}
          rowKey={(item: SearchVariantItem) => item.id}
          isLoading={searching && searchResults.length === 0}
          loadingLabel="Qidirilmoqda..."
          emptyLabel="Mos mahsulot topilmadi"
          showCodeColumn={false}
          showOrderColumn={true}
          usePagination={false}
          cardClassName="h-[420px] overflow-y-auto scroll-smooth"
        />
      </div>
      {searching && searchResults.length > 0 ? (
        <Typography variant="caption" tone="muted">
          Qidirilmoqda...
        </Typography>
      ) : null}
      {loadingMoreResults ? (
        <Typography variant="caption" tone="muted">
          Yana yuklanmoqda...
        </Typography>
      ) : null}
    </div>
  );
}
