/* eslint-disable smart-city/component-max-lines, smart-city/i18n-require-t */
import {
  ContainerCard,
  DeleteIcon,
  EditIcon,
  FilterSelect,
  IconOutlineButton,
  ModalLayout,
  SearchSelectInput,
  SectionContainer,
  Typography,
} from '@frontend-nx2/ui';
import { formatMoneyInputByCurrency } from '@frontend-nx2/ui';
import type { BranchItem } from '../../../../services/branches.api';
import { GlobalBranchSearchModal } from '../../../../components/global-branch-search-modal';
import type { BranchBalances, BranchPaymentRow, PaymentMethod } from '../types';
import { debtOwnerLabel, inputCurrencyByMethod } from '../utils';
import { BalanceCards } from './balance-cards';

type InfoItem = { label: string; value: string };

type BranchesPaymentsPaymentModalProps = {
  isOpen: boolean;
  editingRow: BranchPaymentRow | null;
  isSaving: boolean;
  balanceLoading: boolean;
  infoItems: InfoItem[];
  selectedBranchName: string;
  paymentMethod: PaymentMethod;
  amount: string;
  note: string;
  currentBalances: BranchBalances;
  remainBalances: BranchBalances;
  branchSearchOpen: boolean;
  branches: BranchItem[];
  selectedBranchId: number;
  onOpenBranchSearch: () => void;
  onCloseBranchSearch: () => void;
  onSelectBranch: (id: number) => void;
  onPaymentMethodChange: (value: PaymentMethod) => void;
  onAmountChange: (value: string) => void;
  onNoteChange: (value: string) => void;
  branchFieldError?: string;
  amountFieldError?: string;
  onClose: () => void;
  onSubmit: () => void;
};

export function BranchesPaymentsPaymentModal({
  isOpen,
  editingRow,
  isSaving,
  balanceLoading,
  infoItems,
  selectedBranchName,
  paymentMethod,
  amount,
  note,
  currentBalances,
  remainBalances,
  branchSearchOpen,
  branches,
  selectedBranchId,
  onOpenBranchSearch,
  onCloseBranchSearch,
  onSelectBranch,
  onPaymentMethodChange,
  onAmountChange,
  onNoteChange,
  branchFieldError,
  amountFieldError,
  onClose,
  onSubmit,
}: BranchesPaymentsPaymentModalProps) {
  const infoGridClassName =
    infoItems.length === 3
      ? 'grid grid-cols-1 gap-3 md:grid-cols-3'
      : 'grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4';

  return (
    <>
      <ModalLayout
        isOpen={isOpen}
        onClose={onClose}
        title={editingRow ? "To'lovni tahrirlash" : "Fillial to'lovi"}
        width="50vw"
      >
        <div className="space-y-3 text-sm">
          <SectionContainer
            label="Asosiy ma'lumot"
            containerClassName="p-3"
            containerStyle={panelStyle}
          >
            <div className={infoGridClassName}>
              {infoItems.map((item) => (
                <ContainerCard
                  key={item.label}
                  className="w-full gap-1"
                  style={panelStyle}
                >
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
            label="Fillial"
            containerClassName="p-3"
            containerStyle={panelStyle}
          >
            <SearchSelectInput
              readOnly
              required
              label="Fillial"
              errorText={branchFieldError}
              value={selectedBranchName}
              onChange={() => undefined}
              onClick={onOpenBranchSearch}
              placeholder="Fillial tanlang"
              className="cursor-pointer"
              inputClassName="cursor-pointer"
              inputStyle={panelStyle}
            />
          </SectionContainer>

          <BalanceCards
            items={[
              { key: 'uzs', label: debtOwnerLabel(currentBalances.uzs, 'UZS'), value: currentBalances.uzs },
              { key: 'usd', label: debtOwnerLabel(currentBalances.usd, 'USD'), value: currentBalances.usd },
              { key: 'card', label: debtOwnerLabel(currentBalances.card, 'KARTA'), value: currentBalances.card },
            ]}
          />
          {balanceLoading ? (
            <Typography variant="caption" tone="muted">
              Hisob yuklanmoqda...
            </Typography>
          ) : null}

          <SectionContainer
            label="To'lov ma'lumoti"
            containerClassName="p-3"
            containerStyle={panelStyle}
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="space-y-1">
                <Typography variant="caption" tone="muted">
                  To'lov turi
                </Typography>
                <FilterSelect
                  value={paymentMethod}
                  onChange={(value: string) =>
                    onPaymentMethodChange(value as PaymentMethod)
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
                  Summa
                </Typography>
                <SearchSelectInput
                  required
                  errorText={amountFieldError}
                  value={amount}
                  onChange={(value: string) => {
                    const currency = inputCurrencyByMethod(paymentMethod);
                    onAmountChange(formatMoneyInputByCurrency(value, currency, currency === 'USD' ? 2 : 0));
                  }}
                  placeholder={paymentMethod === 'dollar' ? '0.00' : '0'}
                  inputStyle={panelStyle}
                />
              </div>
            </div>
          </SectionContainer>

          <BalanceCards
            items={[
              { key: 'after-uzs', label: debtOwnerLabel(remainBalances.uzs, 'UZS'), value: remainBalances.uzs },
              { key: 'after-usd', label: debtOwnerLabel(remainBalances.usd, 'USD'), value: remainBalances.usd },
              { key: 'after-card', label: debtOwnerLabel(remainBalances.card, 'KARTA'), value: remainBalances.card },
            ]}
          />

          <SectionContainer label="Izoh" containerClassName="p-3" containerStyle={panelStyle}>
            <SearchSelectInput
              label="Izoh"
              value={note}
              onChange={onNoteChange}
              placeholder="Izoh (ixtiyoriy)"
              inputStyle={panelStyle}
            />
          </SectionContainer>

          <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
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
              label={isSaving ? 'Saqlanmoqda...' : editingRow ? 'Tahrirlashni saqlash' : 'Saqlash'}
              size="sm"
              icon={<EditIcon size={16} />}
              iconColor="var(--color-cyan-accent)"
              disabled={isSaving}
              onClick={onSubmit}
            />
          </div>
        </div>
      </ModalLayout>

      <GlobalBranchSearchModal
        isOpen={branchSearchOpen}
        branches={branches}
        selectedId={selectedBranchId || null}
        onClose={onCloseBranchSearch}
        onSelect={(branchId) => {
          onSelectBranch(branchId);
          onCloseBranchSearch();
        }}
      />
    </>
  );
}

const panelStyle = {
  borderColor: 'var(--color-slate-border)',
  background: 'var(--color-panel)',
  color: 'var(--color-title)',
} as const;
