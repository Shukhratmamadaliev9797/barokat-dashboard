import {
  InfoListTable,
  SearchSelectInput,
  SectionContainer,
  Typography,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import type { DiscountLine, IncomingLine } from '../types';
import { formatMoney } from '../utils';

type SupplierDiscountCreateLinesSectionProps = {
  incomingLinesColumns: InfoListTableColumn<IncomingLine>[];
  discountedLinesColumns: InfoListTableColumn<DiscountLine>[];
  leftLines: IncomingLine[];
  rightLines: DiscountLine[];
  loadingLines: boolean;
  incomingTotal: number;
  discountPercent: string;
  discountedIncomingTotal: number;
  onDiscountPercentChange: (value: string) => void;
};

export function SupplierDiscountCreateLinesSection({
  incomingLinesColumns,
  discountedLinesColumns,
  leftLines,
  rightLines,
  loadingLines,
  incomingTotal,
  discountPercent,
  discountedIncomingTotal,
  onDiscountPercentChange,
}: SupplierDiscountCreateLinesSectionProps) {
  return (
    <div className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1fr)_320px_minmax(0,1fr)]">
      <div className="space-y-2">
        <Typography variant="label" tone="title">
          Kirim mahsulotlari
        </Typography>
        <InfoListTable
          columns={incomingLinesColumns}
          rows={leftLines}
          rowKey={(row) => row.id}
          isLoading={loadingLines}
          loadingLabel="Yuklanmoqda..."
          emptyLabel="Kirim tanlang"
          usePagination={false}
          showOrderColumn={false}
        />
      </div>

      <SectionContainer label="Hisob-kitob" containerClassName="!p-3">
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
          <SearchSelectInput
            label="Umumiy kirim summasi"
            value={formatMoney(incomingTotal)}
            onChange={() => undefined}
            readOnly
            inputClassName="text-right"
            inputStyle={{ backgroundColor: 'var(--color-panel-muted)' }}
          />
          <SearchSelectInput
            label="Chegirma foizi"
            value={discountPercent}
            onChange={onDiscountPercentChange}
            placeholder="0"
            inputClassName="text-right"
          />
          <SearchSelectInput
            label="Hisoblangan umumiy kirim narxi"
            value={formatMoney(discountedIncomingTotal)}
            onChange={() => undefined}
            readOnly
            inputClassName="text-right"
            inputStyle={{ backgroundColor: 'var(--color-panel-muted)' }}
          />
        </div>
      </SectionContainer>

      <div className="space-y-2">
        <Typography variant="label" tone="title">
          Chegirma qo'llanadigan mahsulotlar
        </Typography>
        <InfoListTable
          columns={discountedLinesColumns}
          rows={rightLines}
          rowKey={(row) => row.id}
          emptyLabel="Kirim tanlang"
          usePagination={false}
          showOrderColumn={false}
        />
      </div>
    </div>
  );
}
