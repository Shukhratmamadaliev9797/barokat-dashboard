import {
  ContainerCard,
  DeleteIcon,
  EditIcon,
  IconOutlineButton,
  InfoListTable,
  ModalLayout,
  SectionContainer,
  Typography,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import { formatDateTimeFromApi } from '../utils/incoming-create-date-label.utils';
import type {
  IncomingProductDetails,
  IncomingProductHistory,
  ProductSearchItem,
} from '../types/incoming-create.types';

type IncomingHistoryRow = {
  id: string;
  index: number;
  receivedAt: string;
  supplierName: string;
  quantity: number;
  supplierPrice: string;
  incomingPrice: string;
  wholesalePrice: string;
  salePrice: string;
  retailPrice: string;
};

type IncomingCreateProductConfirmModalProps = {
  isOpen: boolean;
  item: ProductSearchItem | null;
  details: IncomingProductDetails | null;
  history: IncomingProductHistory | null;
  isLoading: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

const historyColumns: InfoListTableColumn<IncomingHistoryRow>[] = [
  { key: 'index', header: '#', width: '70px', renderCell: (row) => row.index },
  { key: 'receivedAt', header: 'Sana', renderCell: (row) => row.receivedAt },
  { key: 'supplierName', header: "Ta'minotchi", renderCell: (row) => row.supplierName },
  { key: 'quantity', header: 'Miqdor', renderCell: (row) => row.quantity },
  { key: 'supplierPrice', header: "Ta'minotchi narxi", renderCell: (row) => row.supplierPrice },
  { key: 'incomingPrice', header: 'Kirim narxi', renderCell: (row) => row.incomingPrice },
  { key: 'wholesalePrice', header: 'Ulgurji narxi', renderCell: (row) => row.wholesalePrice },
  { key: 'salePrice', header: '3-narx', renderCell: (row) => row.salePrice },
  { key: 'retailPrice', header: 'Chakana narxi', renderCell: (row) => row.retailPrice },
];

function mapHistoryRows(history: IncomingProductHistory | null): IncomingHistoryRow[] {
  if (!Array.isArray(history?.entries)) return [];
  return history.entries.map((entry, index) => ({
    id: `${entry.receivedAt ?? 'no-date'}-${entry.supplierName ?? '-'}-${index}`,
    index: index + 1,
    receivedAt: entry.receivedAt ? formatDateTimeFromApi(entry.receivedAt) : '-',
    supplierName: entry.supplierName ?? '-',
    quantity: Number(entry.quantity ?? 0),
    supplierPrice: entry.supplierPrice ?? entry.purchasePrice ?? '-',
    incomingPrice: entry.incomingPrice ?? entry.purchasePrice ?? '-',
    wholesalePrice: entry.wholesalePrice ?? '-',
    salePrice: entry.salePrice ?? '-',
    retailPrice: entry.retailPrice ?? '-',
  }));
}

export function IncomingCreateProductConfirmModal({
  isOpen,
  item,
  details,
  history,
  isLoading,
  onClose,
  onConfirm,
}: IncomingCreateProductConfirmModalProps) {
  const rows = mapHistoryRows(history);
  const productInfoItems: Array<[string, string]> = [
    ['Mahsulot', details?.productName ?? details?.title ?? item?.title ?? 'Mavjud emas'],
    ['Kategoriya', item?.categoryName ?? '-'],
    ['Shtrix-kod', details?.barcode ?? item?.barcode ?? '-'],
    ['Ombordagi qoldiq', String(item?.currentStock ?? 0)],
  ];

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={onClose}
      title="Mahsulotni tasdiqlash"
      description="Tanlangan mahsulot ma'lumotlarini tekshirib, tasdiqlang"
      widthClassName="max-w-none h-[92vh]"
      width="90vw"
      footer={
        <div className="flex flex-wrap items-center justify-end gap-2">
          <IconOutlineButton
            type="button"
            label="Bekor qilish"
            size="sm"
            icon={<DeleteIcon size={16} />}
            iconColor="var(--color-red)"
            onClick={onClose}
          />
          <IconOutlineButton
            type="button"
            label="Tasdiqlash"
            size="sm"
            icon={<EditIcon size={16} />}
            iconColor="var(--color-cyan-accent)"
            onClick={onConfirm}
          />
        </div>
      }
    >
      <div className="h-[calc(92vh-170px)] space-y-4 overflow-y-auto pr-1">
        <SectionContainer label="Mahsulot ma'lumotlari" containerClassName="!p-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {productInfoItems.map(([label, value]) => (
              <ContainerCard key={label} className="gap-1">
                <Typography variant="caption" tone="muted">
                  {label}
                </Typography>
                <Typography variant="label" tone="title">
                  {value}
                </Typography>
              </ContainerCard>
            ))}
          </div>
        </SectionContainer>

        <div className="space-y-2">
          <Typography variant="label" tone="white">
            {"Kirimlar ro'yxati"}
          </Typography>
          {isLoading ? (
            <Typography as="span" variant="caption" tone="muted">
              {'Yuklanmoqda...'}
            </Typography>
          ) : rows.length > 0 ? (
            <InfoListTable
              columns={historyColumns}
              rows={rows}
              rowKey={(row) => row.id}
              usePagination={false}
              showOrderColumn={false}
            />
          ) : (
            <Typography as="span" variant="caption" tone="muted">
              {"Ushbu mahsulot uchun bog'langan kirim topilmadi"}
            </Typography>
          )}
        </div>
      </div>
    </ModalLayout>
  );
}
