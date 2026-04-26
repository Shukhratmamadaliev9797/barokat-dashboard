import {
  InfoListTable,
  ModalLayout,
  SectionContainer,
  Typography,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import type { CashFlowItem, CashFlowLineItem } from '../types/cash-flow.types';
import {
  formatAmount,
  formatDateTime,
  paymentMethodLabel,
  resolveUsdRate,
} from '../utils/cash-flow.utils';
import { CashFlowInfoCard } from './cash-flow-info-card';

type Props = {
  selected: CashFlowItem | null;
  userDisplayName: string;
  fallbackUsdRate: number | null;
  onClose: () => void;
};

export function CashFlowDetailsModal({
  selected,
  userDisplayName,
  fallbackUsdRate,
  onClose,
}: Props) {
  const lineColumns: InfoListTableColumn<CashFlowLineItem>[] = [
    {
      key: 'action',
      header: 'Amal',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {row.action}
        </Typography>
      ),
    },
    {
      key: 'flowType',
      header: 'Tur',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {row.flowType === 'KIRIM' ? 'Kirim' : 'Chiqim'}
        </Typography>
      ),
    },
    {
      key: 'paymentMethod',
      header: "To'lov turi",
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {paymentMethodLabel(row.paymentMethod)}
        </Typography>
      ),
    },
    {
      key: 'amount',
      header: 'Summasi',
      align: 'right',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {formatAmount(row.amount)} {row.currency}
        </Typography>
      ),
    },
    {
      key: 'note',
      header: 'Izoh',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {String(row.note ?? '').trim() || '-'}
        </Typography>
      ),
    },
  ];

  return (
    <ModalLayout
      isOpen={Boolean(selected)}
      onClose={onClose}
      title="Kassa kirim chiqimi"
      widthClassName="max-w-4xl"
    >
      {selected ? (
        <div className="space-y-4">
          <SectionContainer label="Hujjat ma'lumotlari">
            <div className="grid gap-3 md:grid-cols-3">
              <CashFlowInfoCard
                label="Sana"
                value={formatDateTime(selected.documentDate)}
              />
              <CashFlowInfoCard
                label="Foydalanuvchi"
                value={selected.confirmedBy || userDisplayName || '-'}
              />
              <CashFlowInfoCard
                label="Dollar kursi"
                value={resolveUsdRate(selected, fallbackUsdRate)}
              />
            </div>
          </SectionContainer>

          <InfoListTable
            columns={lineColumns}
            rows={selected.lines ?? []}
            rowKey={(row) => row.id}
            showCodeColumn={false}
            usePagination={false}
          />
        </div>
      ) : null}
    </ModalLayout>
  );
}
