import {
  ContainerCard,
  DeleteIcon,
  EditIcon,
  FilterSelect,
  IconOutlineButton,
  SearchSelectInput,
  SectionContainer,
  Typography,
} from '@frontend-nx2/ui';
import { BalanceCards, type BalanceCardItem } from '../../customer-refunds/components/create/balance-cards';
import type { PaymentTypeValue } from '../../customer-refunds/types/customer-refunds.types';

type InfoItem = { label: string; value: string };

type CustomerPaymentCreateFormProps = {
  infoItems: InfoItem[];
  labels: {
    customerLabel: string;
    customerPlaceholder: string;
    paymentTypeLabel: string;
    amountLabel: string;
    noteLabel: string;
    cancelLabel: string;
    saveLabel: string;
  };
  customerName: string;
  paymentType: PaymentTypeValue;
  customerAmount: string;
  note: string;
  balanceCards: BalanceCardItem[];
  remainCards: BalanceCardItem[];
  onCustomerClick: () => void;
  onPaymentTypeChange: (value: PaymentTypeValue) => void;
  onCustomerAmountChange: (value: string) => void;
  onNoteChange: (value: string) => void;
  onCancel: () => void;
  onSave: () => void;
};

export function CustomerPaymentCreateForm({
  infoItems,
  labels,
  customerName,
  paymentType,
  customerAmount,
  note,
  balanceCards,
  remainCards,
  onCustomerClick,
  onPaymentTypeChange,
  onCustomerAmountChange,
  onNoteChange,
  onCancel,
  onSave,
}: CustomerPaymentCreateFormProps) {
  const inputStyle = {
    borderColor: 'var(--color-slate-border)',
    backgroundColor: 'var(--color-panel)',
    color: 'var(--color-title)',
  } as const;
  const infoGridClass =
    infoItems.length === 3
      ? 'grid grid-cols-1 gap-3 md:grid-cols-3'
      : 'grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4';

  return (
    <div className="space-y-3 text-sm">
      <SectionContainer
        label="Asosiy ma'lumot"
        containerClassName="p-3"
        containerStyle={inputStyle}
      >
        <div className={infoGridClass}>
          {infoItems.map((item) => (
            <ContainerCard key={item.label} className="gap-1" style={inputStyle}>
              <Typography variant="caption" tone="muted">
                {item.label}
              </Typography>
              <Typography as="div" variant="body" tone="title">
                {item.value || '-'}
              </Typography>
            </ContainerCard>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer
        label={labels.customerLabel}
        containerClassName="p-3"
        containerStyle={inputStyle}
      >
        <SearchSelectInput
          readOnly
          required
          label={labels.customerLabel}
          value={customerName}
          onChange={() => undefined}
          onClick={onCustomerClick}
          placeholder={labels.customerPlaceholder}
          className="cursor-pointer"
          inputClassName="cursor-pointer"
          inputStyle={inputStyle}
        />
      </SectionContainer>

      <BalanceCards items={balanceCards} />

      <SectionContainer
        label="To'lov ma'lumoti"
        containerClassName="p-3"
        containerStyle={inputStyle}
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="space-y-1">
            <Typography variant="caption" tone="muted">
              {labels.paymentTypeLabel}
            </Typography>
            <FilterSelect
              value={paymentType}
              onChange={(value) => onPaymentTypeChange(value as PaymentTypeValue)}
              options={[
                { value: 'som', label: "So'm" },
                { value: 'dollar', label: 'Dollar' },
                { value: 'karta', label: 'Karta' },
              ]}
            />
          </div>
          <div className="space-y-1">
            <Typography variant="caption" tone="muted">
              {labels.amountLabel}
            </Typography>
            <SearchSelectInput
              required
              value={customerAmount}
              onChange={onCustomerAmountChange}
              placeholder={paymentType === 'dollar' ? '0.00' : '0'}
              inputStyle={inputStyle}
            />
          </div>
        </div>
      </SectionContainer>

      <BalanceCards items={remainCards} />

      <SectionContainer
        label="Izoh"
        containerClassName="p-3"
        containerStyle={inputStyle}
      >
        <SearchSelectInput
          label={labels.noteLabel}
          value={note}
          onChange={onNoteChange}
          placeholder="Izoh (ixtiyoriy)"
          inputStyle={inputStyle}
        />
      </SectionContainer>

      <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
        <IconOutlineButton
          type="button"
          label={labels.cancelLabel}
          size="sm"
          icon={<DeleteIcon size={16} />}
          iconColor="var(--color-red)"
          onClick={onCancel}
        />
        <IconOutlineButton
          type="button"
          label={labels.saveLabel}
          size="sm"
          icon={<EditIcon size={16} />}
          iconColor="var(--color-cyan-accent)"
          onClick={onSave}
        />
      </div>
    </div>
  );
}

