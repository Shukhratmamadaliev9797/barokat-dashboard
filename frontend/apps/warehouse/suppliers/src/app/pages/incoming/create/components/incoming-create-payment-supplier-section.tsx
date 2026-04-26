import { useTranslation } from '@frontend-nx2/i18n';
import {
  DateInput,
  SearchSelectInput,
  SectionContainer,
  Typography,
} from '@frontend-nx2/ui';
import type { CSSProperties } from 'react';

type IncomingCreatePaymentSupplierSectionProps = {
  supplierName: string;
  paymentAmount: string;
  dueDate: string;
  totalExtraCost: string;
  currency: 'USD' | 'UZS';
  onOpenSupplierSearch: () => void;
  onOpenCreateSupplier: () => void;
  onPaymentAmountChange: (value: string) => void;
  onDueDateChange: (value: string) => void;
  onTotalExtraCostChange: (value: string) => void;
};

export function IncomingCreatePaymentSupplierSection({
  supplierName,
  paymentAmount,
  dueDate,
  totalExtraCost,
  currency,
  onOpenSupplierSearch,
  onOpenCreateSupplier,
  onPaymentAmountChange,
  onDueDateChange,
  onTotalExtraCostChange,
}: IncomingCreatePaymentSupplierSectionProps) {
  const { t } = useTranslation();
  const stableGridStyle: CSSProperties = {
    display: 'grid',
    gap: '0.75rem',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  };

  return (
    <SectionContainer label="To'lov va ta'minotchi ma'lumotlari" labelTone="title">
      <div className="space-y-3">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-4" style={stableGridStyle}>
          <SearchSelectInput
            label="Ta'minotchi"
            required
            value={supplierName}
            onChange={() => void 0}
            readOnly
            placeholder="Ta'minotchini tanlang"
            onClick={onOpenSupplierSearch}
            showAddButton
            onAddClick={onOpenCreateSupplier}
          />

          <SearchSelectInput
            label="To'lov summasi"
            type="text"
            inputMode="decimal"
            value={paymentAmount}
            onChange={onPaymentAmountChange}
            placeholder="0.00"
          />

          <div className="space-y-1">
            <Typography variant="caption" tone="muted">
              {t('app.suppliers.form.term')}
            </Typography>
            <div className="w-full">
              <DateInput
                value={dueDate}
                onChange={onDueDateChange}
                placeholder="Sanani tanlang..."
                className="w-full"
              />
            </div>
          </div>

          <SearchSelectInput
            label="Umumiy qo'shimcha xarajat"
            type="text"
            inputMode={currency === 'USD' ? 'decimal' : 'numeric'}
            value={totalExtraCost}
            onChange={onTotalExtraCostChange}
            placeholder={currency === 'USD' ? 'Dollar' : "So'm"}
          />
        </div>
      </div>
    </SectionContainer>
  );
}
