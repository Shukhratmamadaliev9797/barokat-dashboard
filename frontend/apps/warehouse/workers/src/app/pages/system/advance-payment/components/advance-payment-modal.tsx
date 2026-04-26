import {
  ChevronRightIcon,
  ContainerCard,
  DeleteIcon,
  EditIcon,
  IconOutlineButton,
  ModalLayout,
  SearchSelectInput,
  SectionContainer,
  Typography,
} from '@frontend-nx2/ui';
import type { AdvancePaymentEntryType } from '../types';
import { advancePaymentInputStyle, formatMoney } from '../utils/advance-payment.utils';

type AdvancePaymentModalProps = {
  isOpen: boolean;
  isSaving: boolean;
  nowLabel: string;
  currentUser: string;
  workerName: string;
  workerSalary: number;
  currentRemainingSalary: number;
  amountInput: string;
  payableSalary: number;
  note: string;
  entryType: AdvancePaymentEntryType;
  onClose: () => void;
  onSubmit: () => void;
  onOpenWorkerSearch: () => void;
  onEntryTypeChange: (value: AdvancePaymentEntryType) => void;
  onAmountInputChange: (value: string) => void;
  onNoteChange: (value: string) => void;
};

export function AdvancePaymentModal({
  isOpen,
  isSaving,
  nowLabel,
  currentUser,
  workerName,
  workerSalary,
  currentRemainingSalary,
  amountInput,
  payableSalary,
  note,
  entryType,
  onClose,
  onSubmit,
  onOpenWorkerSearch,
  onEntryTypeChange,
  onAmountInputChange,
  onNoteChange,
}: AdvancePaymentModalProps) {
  const isPayableSalaryNegative = payableSalary < 0;

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={onClose}
      title="Hodimga to'lov"
      width="56rem"
      footer={
        <div className="flex flex-wrap items-center justify-end gap-3">
          <IconOutlineButton
            type="button"
            label="Bekor qilish"
            size="sm"
            icon={<DeleteIcon size={16} />}
            iconColor="var(--color-red)"
            disabled={isSaving}
            onClick={onClose}
          />
          <IconOutlineButton
            type="button"
            label={isSaving ? 'Saqlanmoqda...' : 'Saqlash'}
            size="sm"
            icon={<EditIcon size={16} />}
            iconColor="var(--color-cyan-accent)"
            disabled={isSaving}
            onClick={onSubmit}
          />
        </div>
      }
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
                {nowLabel}
              </Typography>
            </ContainerCard>
            <ContainerCard className="gap-1" style={advancePaymentInputStyle}>
              <Typography variant="caption" tone="muted">
                Foydalanuvchi
              </Typography>
              <Typography as="div" variant="body" tone="title">
                {currentUser}
              </Typography>
            </ContainerCard>
          </div>
        </SectionContainer>

        <SectionContainer
          label="Hodim"
          containerClassName="p-3"
          containerStyle={advancePaymentInputStyle}
        >
          <SearchSelectInput
            readOnly
            required
            label="Hodim qidirish"
            value={workerName}
            onChange={() => undefined}
            onClick={onOpenWorkerSearch}
            placeholder="Hodim tanlang"
            className="cursor-pointer"
            inputClassName="cursor-pointer"
            inputStyle={advancePaymentInputStyle}
          />
        </SectionContainer>

        <SectionContainer
          label="To'lov turi"
          containerClassName="p-3"
          containerStyle={advancePaymentInputStyle}
        >
          <div className="space-y-2">
            <Typography variant="caption" tone="muted">
              To&apos;lov turi
            </Typography>
            <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
              <IconOutlineButton
                type="button"
                label="Avans to'lovi"
                size="sm"
                className="h-10 w-full justify-start"
                icon={<ChevronRightIcon size={16} />}
                iconColor={
                  entryType === 'advance'
                    ? 'var(--color-cyan-accent)'
                    : 'var(--color-slate-border)'
                }
                borderColor={
                  entryType === 'advance'
                    ? 'var(--color-cyan-accent)'
                    : 'var(--color-slate-border)'
                }
                onClick={() => onEntryTypeChange('advance')}
              />
              <IconOutlineButton
                type="button"
                label="Oylik to'lovi"
                size="sm"
                className="h-10 w-full justify-start"
                icon={<ChevronRightIcon size={16} />}
                iconColor={
                  entryType === 'salary'
                    ? 'var(--color-cyan-accent)'
                    : 'var(--color-slate-border)'
                }
                borderColor={
                  entryType === 'salary'
                    ? 'var(--color-cyan-accent)'
                    : 'var(--color-slate-border)'
                }
                onClick={() => onEntryTypeChange('salary')}
              />
            </div>
          </div>
        </SectionContainer>

        <SectionContainer
          label="Hisob-kitob"
          containerClassName="p-3"
          containerStyle={advancePaymentInputStyle}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'nowrap',
              gap: '12px',
            }}
          >
            <div style={{ flex: '1 1 0', minWidth: 0 }}>
              <SearchSelectInput
                disabled
                label="Umumiy oylik"
                value={formatMoney(workerSalary)}
                onChange={() => undefined}
                inputStyle={advancePaymentInputStyle}
              />
            </div>
            <div style={{ flex: '1 1 0', minWidth: 0 }}>
              <SearchSelectInput
                disabled
                label="Hozir qolgani qancha"
                value={formatMoney(currentRemainingSalary)}
                onChange={() => undefined}
                inputStyle={advancePaymentInputStyle}
              />
            </div>
            <div style={{ flex: '1 1 0', minWidth: 0 }}>
              <SearchSelectInput
                required
                label="To&apos;lanadigan summa"
                value={amountInput}
                onChange={onAmountInputChange}
                placeholder="0"
                inputStyle={advancePaymentInputStyle}
              />
            </div>
            <div style={{ flex: '1 1 0', minWidth: 0 }}>
              <SearchSelectInput
                disabled
                label="To&apos;lanishi kerak bo&apos;lgan oylik"
                value={formatMoney(payableSalary)}
                onChange={() => undefined}
                inputStyle={advancePaymentInputStyle}
                inputClassName={isPayableSalaryNegative ? 'text-red-600 font-semibold' : ''}
              />
            </div>
          </div>
        </SectionContainer>

        <SectionContainer
          label="Izoh"
          containerClassName="p-3"
          containerStyle={advancePaymentInputStyle}
        >
          <SearchSelectInput
            label="Izoh"
            value={note}
            onChange={onNoteChange}
            placeholder="Izoh (ixtiyoriy)"
            inputStyle={advancePaymentInputStyle}
          />
        </SectionContainer>
      </div>
    </ModalLayout>
  );
}
