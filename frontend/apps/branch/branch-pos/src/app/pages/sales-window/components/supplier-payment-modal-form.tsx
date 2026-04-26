import { DeleteIcon, EditIcon, IconOutlineButton, ModalLayout, SupplierSearchModal, Typography } from '@frontend-nx2/ui';
import type { SupplierSearchMode } from '@frontend-nx2/ui';
import type { BalanceCardItem } from './supplier-payment-balance-cards';
import { SupplierPaymentBalanceCards } from './supplier-payment-balance-cards';
import type { PaymentType } from '../hooks/use-supplier-payment-modal-controller';

type InfoItem = { label: string; value: string };

type Props = {
  isOpen: boolean;
  onClose: () => void;
  loading: boolean;
  saving: boolean;
  infoItems: InfoItem[];
  selectedSupplierName: string;
  paymentType: PaymentType;
  amount: string;
  note: string;
  balanceCards: BalanceCardItem[];
  remainCards: BalanceCardItem[];
  searchOpen: boolean;
  searchQuery: string;
  searchMode: SupplierSearchMode;
  searchStatus: 'idle' | 'loading' | 'success' | 'error';
  filteredSupplierItems: Array<{ id: number; name: string; phone: string | null }>;
  selectedSupplierId: number;
  setSearchOpen: (value: boolean) => void;
  setSearchQuery: (value: string) => void;
  setSearchMode: (mode: SupplierSearchMode) => void;
  setSelectedSupplierId: (id: number) => void;
  setPaymentType: (type: PaymentType) => void;
  onAmountChange: (value: string) => void;
  setNote: (value: string) => void;
  onSubmit: () => void;
};

export function SupplierPaymentModalForm({
  isOpen,
  onClose,
  loading,
  saving,
  infoItems,
  selectedSupplierName,
  paymentType,
  amount,
  note,
  balanceCards,
  remainCards,
  searchOpen,
  searchQuery,
  searchMode,
  searchStatus,
  filteredSupplierItems,
  selectedSupplierId,
  setSearchOpen,
  setSearchQuery,
  setSearchMode,
  setSelectedSupplierId,
  setPaymentType,
  onAmountChange,
  setNote,
  onSubmit,
}: Props) {
  return (
    <>
      <ModalLayout isOpen={isOpen} onClose={onClose} title="Ta'minotchiga to'lov" width="50vw">
        <div className="space-y-3 text-sm">
          <div
            className="rounded-md border p-3"
            style={{ borderColor: 'var(--color-slate-border)', background: 'var(--color-panel)' }}
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
              {infoItems.map((item) => (
                <div key={item.label}>
                  <Typography variant="caption" tone="muted">
                    {item.label}
                  </Typography>
                  <input
                    disabled
                    value={item.value}
                    className="h-9 w-full rounded-md border px-2"
                    style={{
                      borderColor: 'var(--color-slate-border)',
                      background: 'var(--color-panel-muted)',
                      color: 'var(--color-title)',
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <Typography variant="caption" tone="muted">
              Ta'minotchi
            </Typography>
            <input
              readOnly
              value={selectedSupplierName}
              onClick={() => setSearchOpen(true)}
              placeholder={loading ? 'Yuklanmoqda...' : "Ta'minotchi tanlang"}
              className="h-9 w-full rounded-md border px-2 outline-none"
              style={{
                borderColor: 'var(--color-slate-border)',
                background: 'var(--color-panel)',
                color: 'var(--color-title)',
              }}
            />
          </div>

          <SupplierPaymentBalanceCards items={balanceCards} />

          <div className="rounded-md border p-3" style={{ borderColor: 'var(--color-slate-border)', background: 'var(--color-panel)' }}>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div>
                <Typography variant="caption" tone="muted">
                  To'lov turi
                </Typography>
                <select
                  className="h-9 w-full rounded-md border px-2 outline-none"
                  style={{
                    borderColor: 'var(--color-slate-border)',
                    background: 'var(--color-panel)',
                    color: 'var(--color-title)',
                  }}
                  value={paymentType}
                  onChange={(event) => setPaymentType(event.target.value as PaymentType)}
                >
                  <option value="som">So'm</option>
                  <option value="dollar">Dollar</option>
                  <option value="karta">Karta</option>
                </select>
              </div>
              <div>
                <Typography variant="caption" tone="muted">
                  Summasi
                </Typography>
                <input
                  className="h-9 w-full rounded-md border px-2 outline-none"
                  style={{
                    borderColor: 'var(--color-slate-border)',
                    background: 'var(--color-panel)',
                    color: 'var(--color-title)',
                  }}
                  value={amount}
                  onChange={(event) => onAmountChange(event.target.value)}
                  placeholder={paymentType === 'dollar' ? '0.00' : '0'}
                />
              </div>
            </div>
          </div>

          <SupplierPaymentBalanceCards items={remainCards} />

          <div>
            <Typography variant="caption" tone="muted">
              Izoh
            </Typography>
            <input
              className="h-9 w-full rounded-md border px-2 outline-none"
              style={{
                borderColor: 'var(--color-slate-border)',
                background: 'var(--color-panel)',
                color: 'var(--color-title)',
              }}
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
            <IconOutlineButton
              label="Bekor qilish"
              size="sm"
              icon={<DeleteIcon size={16} />}
              iconColor="var(--color-red)"
              onClick={onClose}
            />
            <IconOutlineButton
              label={saving ? 'Saqlanmoqda...' : 'Saqlash'}
              size="sm"
              icon={<EditIcon size={16} />}
              iconColor="var(--color-cyan-accent)"
              onClick={onSubmit}
            />
          </div>
        </div>
      </ModalLayout>

      <SupplierSearchModal
        isOpen={searchOpen}
        query={searchQuery}
        mode={searchMode}
        status={searchStatus}
        items={filteredSupplierItems}
        selectedId={selectedSupplierId || null}
        onQueryChange={setSearchQuery}
        onModeChange={setSearchMode}
        onClose={() => setSearchOpen(false)}
        onSelect={(item) => {
          setSelectedSupplierId(item.id);
          setSearchOpen(false);
        }}
      />
    </>
  );
}
