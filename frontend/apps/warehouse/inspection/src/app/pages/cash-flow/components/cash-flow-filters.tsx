import {
  DateRangePicker,
  FilterContainer,
  FilterField,
  FilterResetButton,
  FilterSelect,
  PaymentMethodSwitcher,
  type PaymentMethodSwitcherValue,
} from '@frontend-nx2/ui';

type Props = {
  paymentMethod: string;
  flowType: string;
  dateFrom: string;
  dateTo: string;
  usePaymentMethodSwitcher?: boolean;
  onPaymentMethodChange: (value: string) => void;
  onFlowTypeChange: (value: string) => void;
  onDateRangeChange: (from: string, to: string) => void;
  onReset: () => void;
};

export function CashFlowFilters({
  paymentMethod,
  flowType,
  dateFrom,
  dateTo,
  usePaymentMethodSwitcher = false,
  onPaymentMethodChange,
  onFlowTypeChange,
  onDateRangeChange,
  onReset,
}: Props) {
  const switcherValue: PaymentMethodSwitcherValue =
    paymentMethod === 'CASH_USD'
      ? 'USD'
      : paymentMethod === 'CARD'
        ? 'CARD'
        : 'UZS';

  return (
    <FilterContainer>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          gap: '12px',
        }}
      >
        <div style={{ flex: '0 1 340px', minWidth: '280px' }}>
          <DateRangePicker
            from={dateFrom}
            to={dateTo}
            onFromChange={(from) => onDateRangeChange(from, dateTo)}
            onToChange={(to) => onDateRangeChange(dateFrom, to)}
            className="min-w-0"
          />
        </div>

        <div style={{ flex: '1 1 220px', minWidth: '200px' }}>
          {usePaymentMethodSwitcher ? (
            <PaymentMethodSwitcher
              label="To'lov turi"
              value={switcherValue}
              onChange={(value) => {
                if (value === 'USD') onPaymentMethodChange('CASH_USD');
                else if (value === 'CARD') onPaymentMethodChange('CARD');
                else onPaymentMethodChange('CASH_UZS');
              }}
            />
          ) : (
            <FilterField label="To'lov turi">
              <FilterSelect
                value={paymentMethod}
                onChange={onPaymentMethodChange}
                options={[
                  { value: '', label: 'Barchasi' },
                  { value: 'CASH_UZS', label: "So'm (UZS)" },
                  { value: 'CASH_USD', label: 'Dollar (USD)' },
                  { value: 'CARD', label: 'Karta' },
                  { value: 'TRANSFER', label: "O'tkazma" },
                ]}
              />
            </FilterField>
          )}
        </div>

        <div style={{ flex: '1 1 180px', minWidth: '160px' }}>
          <FilterField label="Tur">
            <FilterSelect
              value={flowType}
              onChange={onFlowTypeChange}
              options={[
                { value: '', label: 'Barchasi' },
                { value: 'KIRIM', label: 'Kirim' },
                { value: 'CHIQIM', label: 'Chiqim' },
              ]}
            />
          </FilterField>
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'flex-end' }}>
          <FilterResetButton onClick={onReset} />
        </div>
      </div>
    </FilterContainer>
  );
}
