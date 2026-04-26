import {
  DateRangePicker,
  FilterContainer,
  FilterField,
  FilterSelect,
} from '@frontend-nx2/ui';
import type {
  ProductTurnoverCurrency,
  ProductTurnoverPriceType,
} from '../../product-akt-sverka/services/product-akt-sverka.api';

type Props = {
  dateFrom: string;
  dateTo: string;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  priceType: ProductTurnoverPriceType;
  onPriceTypeChange: (value: ProductTurnoverPriceType) => void;
  currency: ProductTurnoverCurrency;
  onCurrencyChange: (value: ProductTurnoverCurrency) => void;
};

export function ProductTurnoverFilters({
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  priceType,
  onPriceTypeChange,
  currency,
  onCurrencyChange,
}: Props) {
  return (
    <FilterContainer>
      <div className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1.6fr)_220px_220px] xl:items-end">
        <div className="min-w-0">
          <DateRangePicker
            from={dateFrom}
            to={dateTo}
            onFromChange={onDateFromChange}
            onToChange={onDateToChange}
            className="min-w-0"
          />
        </div>
        <FilterField label="Narx turi">
          <FilterSelect
            value={priceType}
            onChange={(value) => onPriceTypeChange(value as ProductTurnoverPriceType)}
            options={[
              { value: 'incoming', label: 'Kirim narxi' },
              { value: 'wholesale', label: 'Ulgurji narxi' },
              { value: 'retail', label: 'Chakana narxi' },
              { value: 'price3', label: 'Narx 3' },
            ]}
          />
        </FilterField>
        <FilterField label="Valyuta">
          <FilterSelect
            value={currency}
            onChange={(value) => onCurrencyChange(value as ProductTurnoverCurrency)}
            options={[
              { value: 'UZS', label: "So'm" },
              { value: 'USD', label: 'Dollar' },
            ]}
          />
        </FilterField>
      </div>
    </FilterContainer>
  );
}
