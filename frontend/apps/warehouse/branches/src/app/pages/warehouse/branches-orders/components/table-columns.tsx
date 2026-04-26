import { ThreeDotsDropdown, type InfoListTableColumn } from '@frontend-nx2/ui';
import { formatDate, type OrderStatusTab } from '../data';
import type { RequestOrderRow } from '../types';
import { approveIcon, editIcon, rejectIcon, viewIcon } from './table-icons';

type BuildBranchesOrdersColumnsParams = {
  activeTab: OrderStatusTab;
  pendingRequestIds: Set<number>;
  rowIndexMap: Map<number, number>;
  onEditRequest: (row: RequestOrderRow) => void;
  onApproveRequest: (row: RequestOrderRow) => void;
  onRejectRequest: (row: RequestOrderRow) => void;
  onCancelRequest: (row: RequestOrderRow) => void;
};

function formatCurrency(value: number): string {
  const amount = Number.isFinite(value) ? value : 0;
  return `${new Intl.NumberFormat('uz-UZ', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)} UZS`;
}

export function buildBranchesOrdersColumns({
  activeTab,
  pendingRequestIds,
  rowIndexMap,
  onEditRequest,
  onApproveRequest,
  onRejectRequest,
  onCancelRequest,
}: BuildBranchesOrdersColumnsParams): InfoListTableColumn<RequestOrderRow>[] {
  const actionColumn: InfoListTableColumn<RequestOrderRow>[] =
    activeTab === 'rad-etilgan' || activeTab === 'bekor-qilingan'
      ? []
      : [
          {
            key: 'actions',
            header: 'Amallar',
            width: '92px',
            renderCell: (row: RequestOrderRow) => {
              const isPending = pendingRequestIds.has(row.requestId);
              const loadingItem = {
                key: 'loading',
                label: 'Bajarilmoqda...',
                icon: viewIcon(),
                onClick: () => {},
              };

              const items = isPending
                ? [loadingItem]
                : activeTab === 'sorovlar'
                  ? [
                      {
                        key: 'edit',
                        label: 'Tahrirlash',
                        icon: editIcon(),
                        onClick: () => onEditRequest(row),
                      },
                      {
                        key: 'approve',
                        label: 'Tasdiqlash',
                        icon: approveIcon(),
                        onClick: () => onApproveRequest(row),
                      },
                      {
                        key: 'reject',
                        label: 'Rad etish',
                        tone: 'danger' as const,
                        icon: rejectIcon(),
                        onClick: () => onRejectRequest(row),
                      },
                    ]
                  : activeTab === 'tasdiqlangan'
                    ? [
                        {
                          key: 'edit',
                          label: 'Tahrirlash',
                          icon: editIcon(),
                          onClick: () => onEditRequest(row),
                        },
                        {
                          key: 'cancel',
                          label: 'Bekor qilish',
                          tone: 'danger' as const,
                          icon: rejectIcon(),
                          onClick: () => onCancelRequest(row),
                        },
                      ]
                    : [];

              if (items.length === 0) {
                return '-';
              }

              return (
                <ThreeDotsDropdown
                  triggerAriaLabel="branch-order-row-actions"
                  triggerClassName="h-8 w-8 rounded-md"
                  items={items}
                />
              );
            },
          },
        ];

  return [
    {
      key: 'index',
      header: 'Tartib raqam',
      renderCell: (row: RequestOrderRow) => rowIndexMap.get(row.requestId) ?? '-',
    },
    {
      key: 'date',
      header: 'Sana',
      renderCell: (row: RequestOrderRow) => formatDate(row.createdAt),
    },
    {
      key: 'customer',
      header: 'Haridor',
      renderCell: (row: RequestOrderRow) => row.customer,
    },
    ...(activeTab !== 'sorovlar'
      ? ([
          {
            key: 'requestType',
            header: "So'rov turi",
            renderCell: (row: RequestOrderRow) => row.requestTypeLabel,
          },
        ] as InfoListTableColumn<RequestOrderRow>[])
      : []),
    {
      key: 'productTypesCount',
      header: 'Mahsulot turi',
      renderCell: (row: RequestOrderRow) => row.productTypesCount,
    },
    {
      key: 'totalQuantity',
      header: 'Umumiy mahsulot miqdori',
      renderCell: (row: RequestOrderRow) => row.totalQuantity,
    },
    {
      key: 'totalAmount',
      header: 'Umumiy narx',
      renderCell: (row: RequestOrderRow) => formatCurrency(row.totalAmount),
    },
    ...actionColumn,
  ];
}
