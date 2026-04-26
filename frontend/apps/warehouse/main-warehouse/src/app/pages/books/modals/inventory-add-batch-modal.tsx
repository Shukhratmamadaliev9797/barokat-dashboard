import { DeleteIcon, EditIcon, IconOutlineButton, Typography } from '@frontend-nx2/ui';
import { InventoryAddBatchForm } from './components/inventory-add-batch-form';
import { useInventoryAddBatchModal } from './hooks/use-inventory-add-batch-modal';

type Props = {
  t: (key: string) => string;
  variantId: number;
  open: boolean;
  onClose: () => void;
  onSaved: () => Promise<void>;
};

export function InventoryAddBatchModal({ t, variantId, open, onClose, onSaved }: Props) {
  const controller = useInventoryAddBatchModal({ t, variantId, onClose, onSaved });
  const cardStyle = {
    backgroundColor: 'var(--color-panel-strong)',
    borderColor: 'var(--color-white-faint)',
  } as const;
  const inputStyle = {
    borderColor: 'var(--color-slate-border)',
    backgroundColor: 'var(--color-panel)',
    color: 'var(--color-title)',
  } as const;
  const dropdownStyle = {
    borderColor: 'var(--color-slate-border)',
    backgroundColor: 'var(--color-panel-strong)',
  } as const;
  const dropdownButtonStyle = { color: 'var(--color-title)' } as const;
  const overlayStyle = { backgroundColor: 'var(--color-black-medium)' } as const;

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      style={overlayStyle}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl rounded-xl border p-5"
        style={cardStyle}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="space-y-4">
          <Typography variant="h5" tone="white">
            {t('app.inventory.addBatchButton')}
          </Typography>

          <InventoryAddBatchForm
            t={t}
            cardStyle={cardStyle}
            inputStyle={inputStyle}
            dropdownStyle={dropdownStyle}
            dropdownButtonStyle={dropdownButtonStyle}
            supplierId={controller.supplierId}
            setSupplierId={controller.setSupplierId}
            quantity={controller.quantity}
            setQuantity={controller.setQuantity}
            purchaseCurrency={controller.purchaseCurrency}
            setPurchaseCurrency={controller.setPurchaseCurrency}
            purchasePrice={controller.purchasePrice}
            setPurchasePrice={controller.setPurchasePrice}
            sellingPrice={controller.sellingPrice}
            setSellingPrice={controller.setSellingPrice}
            averagePrice={controller.averagePrice}
            setAveragePrice={controller.setAveragePrice}
            wholesalePrice={controller.wholesalePrice}
            setWholesalePrice={controller.setWholesalePrice}
            receivedAt={controller.receivedAt}
            setReceivedAt={controller.setReceivedAt}
          />

          {controller.error ? (
            <Typography variant="caption" tone="warning">
              {controller.error}
            </Typography>
          ) : null}
          <div className="flex items-center justify-end gap-2">
            <IconOutlineButton
              label={t('common.cancel')}
              size="sm"
              icon={<DeleteIcon size={16} />}
              iconColor="var(--color-red)"
              onClick={onClose}
            />
            <IconOutlineButton
              label={controller.isSaving ? t('common.sending') : t('common.submit')}
              size="sm"
              icon={<EditIcon size={16} />}
              iconColor="var(--color-cyan-accent)"
              onClick={() => void controller.save()}
              disabled={controller.isSaving}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
