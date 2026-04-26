import { Typography } from '@frontend-nx2/ui';
import type { CSSProperties } from 'react';
import { useSupplierSelectField } from '../hooks/use-supplier-select-field';
import { SupplierCreateModal } from './supplier-create-modal';

type Props = {
  t: (key: string) => string;
  inputStyle: CSSProperties;
  cardStyle: CSSProperties;
  dropdownStyle: CSSProperties;
  dropdownButtonStyle: CSSProperties;
  supplierId?: number;
  setSupplierId: (value: number | undefined) => void;
};

export function SupplierSelectField({
  t,
  inputStyle,
  cardStyle,
  dropdownStyle,
  dropdownButtonStyle,
  supplierId,
  setSupplierId,
}: Props) {
  const controller = useSupplierSelectField({ supplierId, setSupplierId });
  const overlayStyle = {
    backgroundColor: 'var(--color-black-medium)',
  } as const;
  const modalStyle = {
    ...cardStyle,
    borderColor: 'var(--color-slate-border)',
  } as const;

  return (
    <>
      <div className="space-y-1" ref={controller.wrapRef}>
        <Typography variant="caption" tone="muted">
          {t('app.inventoryAdd.supplier')}
        </Typography>
        <input type="hidden" name="supplierId" value={supplierId ?? ''} />
        <div className="relative">
          <button
            type="button"
            onClick={() => controller.setShowOptions((prev) => !prev)}
            className="flex h-10 w-full items-center justify-between rounded-lg border px-3 text-sm focus-accent"
            style={inputStyle}
          >
            <Typography
              as="span"
              variant="caption"
              tone={controller.selectedSupplier ? 'title' : 'muted'}
            >
              {controller.selectedSupplier?.name ??
                t('app.inventoryAdd.supplierSelectPlaceholder')}
            </Typography>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          {controller.showOptions ? (
            <div
              className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-56 overflow-y-auto rounded-lg border p-1 shadow-xl"
              style={{
                ...dropdownStyle,
                backgroundColor: 'var(--color-panel-strong)',
                backdropFilter: 'none',
                opacity: 1,
              }}
            >
              <button
                type="button"
                className="mb-1 flex w-full items-center gap-2 rounded-md border px-3 py-2 text-left text-sm"
                style={{
                  borderColor: 'var(--color-blue-fade-20)',
                  backgroundColor: 'var(--color-blue-fade-10)',
                  color: 'var(--color-title)',
                }}
                onMouseDown={() => {
                  controller.setShowOptions(false);
                  controller.setShowModal(true);
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                <Typography as="span" variant="caption" tone="title">
                  {t('app.inventoryAdd.addNewSupplier')}
                </Typography>
              </button>

              {controller.suppliers.length ? (
                controller.suppliers.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onMouseDown={() => {
                      setSupplierId(item.id);
                      controller.setShowOptions(false);
                    }}
                    onMouseEnter={() => controller.setHovered(item.id)}
                    onMouseLeave={() => controller.setHovered(null)}
                    className="flex w-full rounded-md px-3 py-2 text-left text-sm transition-colors"
                    style={{
                      ...dropdownButtonStyle,
                      backgroundColor:
                        controller.hovered === item.id
                          ? 'var(--color-blue-fade-30)'
                          : 'transparent',
                    }}
                  >
                    <Typography as="span" variant="caption" tone="title">
                      {item.name}
                    </Typography>
                  </button>
                ))
              ) : (
                <Typography
                  as="span"
                  variant="caption"
                  tone="muted"
                  className="block px-3 py-2"
                >
                  {t('app.inventoryAdd.supplierNotFound')}
                </Typography>
              )}
            </div>
          ) : null}
        </div>
      </div>

      <SupplierCreateModal
        t={t}
        showModal={controller.showModal}
        closeModal={controller.closeModal}
        inputStyle={inputStyle}
        modalStyle={modalStyle}
        overlayStyle={overlayStyle}
        newName={controller.newName}
        setNewName={controller.setNewName}
        newTelephone={controller.newTelephone}
        setNewTelephone={controller.setNewTelephone}
        newAddress={controller.newAddress}
        setNewAddress={controller.setNewAddress}
        saveSupplier={controller.saveSupplier}
      />
    </>
  );
}
