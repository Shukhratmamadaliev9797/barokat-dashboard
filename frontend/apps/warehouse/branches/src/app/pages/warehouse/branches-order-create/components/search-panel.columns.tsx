import type { InfoListTableColumn } from '@frontend-nx2/ui';
import { formatMoney } from '../../branches-orders/data';
import type { SearchVariantItem } from '../types';
import { resolveIncomingPrice, resolveItemPrice, toNumber } from '../utils';

type BuildSearchPanelColumnsParams = {
  panelStyle: Record<string, string>;
  selectedQtyByVariantId: Map<number, number>;
  onAddLine: (item: SearchVariantItem) => void;
  onRemoveLine?: (item: SearchVariantItem) => void;
};

export function buildSearchPanelColumns({
  panelStyle,
  selectedQtyByVariantId,
  onAddLine,
  onRemoveLine,
}: BuildSearchPanelColumnsParams): InfoListTableColumn<SearchVariantItem>[] {
  return [
    {
      key: 'product',
      header: 'Mahsulot',
      renderCell: (item: SearchVariantItem) =>
        item.productName?.trim() || item.title?.trim() || `Variant #${item.id}`,
    },
    {
      key: 'code',
      header: 'Kod',
      renderCell: (item: SearchVariantItem) => item.code?.trim() || item.id,
    },
    {
      key: 'incomingPrice',
      header: 'Kirim narxi',
      renderCell: (item: SearchVariantItem) => {
        const incomingPrice = resolveIncomingPrice(item);
        return incomingPrice > 0 ? formatMoney(incomingPrice) : '-';
      },
    },
    {
      key: 'wholesalePrice',
      header: 'Ulgurji narx',
      renderCell: (item: SearchVariantItem) => formatMoney(resolveItemPrice(item)),
    },
    {
      key: 'retailPrice',
      header: 'Chakana narx',
      renderCell: (item: SearchVariantItem) => {
        const retailPrice = toNumber(item.retailPrice);
        return retailPrice > 0 ? formatMoney(retailPrice) : '-';
      },
    },
    {
      key: 'salePrice',
      header: '3 narx',
      renderCell: (item: SearchVariantItem) => {
        const salePrice = toNumber(item.salePrice);
        return salePrice > 0 ? formatMoney(salePrice) : '-';
      },
    },
    {
      key: 'stock',
      header: 'Qoldiq',
      renderCell: (item: SearchVariantItem) => {
        const baseStock = Math.max(0, toNumber(item.currentStock));
        const selectedQty = selectedQtyByVariantId.get(Number(item.id)) ?? 0;
        return Math.max(0, baseStock - selectedQty);
      },
    },
    {
      key: 'action',
      header: 'Amal',
      renderCell: (item: SearchVariantItem) => {
        const selectedQty = selectedQtyByVariantId.get(Number(item.id)) ?? 0;
        const isSelected = selectedQty > 0;

        return (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              if (isSelected) {
                onRemoveLine?.(item);
              } else {
                onAddLine(item);
              }
            }}
            className="h-7 min-w-7 rounded-md border px-2 text-xs font-semibold"
            style={{
              ...panelStyle,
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
}
