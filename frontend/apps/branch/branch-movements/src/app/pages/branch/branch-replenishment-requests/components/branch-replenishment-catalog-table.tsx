import { InfoListTable, type InfoListTableColumn } from '@frontend-nx2/ui';
import { useMemo } from 'react';
import type { BookVariantSearchItem } from '../types';
import { formatMoney, toNumber } from '../utils';
import type { DraftLine } from '../types';

type Props = {
  inputStyle: React.CSSProperties;
  isSearching: boolean;
  pagedCatalogItems: BookVariantSearchItem[];
  draftLines: DraftLine[];
  catalogPage: number;
  catalogTotalPages: number;
  setCatalogPage: (updater: number | ((prev: number) => number)) => void;
  quickAddLine: (item: BookVariantSearchItem) => void;
  removeLine: (bookVariantId: number) => void;
  openVariantModal: (item: BookVariantSearchItem) => void;
};

export function BranchReplenishmentCatalogTable({
  inputStyle,
  isSearching,
  pagedCatalogItems,
  draftLines,
  catalogPage,
  catalogTotalPages,
  setCatalogPage,
  quickAddLine,
  removeLine,
  openVariantModal,
}: Props) {
  const selectedQtyByVariantId = useMemo(
    () =>
      draftLines.reduce<Map<number, number>>((map, line) => {
        const variantId = Number(line.bookVariantId);
        const qty = Math.max(0, Number(line.requestedQuantity || 0));
        if (Number.isInteger(variantId) && variantId > 0 && qty > 0) {
          map.set(variantId, (map.get(variantId) ?? 0) + qty);
        }
        return map;
      }, new Map<number, number>()),
    [draftLines],
  );

  const columns: InfoListTableColumn<BookVariantSearchItem>[] = [
    {
      key: 'product',
      header: 'Mahsulot',
      renderCell: (item) =>
        item.productName?.trim() || item.title?.trim() || `Variant #${item.id}`,
    },
    {
      key: 'code',
      header: 'Kod',
      renderCell: (item) => item.code?.trim() || item.id,
    },
    {
      key: 'wholesalePrice',
      header: 'Ulgurji narx',
      renderCell: (item) => formatMoney(item.wholesalePrice),
    },
    {
      key: 'retailPrice',
      header: 'Chakana narx',
      renderCell: (item) => {
        const retailPrice = toNumber(item.retailPrice);
        return retailPrice > 0 ? formatMoney(retailPrice) : '-';
      },
    },
    {
      key: 'salePrice',
      header: '3 narx',
      renderCell: (item) => {
        const salePrice = toNumber(item.salePrice);
        return salePrice > 0 ? formatMoney(salePrice) : '-';
      },
    },
    {
      key: 'stock',
      header: 'Qoldiq',
      renderCell: (item) => {
        const baseStock = Math.max(0, toNumber(item.currentStock));
        const selectedQty = selectedQtyByVariantId.get(Number(item.id)) ?? 0;
        const stock = Math.max(0, baseStock - selectedQty);
        return <span style={stock <= 0 ? { color: 'var(--color-red)' } : undefined}>{stock}</span>;
      },
    },
    {
      key: 'action',
      header: 'Amal',
      renderCell: (item) => {
        const selectedQty = selectedQtyByVariantId.get(Number(item.id)) ?? 0;
        const isSelected = selectedQty > 0;
        const stock = Math.max(0, toNumber(item.currentStock) - selectedQty);
        const isOut = stock <= 0;
        return (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              if (isSelected) {
                removeLine(item.id);
              } else if (!isOut) {
                quickAddLine(item);
              }
            }}
            className="h-7 min-w-7 rounded-md border px-2 text-xs font-semibold"
            style={{
              ...inputStyle,
              borderColor: isSelected ? '#ef4444' : '#38bdf8',
              color: isSelected ? '#ef4444' : '#38bdf8',
            }}
          >
            {isSelected ? '-' : '+'}
          </button>
        );
      },
    },
  ];

  return (
    <div className="space-y-3">
      <InfoListTable
        columns={columns}
        rows={pagedCatalogItems}
        rowKey={(item) => item.id}
        isLoading={isSearching && pagedCatalogItems.length === 0}
        loadingLabel="Qidirilmoqda..."
        emptyLabel="Mos mahsulot topilmadi"
        showCodeColumn={false}
        showOrderColumn={true}
        usePagination={false}
        onRowClick={(item) => void openVariantModal(item)}
        cardClassName="h-[420px] overflow-y-auto scroll-smooth"
      />
      {isSearching && pagedCatalogItems.length > 0 ? (
        <div className="text-xs opacity-70">Qidiruv yangilanmoqda...</div>
      ) : null}
      {catalogTotalPages > 1 ? (
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            className="h-8 rounded-lg border px-3 text-xs"
            style={inputStyle}
            onClick={() => setCatalogPage((prev) => Math.max(prev - 1, 1))}
            disabled={catalogPage <= 1}
          >
            Oldingi
          </button>
          <div className="text-xs opacity-80">
            {catalogPage} / {catalogTotalPages}
          </div>
          <button
            type="button"
            className="h-8 rounded-lg border px-3 text-xs"
            style={inputStyle}
            onClick={() => setCatalogPage((prev) => Math.min(prev + 1, catalogTotalPages))}
            disabled={catalogPage >= catalogTotalPages}
          >
            Keyingi
          </button>
        </div>
      ) : null}
    </div>
  );
}
