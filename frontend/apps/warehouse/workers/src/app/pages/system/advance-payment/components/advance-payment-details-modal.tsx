import {
  ContainerCard,
  DeleteIcon,
  EditIcon,
  EyeIcon,
  IconOutlineButton,
  ModalLayout,
  SectionContainer,
  Typography,
} from '@frontend-nx2/ui';
import type { AdvancePayment } from '../../services/system-access.api';
import { advancePaymentInputStyle, formatMoney } from '../utils/advance-payment.utils';

type AdvancePaymentDetailsModalProps = {
  isOpen: boolean;
  row: AdvancePayment | null;
  onClose: () => void;
  onEdit: (row: AdvancePayment) => void;
  onDelete: (row: AdvancePayment) => void;
  onActSverka: (row: AdvancePayment) => void;
};

function toEntryTypeLabel(entryType: AdvancePayment['entryType']) {
  return entryType === 'salary' ? "Oylik to'lovi" : "Avans to'lovi";
}

export function AdvancePaymentDetailsModal({
  isOpen,
  row,
  onClose,
  onEdit,
  onDelete,
  onActSverka,
}: AdvancePaymentDetailsModalProps) {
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
          containerStyle={advancePaymentInputStyle}
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <ContainerCard className="gap-1" style={advancePaymentInputStyle}>
              <Typography variant="caption" tone="muted">
                Sana
              </Typography>
              <Typography as="div" variant="body" tone="title">
                {row ? new Date(row.paymentDate).toLocaleString('uz-UZ') : '-'}
              </Typography>
            </ContainerCard>
            <ContainerCard className="gap-1" style={advancePaymentInputStyle}>
              <Typography variant="caption" tone="muted">
                Foydalanuvchi
              </Typography>
              <Typography as="div" variant="body" tone="title">
                {row?.paidByUser || '-'}
              </Typography>
            </ContainerCard>
          </div>
        </SectionContainer>

        <SectionContainer
          label="To'lov ma'lumoti"
          containerClassName="p-3"
          containerStyle={advancePaymentInputStyle}
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <ContainerCard className="gap-1" style={advancePaymentInputStyle}>
              <Typography variant="caption" tone="muted">
                Hodim
              </Typography>
              <Typography as="div" variant="body" tone="title">
                {row?.employeeName || '-'}
              </Typography>
            </ContainerCard>
            <ContainerCard className="gap-1" style={advancePaymentInputStyle}>
              <Typography variant="caption" tone="muted">
                To'lov turi
              </Typography>
              <Typography as="div" variant="body" tone="title">
                {row ? toEntryTypeLabel(row.entryType) : '-'}
              </Typography>
            </ContainerCard>
          </div>
        </SectionContainer>

        <SectionContainer
          label="Hisob-kitob"
          containerClassName="p-3"
          containerStyle={advancePaymentInputStyle}
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <ContainerCard className="gap-1" style={advancePaymentInputStyle}>
              <Typography variant="caption" tone="muted">
                Oylik
              </Typography>
              <Typography as="div" variant="body" tone="title">
                {formatMoney(Number(row?.monthlySalarySnapshot ?? 0))}
              </Typography>
            </ContainerCard>
            <ContainerCard className="gap-1" style={advancePaymentInputStyle}>
              <Typography variant="caption" tone="muted">
                To'langan miqdor
              </Typography>
              <Typography as="div" variant="body" tone="title">
                {formatMoney(Number(row?.amount ?? 0))}
              </Typography>
            </ContainerCard>
          </div>
        </SectionContainer>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
          <IconOutlineButton
            type="button"
            label="Tahrirlash"
            size="sm"
            icon={<EditIcon size={16} />}
            iconColor="var(--color-cyan-accent)"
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
          <IconOutlineButton
            type="button"
            label="Akt-sverka"
            size="sm"
            icon={<EyeIcon size={16} />}
            iconColor="var(--color-cyan-accent)"
            onClick={() => {
              if (!row) return;
              onClose();
              onActSverka(row);
            }}
          />
        </div>
      </div>
    </ModalLayout>
  );
}
