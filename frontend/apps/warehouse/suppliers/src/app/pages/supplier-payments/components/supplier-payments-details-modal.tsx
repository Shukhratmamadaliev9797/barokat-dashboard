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
import { useTranslation } from '@frontend-nx2/i18n';
import type { SupplierPaymentListItem } from '../../suppliers/services/suppliers.api';
import type { SupplierPaymentsTextKeyPrefix } from '../types';
import {
  formatSupplierPaymentAmount,
  formatSupplierPaymentDate,
  supplierPaymentTypeLabel,
} from '../utils';

type Props = {
  textKeyPrefix: SupplierPaymentsTextKeyPrefix;
  row: SupplierPaymentListItem | null;
  onClose: () => void;
  onOpenSupplier: (row: SupplierPaymentListItem) => void;
  onOpenActSverka: (row: SupplierPaymentListItem) => void;
  onEdit: (row: SupplierPaymentListItem) => void;
  onDelete: (row: SupplierPaymentListItem) => void;
};

export function SupplierPaymentsDetailsModal({
  textKeyPrefix,
  row,
  onClose,
  onOpenSupplier,
  onOpenActSverka,
  onEdit,
  onDelete,
}: Props) {
  const { t } = useTranslation();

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
            containerStyle={cardStyle}
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <ContainerCard className="gap-1" style={cardStyle}>
                <Typography variant="caption" tone="muted">
                  Sana
                </Typography>
                <Typography as="div" variant="body" tone="title">
                  {formatSupplierPaymentDate(row.transactionDate)}
                </Typography>
              </ContainerCard>
              <ContainerCard className="gap-1" style={cardStyle}>
                <Typography variant="caption" tone="muted">
                  Foydalanuvchi
                </Typography>
                <Typography as="div" variant="body" tone="title">
                  -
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
                  {row.documentNumber || row.id}
                </Typography>
              </ContainerCard>
              <ContainerCard className="gap-1" style={cardStyle}>
                <Typography variant="caption" tone="muted">
                  Ta'minotchi
                </Typography>
                <Typography as="div" variant="body" tone="title">
                  {row.supplierName ||
                    t(`${textKeyPrefix}.table.unknownSupplier`)}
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
                  {supplierPaymentTypeLabel(row)}
                </Typography>
              </ContainerCard>
              <ContainerCard className="gap-1" style={cardStyle}>
                <Typography variant="caption" tone="muted">
                  To'langan summa
                </Typography>
                <Typography as="div" variant="body" tone="title">
                  {formatSupplierPaymentAmount(row.amount, row.currency)}
                </Typography>
              </ContainerCard>
            </div>
          </SectionContainer>

          <SectionContainer
            label="Izoh"
            containerClassName="p-3"
            containerStyle={cardStyle}
          >
            <ContainerCard className="gap-1" style={cardStyle}>
              <Typography as="div" variant="body" tone="title">
                {row.notes || '-'}
              </Typography>
            </ContainerCard>
          </SectionContainer>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
            <IconOutlineButton
              type="button"
              label="Ta'minotchi"
              size="sm"
              icon={<UsersIcon size={16} />}
              iconColor="var(--color-green)"
              onClick={() => onOpenSupplier(row)}
            />
            <IconOutlineButton
              type="button"
              label="Akt-sverka"
              size="sm"
              icon={<EyeIcon size={16} />}
              iconColor="var(--color-cyan-accent)"
              onClick={() => onOpenActSverka(row)}
            />
            <IconOutlineButton
              type="button"
              label="Tahrirlash"
              size="sm"
              icon={<EditIcon size={16} />}
              iconColor="var(--color-cyan-accent)"
              onClick={() => onEdit(row)}
            />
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

const cardStyle = {
  borderColor: 'var(--color-slate-border)',
  backgroundColor: 'var(--color-panel)',
  color: 'var(--color-title)',
} as const;
