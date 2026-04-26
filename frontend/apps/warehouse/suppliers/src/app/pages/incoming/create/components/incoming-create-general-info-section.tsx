import {
  PaymentMethodSwitcher,
  SearchSelectInput,
  SectionContainer,
} from '@frontend-nx2/ui';
import type { CSSProperties } from 'react';

type IncomingCreateGeneralInfoSectionProps = {
  userLabel: string;
  createdAtLabel: string;
  currency: 'USD' | 'UZS';
  usdRate: string;
  onCurrencyChange: (value: 'USD' | 'UZS') => void;
  onUsdRateChange: (value: string) => void;
};

export function IncomingCreateGeneralInfoSection({
  userLabel,
  createdAtLabel,
  currency,
  usdRate,
  onCurrencyChange,
  onUsdRateChange,
}: IncomingCreateGeneralInfoSectionProps) {
  const stableGridStyle: CSSProperties = {
    display: 'grid',
    gap: '0.75rem',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  };

  return (
    <SectionContainer label="Umumiy ma'lumotlar" labelTone="title">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-4" style={stableGridStyle}>
        <SearchSelectInput
          label="Foydalanuvchi"
          value={userLabel}
          onChange={() => void 0}
          readOnly
          disabled
        />

        <SearchSelectInput
          label="Kirim sanasi va vaqti"
          type="datetime-local"
          value={createdAtLabel}
          onChange={() => void 0}
          readOnly
          disabled
        />

        <PaymentMethodSwitcher
          value={currency}
          onChange={(value) => onCurrencyChange(value as 'USD' | 'UZS')}
          allowedOptions={['USD', 'UZS']}
        />

        <SearchSelectInput
          label="Dollar kursi"
          required
          type="text"
          inputMode="decimal"
          value={usdRate}
          onChange={onUsdRateChange}
          placeholder="0.0000"
        />
      </div>
    </SectionContainer>
  );
}
