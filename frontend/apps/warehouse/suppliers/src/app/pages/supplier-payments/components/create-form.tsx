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
import { BalanceCards, type BalanceCardItem } from './balance-cards';

type InfoItem = { label: string; value: string };

type Props = {
  infoItems: InfoItem[];
  labels: {
    supplierLabel: string;
    supplierPlaceholder: string;
    paymentTypeLabel: string;
    amountLabel: string;
    noteLabel: string;
    cancelLabel: string;
    saveLabel: string;
  };
  supplierName: string;
  disableSupplierSelect?: boolean;
  paymentType: 'som' | 'dollar' | 'karta';
  amount: string;
  note: string;
  balanceCards: BalanceCardItem[];
  remainCards: BalanceCardItem[];
  onSupplierClick: () => void;
  onPaymentTypeChange: (value: 'som' | 'dollar' | 'karta') => void;
  onAmountChange: (value: string) => void;
  onNoteChange: (value: string) => void;
  onCancel: () => void;
  onSave: () => void;
};

export function SupplierPaymentCreateForm({
  infoItems,
  labels,
  supplierName,
  disableSupplierSelect,
  paymentType,
  amount,
  note,
  balanceCards,
  remainCards,
  onSupplierClick,
  onPaymentTypeChange,
  onAmountChange,
  onNoteChange,
  onCancel,
  onSave,
}: Props) {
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
        label={labels.supplierLabel}
        containerClassName="p-3"
        containerStyle={inputStyle}
      >
        <SearchSelectInput
          readOnly
          required
          label={labels.supplierLabel}
          value={supplierName}
          onChange={() => undefined}
          onClick={() => {
            if (!disableSupplierSelect) onSupplierClick();
          }}
          placeholder={labels.supplierPlaceholder}
          disabled={Boolean(disableSupplierSelect)}
          className={!disableSupplierSelect ? 'cursor-pointer' : ''}
          inputClassName={!disableSupplierSelect ? 'cursor-pointer' : ''}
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
              onChange={(value) =>
                onPaymentTypeChange(value as 'som' | 'dollar' | 'karta')
              }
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
              value={amount}
              onChange={onAmountChange}
              placeholder={paymentType === 'dollar' ? '0.00' : '0'}
              inputStyle={inputStyle}
            />
          </div>
        </div>
      </SectionContainer>

      <BalanceCards items={remainCards} />

      <SectionContainer label="Izoh" containerClassName="p-3" containerStyle={inputStyle}>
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
