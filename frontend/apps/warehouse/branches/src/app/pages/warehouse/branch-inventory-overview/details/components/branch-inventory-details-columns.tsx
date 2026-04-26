import { ThreeDotsDropdown, type InfoListTableColumn } from '@frontend-nx2/ui';
import { useMemo } from 'react';
import type { InventoryRow } from '../types';
import {
  formatNumber,
  formatUzsAmount,
  inventoryTypeLabel,
} from '../utils';

type Params = {
  filteredRows: InventoryRow[];
  onEditPrices: (row: InventoryRow) => void;
};

export function useBranchInventoryDetailsColumns({
  filteredRows,
  onEditPrices,
}: Params) {
  return useMemo<InfoListTableColumn<InventoryRow>[]>(
    () => [
      {
        key: 'index',
        header: 'Tartib raqam',
        width: '110px',
        renderCell: (row: InventoryRow) =>
          String(filteredRows.findIndex((item) => item.id === row.id) + 1),
      },
      {
        key: 'productName',
        header: 'Mahsulot',
        renderCell: (row: InventoryRow) => row.productName || '-',
      },
      {
        key: 'inventoryType',
        header: 'Turi',
        renderCell: (row: InventoryRow) => inventoryTypeLabel(row.inventoryType),
      },
      {
        key: 'onHand',
        header: 'Qoldiq',
        renderCell: (row: InventoryRow) => formatNumber(row.onHandQuantity),
      },
      {
        key: 'warehousePurchasePrice',
        header: "Ombordan olingan narx",
        renderCell: (row: InventoryRow) => formatUzsAmount(row.warehousePurchasePrice),
      },
      {
        key: 'salePrice',
        header: '3 narx',
        renderCell: (row: InventoryRow) =>
          row.salePrice == null && row.sellingPrice == null
            ? '-'
            : formatUzsAmount(Number(row.salePrice ?? row.sellingPrice)),
      },
      {
        key: 'retailPrice',
        header: 'Chakana narxi',
        renderCell: (row: InventoryRow) =>
          row.retailPrice == null ? '-' : formatUzsAmount(Number(row.retailPrice)),
      },
      {
        key: 'actions',
        header: 'Amallar',
        width: '92px',
        renderCell: (row: InventoryRow) => (
          <ThreeDotsDropdown
            triggerAriaLabel="branch-inventory-actions"
            triggerClassName="h-8 w-8 rounded-md"
            items={[
              {
                key: 'edit-selling-price',
                label: "Sotish narxlarini o'zgartirish",
                icon: <EditIcon />,
                onClick: () => onEditPrices(row),
              },
            ]}
          />
        ),
      },
    ],
    [filteredRows, onEditPrices],
  );
}

function EditIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <path
        d="M12 20h9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
