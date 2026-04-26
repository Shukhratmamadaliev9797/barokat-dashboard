import {
  ClientSearchModal,
  ContainerCard,
  DeleteIcon,
  EditIcon,
  FilterSelect,
  IconOutlineButton,
  ModalLayout,
  SearchSelectInput,
  SectionContainer,
  Typography,
  type ClientSearchMode,
  type ClientSearchStatus,
} from '@frontend-nx2/ui';
import type { BalanceCardItem } from './supplier-payment-balance-cards';
import { SupplierPaymentBalanceCards } from './supplier-payment-balance-cards';
import type { CustomerPaymentType } from '../hooks/use-customer-payment-modal-controller';

type InfoItem = { label: string; value: string };

type Props = {
  isOpen: boolean;
  onClose: () => void;
  loading: boolean;
  saving: boolean;
  infoItems: InfoItem[];
  selectedCustomerName: string;
  paymentType: CustomerPaymentType;
  amount: string;
  note: string;
  balanceCards: BalanceCardItem[];
  remainCards: BalanceCardItem[];
  searchOpen: boolean;
  searchQuery: string;
  searchMode: ClientSearchMode;
  searchStatus: ClientSearchStatus;
  filteredClientItems: Array<{ id: number; name: string; phone: string | null }>;
  selectedCustomerId: number;
  setSearchOpen: (value: boolean) => void;
  setSearchQuery: (value: string) => void;
  setSearchMode: (mode: ClientSearchMode) => void;
  setSelectedCustomerId: (id: number) => void;
  onPaymentTypeChange: (type: CustomerPaymentType) => void;
  onAmountChange: (value: string) => void;
  setNote: (value: string) => void;
  onSubmit: () => void;
};

export function CustomerPaymentModalForm({
  isOpen,
  onClose,
  loading,
  saving,
  infoItems,
  selectedCustomerName,
  paymentType,
  amount,
  note,
  balanceCards,
  remainCards,
  searchOpen,
  searchQuery,
  searchMode,
  searchStatus,
  filteredClientItems,
  selectedCustomerId,
  setSearchOpen,
  setSearchQuery,
  setSearchMode,
  setSelectedCustomerId,
  onPaymentTypeChange,
  onAmountChange,
  setNote,
  onSubmit,
}: Props) {
  const inputStyle = {
    borderColor: 'var(--color-slate-border)',
    backgroundColor: 'var(--color-panel)',
    color: 'var(--color-title)',
  } as const;

  return (
    <>
      <ModalLayout
        isOpen={isOpen}
        onClose={onClose}
        title="Xaridor to'lovi"
        width="50vw"
      >
        <div className="space-y-3 text-sm">
          <SectionContainer
            label="Asosiy ma'lumot"
            containerClassName="p-3"
            containerStyle={inputStyle}
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {infoItems.map((item) => (
                <ContainerCard
                  key={item.label}
                  className="gap-1"
                  style={inputStyle}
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
            label="Xaridor"
            containerClassName="p-3"
            containerStyle={inputStyle}
          >
            <SearchSelectInput
              readOnly
              required
              label="Xaridor"
              value={selectedCustomerName}
              onChange={() => undefined}
              onClick={() => setSearchOpen(true)}
              placeholder={loading ? 'Yuklanmoqda...' : 'Xaridor tanlang'}
              className="cursor-pointer"
              inputClassName="cursor-pointer"
              inputStyle={inputStyle}
            />
          </SectionContainer>

          <SupplierPaymentBalanceCards items={balanceCards} />

          <SectionContainer
            label="To'lov ma'lumoti"
            containerClassName="p-3"
            containerStyle={inputStyle}
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="space-y-1">
                <Typography variant="caption" tone="muted">
                  To'lov turi
                </Typography>
                <FilterSelect
                  value={paymentType}
                  onChange={(value) => onPaymentTypeChange(value as CustomerPaymentType)}
                  options={[
                    { value: 'som', label: "So'm" },
                    { value: 'dollar', label: 'Dollar' },
                    { value: 'karta', label: 'Karta' },
                  ]}
                />
              </div>
              <div className="space-y-1">
                <Typography variant="caption" tone="muted">
                  Summasi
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

          <SupplierPaymentBalanceCards items={remainCards} />

          <SectionContainer
            label="Izoh"
            containerClassName="p-3"
            containerStyle={inputStyle}
          >
            <SearchSelectInput
              label="Izoh"
              value={note}
              onChange={setNote}
              placeholder="Izoh (ixtiyoriy)"
              inputStyle={inputStyle}
            />
          </SectionContainer>

          <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
            <IconOutlineButton
              type="button"
              label="Bekor qilish"
              size="sm"
              icon={<DeleteIcon size={16} />}
              iconColor="var(--color-red)"
              onClick={onClose}
            />
            <IconOutlineButton
              type="button"
              label={saving ? 'Saqlanmoqda...' : 'Saqlash'}
              size="sm"
              icon={<EditIcon size={16} />}
              iconColor="var(--color-cyan-accent)"
              onClick={onSubmit}
            />
          </div>
        </div>
      </ModalLayout>

      <ClientSearchModal
        isOpen={searchOpen}
        query={searchQuery}
        mode={searchMode}
        status={searchStatus}
        items={filteredClientItems}
        selectedId={selectedCustomerId || null}
        onQueryChange={setSearchQuery}
        onModeChange={setSearchMode}
        onClose={() => setSearchOpen(false)}
        onSelect={(item) => {
          setSelectedCustomerId(item.id);
          setSearchOpen(false);
        }}
      />
    </>
  );
}
