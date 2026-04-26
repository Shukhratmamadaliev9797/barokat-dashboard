import { DeleteIcon, EditIcon, IconOutlineButton, ModalLayout, Typography } from '@frontend-nx2/ui';
import { formatMoneyInputByCurrency } from '../utils';

type Props = {
  productName?: string;
  isOpen: boolean;
  salePriceInput: string;
  setSalePriceInput: (next: string) => void;
  retailPriceInput: string;
  setRetailPriceInput: (next: string) => void;
  savingPrice: boolean;
  canSaveSellingPrice: boolean;
  onClose: () => void;
  onSave: () => void;
};

export function BranchInventoryPriceModal({
  productName,
  isOpen,
  salePriceInput,
  setSalePriceInput,
  retailPriceInput,
  setRetailPriceInput,
  savingPrice,
  canSaveSellingPrice,
  onClose,
  onSave,
}: Props) {
  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={onClose}
      title="Sotish narxlarini o'zgartirish"
      footer={
        <div className="flex flex-wrap items-center justify-end gap-2">
          <IconOutlineButton
            type="button"
            size="sm"
            label="Bekor qilish"
            icon={<DeleteIcon size={16} />}
            iconColor="var(--color-red)"
            disabled={savingPrice}
            onClick={onClose}
          />
          <IconOutlineButton
            type="button"
            size="sm"
            label={savingPrice ? 'Saqlanmoqda...' : 'Saqlash'}
            icon={<EditIcon size={16} />}
            iconColor="var(--color-cyan-accent)"
            disabled={!canSaveSellingPrice}
            onClick={onSave}
          />
        </div>
      }
    >
      <div className="space-y-3">
        <Typography variant="caption" tone="muted">
          {productName ?? '-'}
        </Typography>

        <label className="block w-full space-y-1">
          <Typography as="span" variant="caption" tone="muted">
            3 narx
          </Typography>
          <input
            type="text"
            inputMode="decimal"
            value={salePriceInput}
            onChange={(event) =>
              setSalePriceInput(
                formatMoneyInputByCurrency(event.target.value, 'UZS', 2),
              )
            }
            className="focus-accent h-10 w-full rounded-lg border px-3 text-sm outline-none"
            style={{
              borderColor: 'var(--color-slate-border)',
              backgroundColor: 'var(--color-panel)',
              color: 'var(--color-title)',
            }}
          />
        </label>

        <label className="block w-full space-y-1">
          <Typography as="span" variant="caption" tone="muted">
            Chakana narxi
          </Typography>
          <input
            type="text"
            inputMode="decimal"
            value={retailPriceInput}
            onChange={(event) =>
              setRetailPriceInput(
                formatMoneyInputByCurrency(event.target.value, 'UZS', 2),
              )
            }
            className="focus-accent h-10 w-full rounded-lg border px-3 text-sm outline-none"
            style={{
              borderColor: 'var(--color-slate-border)',
              backgroundColor: 'var(--color-panel)',
              color: 'var(--color-title)',
            }}
          />
        </label>
      </div>
    </ModalLayout>
  );
}
