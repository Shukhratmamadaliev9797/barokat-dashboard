import { DeleteIcon, EditIcon, IconOutlineButton, Typography } from '@frontend-nx2/ui';
import type { CSSProperties } from 'react';

type Props = {
  t: (key: string) => string;
  showModal: boolean;
  closeModal: () => void;
  inputStyle: CSSProperties;
  modalStyle: CSSProperties;
  overlayStyle: CSSProperties;
  newName: string;
  setNewName: (value: string) => void;
  newTelephone: string;
  setNewTelephone: (value: string) => void;
  newAddress: string;
  setNewAddress: (value: string) => void;
  saveSupplier: () => Promise<void>;
};

export function SupplierCreateModal({
  t,
  showModal,
  closeModal,
  inputStyle,
  modalStyle,
  overlayStyle,
  newName,
  setNewName,
  newTelephone,
  setNewTelephone,
  newAddress,
  setNewAddress,
  saveSupplier,
}: Props) {
  if (!showModal) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      style={overlayStyle}
      onClick={closeModal}
    >
      <div
        className="w-full max-w-xl rounded-xl border p-5"
        style={modalStyle}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="space-y-4">
          <Typography variant="label" tone="title">
            {t('app.inventoryAdd.supplierCreateTitle')}
          </Typography>
          <div className="space-y-1">
            <Typography variant="caption" tone="muted">
              {t('app.inventoryAdd.supplierName')}
            </Typography>
            <input
              value={newName}
              onChange={(event) => setNewName(event.target.value)}
              className="h-10 w-full rounded-lg border px-3 text-sm focus-accent"
              style={inputStyle}
            />
          </div>
          <div className="space-y-1">
            <Typography variant="caption" tone="muted">
              {t('app.inventoryAdd.telephone')}
            </Typography>
            <input
              value={newTelephone}
              onChange={(event) => setNewTelephone(event.target.value)}
              className="h-10 w-full rounded-lg border px-3 text-sm focus-accent"
              style={inputStyle}
            />
          </div>
          <div className="space-y-1">
            <Typography variant="caption" tone="muted">
              {t('app.inventoryAdd.address')}
            </Typography>
            <input
              value={newAddress}
              onChange={(event) => setNewAddress(event.target.value)}
              className="h-10 w-full rounded-lg border px-3 text-sm focus-accent"
              style={inputStyle}
            />
          </div>
          <div className="flex items-center justify-end gap-2">
            <IconOutlineButton
              type="button"
              size="sm"
              label={t('common.cancel')}
              icon={<DeleteIcon size={16} />}
              iconColor="var(--color-red)"
              onClick={closeModal}
            />
            <IconOutlineButton
              type="button"
              size="sm"
              label={t('common.submit')}
              icon={<EditIcon size={16} />}
              iconColor="var(--color-cyan-accent)"
              disabled={!newName.trim()}
              onClick={() => void saveSupplier()}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
