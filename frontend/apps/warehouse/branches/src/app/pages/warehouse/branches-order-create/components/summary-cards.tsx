import {
  FilterSelect,
  SearchSelectInput,
  SectionContainer,
  Typography,
} from '@frontend-nx2/ui';
import type { BranchItem } from '../../../../services/branches.api';
import { formatMoney } from '../../branches-orders/data';

type BranchesOrderCreateSummaryCardsProps = {
  branches: BranchItem[];
  selectedBranchId: string;
  onSelectBranch: (value: string) => void;
  userLabel: string;
  orderItemsSum: number;
  panelStrongStyle: Record<string, string>;
  panelStyle: Record<string, string>;
  showFooter?: boolean;
  isBranchLocked?: boolean;
};

export function BranchesOrderCreateSummaryCards({
  branches,
  selectedBranchId,
  onSelectBranch,
  userLabel,
  orderItemsSum,
  panelStrongStyle: _panelStrongStyle,
  panelStyle: _panelStyle,
  showFooter = true,
  isBranchLocked = false,
}: BranchesOrderCreateSummaryCardsProps) {
  const selectedBranch =
    branches.find((item) => item.id === Number(selectedBranchId)) ?? null;

  return (
    <SectionContainer label="Yo&apos;nalish">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
          <SearchSelectInput
            label="Qayerdan"
            value="Asosiy ombor"
            onChange={() => {}}
            readOnly
          />
          <div className="space-y-1">
            <Typography variant="caption" tone="muted">
              Qayerga
            </Typography>
            <FilterSelect
              value={selectedBranchId}
              onChange={onSelectBranch}
              disabled={isBranchLocked}
              options={[
                { value: '', label: 'Filial tanlang' },
                ...branches.map((branch) => ({
                  value: String(branch.id),
                  label: branch.name,
                })),
              ]}
            />
          </div>
          <SearchSelectInput
            label="Sana"
            value={new Date().toLocaleString('uz-UZ')}
            onChange={() => {}}
            readOnly
          />
          <SearchSelectInput
            label="Foydalanuvchi"
            value={userLabel}
            onChange={() => {}}
            readOnly
          />
        </div>
        {showFooter ? (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3" style={{ borderColor: 'var(--color-slate-border)' }}>
            <Typography variant="caption" tone="muted">
              Tanlangan filial: {selectedBranch?.name || '-'}
            </Typography>
            <Typography variant="label" tone="title">
              Jami: {formatMoney(orderItemsSum)}
            </Typography>
          </div>
        ) : null}
    </SectionContainer>
  );
}
