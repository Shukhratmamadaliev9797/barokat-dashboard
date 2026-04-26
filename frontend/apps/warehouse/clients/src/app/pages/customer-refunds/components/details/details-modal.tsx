import {
  ContainerCard,
  DeleteIcon,
  EditIcon,
  IconOutlineButton,
  ModalLayout,
  SectionContainer,
  Typography,
  UsersIcon,
  EyeIcon,
} from '@frontend-nx2/ui';
import type { CustomerRefundRow } from '../../types/customer-refunds.types';

type CustomerRefundDetailsModalProps = {
  row: CustomerRefundRow | null;
  paymentTypeLabel: (value: CustomerRefundRow['paymentType']) => string;
  onClose: () => void;
  onOpenClient: (row: CustomerRefundRow) => void;
  onOpenActSverka: (row: CustomerRefundRow) => void;
  onEdit: (row: CustomerRefundRow) => void;
  onDelete: (row: CustomerRefundRow) => void;
};

const cardStyle = {
  borderColor: 'var(--color-slate-border)',
  backgroundColor: 'var(--color-panel)',
  color: 'var(--color-title)',
} as const;

function formatAmount(row: CustomerRefundRow | null): string {
  const amount = Number(row?.amount ?? 0);
  const suffix =
    row?.paymentType === 'DOLLAR'
      ? 'USD'
      : row?.paymentType === 'KARTA'
        ? 'KARTA'
        : 'UZS';
  return `${amount.toLocaleString('ru-RU')} ${suffix}`;
}

export function CustomerRefundDetailsModal({
  row,
  paymentTypeLabel,
  onClose,
  onOpenClient,
  onOpenActSverka,
  onEdit,
  onDelete,
}: CustomerRefundDetailsModalProps) {
  return (
    <ModalLayout
      isOpen={Boolean(row)}
      onClose={onClose}
      title="Qarz tafsilotlari"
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
                {row ? new Date(row.refundDate).toLocaleString('uz-UZ') : '-'}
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
          label="Qarz ma'lumoti"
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
                Qarz turi
              </Typography>
              <Typography as="div" variant="body" tone="title">
                {row ? paymentTypeLabel(row.paymentType) : '-'}
              </Typography>
            </ContainerCard>
            <ContainerCard className="gap-1" style={cardStyle}>
              <Typography variant="caption" tone="muted">
                Qarz summasi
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
            label="Xaridor"
            size="sm"
            icon={<UsersIcon size={16} />}
            iconColor="var(--color-green)"
            onClick={() => {
              if (!row) return;
              onClose();
              onOpenClient(row);
            }}
          />
          <IconOutlineButton
            type="button"
            label="Akt-sverka"
            size="sm"
            icon={<EyeIcon size={16} />}
            onClick={() => {
              if (!row) return;
              onClose();
              onOpenActSverka(row);
            }}
          />
          <IconOutlineButton
            type="button"
            label="Tahrirlash"
            size="sm"
            icon={<EditIcon size={16} />}
            onClick={() => {
              if (!row) return;
              onClose();
              onEdit(row);
            }}
          />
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
