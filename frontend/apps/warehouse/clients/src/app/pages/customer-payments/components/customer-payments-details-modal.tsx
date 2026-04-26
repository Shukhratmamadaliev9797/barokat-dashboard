import {
  ContainerCard,
  DeleteIcon,
  IconOutlineButton,
  ModalLayout,
  SectionContainer,
  Typography,
} from '@frontend-nx2/ui';
import type { CustomerPaymentItem } from '../../../services/clients.api';

type CustomerPaymentsDetailsModalProps = {
  isOpen: boolean;
  row: CustomerPaymentItem | null;
  paymentTypeLabel: (value: CustomerPaymentItem['paymentType']) => string;
  onClose: () => void;
  onDelete: (row: CustomerPaymentItem) => void;
};

const cardStyle = {
  borderColor: 'var(--color-slate-border)',
  backgroundColor: 'var(--color-panel)',
  color: 'var(--color-title)',
} as const;

function formatAmount(row: CustomerPaymentItem | null): string {
  const amount = Number(row?.customerAmount ?? 0);
  const suffix =
    row?.paymentType === 'DOLLAR'
      ? 'USD'
      : row?.paymentType === 'KARTA'
        ? 'KARTA'
        : 'UZS';
  return `${amount.toLocaleString('ru-RU')} ${suffix}`;
}

export function CustomerPaymentsDetailsModal({
  isOpen,
  row,
  paymentTypeLabel,
  onClose,
  onDelete,
}: CustomerPaymentsDetailsModalProps) {
  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={onClose}
      title="To'lov tafsilotlari"
      width="48rem"
    >
      <div className="space-y-3">
        <SectionContainer
          label="Asosiy ma'lumot"
          containerClassName="p-3"
          containerStyle={cardStyle}
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <ContainerCard className="gap-1" style={cardStyle}>
              <Typography variant="caption" tone="muted">
                Sana
              </Typography>
              <Typography as="div" variant="body" tone="title">
                {row ? new Date(row.paymentDate).toLocaleString('uz-UZ') : '-'}
              </Typography>
            </ContainerCard>
            <ContainerCard className="gap-1" style={cardStyle}>
              <Typography variant="caption" tone="muted">
                Foydalanuvchi
              </Typography>
              <Typography as="div" variant="body" tone="title">
                {row?.createdByUser || '-'}
              </Typography>
            </ContainerCard>
          </div>
        </SectionContainer>

        <SectionContainer
          label="To'lov ma'lumoti"
          containerClassName="p-3"
          containerStyle={cardStyle}
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <ContainerCard className="gap-1" style={cardStyle}>
              <Typography variant="caption" tone="muted">
                Hujjat raqami
              </Typography>
              <Typography as="div" variant="body" tone="title">
                {row?.documentNumber || '-'}
              </Typography>
            </ContainerCard>
            <ContainerCard className="gap-1" style={cardStyle}>
              <Typography variant="caption" tone="muted">
                Xaridor
              </Typography>
              <Typography as="div" variant="body" tone="title">
                {row?.clientName || '-'}
              </Typography>
            </ContainerCard>
          </div>
        </SectionContainer>

        <SectionContainer
          label="Hisob-kitob"
          containerClassName="p-3"
          containerStyle={cardStyle}
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <ContainerCard className="gap-1" style={cardStyle}>
              <Typography variant="caption" tone="muted">
                To'lov turi
              </Typography>
              <Typography as="div" variant="body" tone="title">
                {row ? paymentTypeLabel(row.paymentType) : '-'}
              </Typography>
            </ContainerCard>
            <ContainerCard className="gap-1" style={cardStyle}>
              <Typography variant="caption" tone="muted">
                To'langan summa
              </Typography>
              <Typography as="div" variant="body" tone="title">
                {formatAmount(row)}
              </Typography>
            </ContainerCard>
          </div>
        </SectionContainer>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
          <IconOutlineButton
            type="button"
            label="O'chirish"
            size="sm"
            icon={<DeleteIcon size={16} />}
            iconColor="var(--color-red)"
            onClick={() => {
              if (!row) return;
              onClose();
              onDelete(row);
            }}
          />
        </div>
      </div>
    </ModalLayout>
  );
}

