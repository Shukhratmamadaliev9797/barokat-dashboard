import { Typography } from '@frontend-nx2/ui';
import { useTranslation } from 'react-i18next';
import type {
  SaleBreakdownLine,
  SaleDocumentLine,
} from '../types/sales-history-details.types';
import { SalesHistoryBreakdownTable } from './sales-history-breakdown-table';
import { SalesHistoryLinesTable } from './sales-history-lines-table';

type SalesHistoryDetailsProductsSectionProps = {
  currency: string;
  lines: SaleDocumentLine[];
  isReturnView: boolean;
  isPartialReturn: boolean;
  returnedProductRows: SaleBreakdownLine[];
  remainingProductRows: SaleBreakdownLine[];
};

export function SalesHistoryDetailsProductsSection({
  currency,
  lines,
  isReturnView,
  isPartialReturn,
  returnedProductRows,
  remainingProductRows,
}: SalesHistoryDetailsProductsSectionProps) {
  const { t } = useTranslation();

  if (isReturnView) {
    return (
      <>
        <SalesHistoryBreakdownTable
          title="Qaytarilgan mahsulotlar ro'yxati"
          rows={returnedProductRows}
          currency={currency}
          emptyLabel="Qaytarilgan mahsulotlar topilmadi"
        />
        {isPartialReturn ? (
          <SalesHistoryBreakdownTable
            title="Qaytarilmagan mahsulotlar ro'yxati"
            rows={remainingProductRows}
            currency={currency}
            emptyLabel="Qaytarilmagan mahsulotlar topilmadi"
          />
        ) : null}
      </>
    );
  }

  return (
    <div className="space-y-2">
      <Typography as="h3" variant="label" tone="title">
        {t('app.pos.salesHistory.productsList', {
          defaultValue: "Mahsulotlar ro'yxati",
        })}
      </Typography>
      <SalesHistoryLinesTable lines={lines} currency={currency} />
    </div>
  );
}
