import {
  ContainerCard,
  DeleteIcon,
  EditIcon,
  EyeIcon,
  IconOutlineButton,
  ModalLayout,
  SectionContainer,
  Typography,
  UsersIcon,
} from '@frontend-nx2/ui';
import type { BranchPaymentRow } from '../types';
import {
  formatAmount,
  formatDate,
  paymentMethodLabel,
} from '../utils';

type BranchesPaymentsDetailsModalProps = {
  row: BranchPaymentRow | null;
  onClose: () => void;
  onOpenBranch: (row: BranchPaymentRow) => void;
  onOpenAktSverka: (row: BranchPaymentRow) => void;
  onEdit: (row: BranchPaymentRow) => void;
  onDelete: (row: BranchPaymentRow) => void;
};

const panelStyle = {
  borderColor: 'var(--color-slate-border)',
  backgroundColor: 'var(--color-panel)',
  color: 'var(--color-title)',
} as const;

export function BranchesPaymentsDetailsModal({
  row,
  onClose,
  onOpenBranch,
  onOpenAktSverka,
  onEdit,
  onDelete,
}: BranchesPaymentsDetailsModalProps) {
  return (
    <ModalLayout
      isOpen={row !== null}
      onClose={onClose}
      title="To'lov tafsilotlari"
      width="48rem"
    >
      {row ? (
        <div className="space-y-3">
          <SectionContainer
            label="Asosiy ma'lumot"
            containerClassName="p-3"
            containerStyle={panelStyle}
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <ContainerCard className="gap-1" style={panelStyle}>
                <Typography variant="caption" tone="muted">
                  Sana
                </Typography>
                <Typography as="div" variant="body" tone="title">
                  {formatDate(row.date)}
                </Typography>
              </ContainerCard>
              <ContainerCard className="gap-1" style={panelStyle}>
                <Typography variant="caption" tone="muted">
                  Foydalanuvchi
                </Typography>
                <Typography as="div" variant="body" tone="title">
                  {row.createdByName || '-'}
                </Typography>
              </ContainerCard>
            </div>
          </SectionContainer>

          <SectionContainer
            label="To'lov ma'lumoti"
            containerClassName="p-3"
            containerStyle={panelStyle}
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <ContainerCard className="gap-1" style={panelStyle}>
                <Typography variant="caption" tone="muted">
                  Hujjat raqami
                </Typography>
                <Typography as="div" variant="body" tone="title">
                  {row.documentNumber || row.id}
                </Typography>
              </ContainerCard>
              <ContainerCard className="gap-1" style={panelStyle}>
                <Typography variant="caption" tone="muted">
                  Fillial
                </Typography>
                <Typography as="div" variant="body" tone="title">
                  {row.branchName || '-'}
                </Typography>
              </ContainerCard>
            </div>
          </SectionContainer>

          <SectionContainer
            label="Hisob-kitob"
            containerClassName="p-3"
            containerStyle={panelStyle}
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <ContainerCard className="gap-1" style={panelStyle}>
                <Typography variant="caption" tone="muted">
                  To'lov turi
                </Typography>
                <Typography as="div" variant="body" tone="title">
                  {paymentMethodLabel(row.paymentMethod)}
                </Typography>
              </ContainerCard>
              <ContainerCard className="gap-1" style={panelStyle}>
                <Typography variant="caption" tone="muted">
                  To'langan summa
                </Typography>
                <Typography as="div" variant="body" tone="title">
                  {formatAmount(row.amount)}
                </Typography>
              </ContainerCard>
            </div>
          </SectionContainer>

          <SectionContainer
            label="Izoh"
            containerClassName="p-3"
            containerStyle={panelStyle}
          >
            <ContainerCard className="gap-1" style={panelStyle}>
              <Typography variant="caption" tone="muted">
                Izoh
              </Typography>
              <Typography as="div" variant="body" tone="title">
                {row.note || '-'}
              </Typography>
            </ContainerCard>
          </SectionContainer>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
            <IconOutlineButton
              type="button"
              label="Fillial"
              size="sm"
              icon={<UsersIcon size={16} />}
              iconColor="var(--color-green)"
              onClick={() => onOpenBranch(row)}
            />
            <IconOutlineButton
              type="button"
              label="Akt-sverka"
              size="sm"
              icon={<EyeIcon size={16} />}
              iconColor="var(--color-cyan-accent)"
              onClick={() => onOpenAktSverka(row)}
            />
            {row.status !== 'cancelled' ? (
              <IconOutlineButton
                type="button"
                label="Tahrirlash"
                size="sm"
                icon={<EditIcon size={16} />}
                iconColor="var(--color-cyan-accent)"
                onClick={() => onEdit(row)}
              />
            ) : null}
            <IconOutlineButton
              type="button"
              label="O'chirish"
              size="sm"
              icon={<DeleteIcon size={16} />}
              iconColor="var(--color-red)"
              onClick={() => onDelete(row)}
            />
          </div>
        </div>
      ) : null}
    </ModalLayout>
  );
}
