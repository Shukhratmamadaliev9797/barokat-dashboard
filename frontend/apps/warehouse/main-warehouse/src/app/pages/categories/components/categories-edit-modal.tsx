/* eslint-disable smart-city/i18n-require-t, smart-city/typography-only-text */
import { DeleteIcon, EditIcon, IconOutlineButton, ModalLayout, Typography } from '@frontend-nx2/ui';
import type { CategoryEditForm, CategoryRow } from '../types/categories.types';

type Props = {
  isOpen: boolean;
  editTarget: CategoryRow | null;
  mainNameError?: string;
  editForm: CategoryEditForm;
  setEditForm: React.Dispatch<React.SetStateAction<CategoryEditForm>>;
  isSavingEdit: boolean;
  onClose: () => void;
  onSave: () => void;
  inputStyle: React.CSSProperties;
};

export function CategoriesEditModal({
  isOpen,
  editTarget,
  mainNameError,
  editForm,
  setEditForm,
  isSavingEdit,
  onClose,
  onSave,
  inputStyle,
}: Props) {
  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={onClose}
      title={editTarget ? `${editTarget.name} ni tahrirlash` : "Bo'limni tahrirlash"}
      widthClassName="max-w-xl"
      footer={
        <div className="flex items-center justify-end gap-2">
          <IconOutlineButton
            label="Bekor qilish"
            size="sm"
            icon={<DeleteIcon size={16} />}
            iconColor="var(--color-red)"
            onClick={onClose}
          />
          <IconOutlineButton
            label={isSavingEdit ? 'Saqlanmoqda...' : 'Saqlash'}
            size="sm"
            icon={<EditIcon size={16} />}
            iconColor="var(--color-cyan-accent)"
            onClick={onSave}
            disabled={isSavingEdit || editForm.mainName.trim().length === 0}
          />
        </div>
      }
    >
      <div className="space-y-4">
        <div className="space-y-1">
          <Typography variant="caption" tone="muted">
            Asosiy bo'lim
          </Typography>
          <input
            value={editForm.mainName}
            onChange={(event) => setEditForm((prev) => ({ ...prev, mainName: event.target.value }))}
            className="h-10 w-full rounded-md border px-3 text-sm outline-none"
            style={inputStyle}
          />
          {mainNameError ? (
            <Typography variant="caption" tone="warning">
              {mainNameError}
            </Typography>
          ) : null}
        </div>
        <div className="space-y-1">
          <Typography variant="caption" tone="muted">
            Sub bo'limlar
          </Typography>
          <div className="space-y-2">
            {editForm.subItems.map((subItem, index) => (
              <div
                key={subItem.id ? `edit-sub-${subItem.id}` : `edit-sub-new-${index}`}
                className="flex items-center gap-2"
              >
                <input
                  value={subItem.name}
                  onChange={(event) =>
                    setEditForm((prev) => ({
                      ...prev,
                      subItems: prev.subItems.map((item, itemIndex) =>
                        itemIndex === index ? { ...item, name: event.target.value } : item,
                      ),
                    }))
                  }
                  placeholder={`Sub bo'lim ${index + 1}`}
                  className="h-10 w-full rounded-md border px-3 text-sm outline-none"
                  style={inputStyle}
                />
                {editForm.subItems.length > 1 ? (
                  <button
                    type="button"
                    className="flex h-10 w-10 items-center justify-center rounded-md border transition-colors hover:brightness-110"
                    style={inputStyle}
                    onClick={() =>
                      setEditForm((prev) => ({
                        ...prev,
                        subItems: prev.subItems.filter((_, itemIndex) => itemIndex !== index),
                      }))
                    }
                  >
                    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                      <path d="M6 12h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                ) : null}
              </div>
            ))}
          </div>
          <button
            type="button"
            className="mt-2 inline-flex h-9 items-center rounded-md border px-3 text-sm font-medium transition-colors hover:brightness-110"
            style={inputStyle}
            onClick={() =>
              setEditForm((prev) => ({
                ...prev,
                subItems: [...prev.subItems, { name: '' }],
              }))
            }
          >
            +
          </button>
        </div>
        <div className="space-y-1">
          <Typography variant="caption" tone="muted">
            Tur
          </Typography>
          <select
            value={editForm.itemType}
            onChange={(event) =>
              setEditForm((prev) => ({ ...prev, itemType: event.target.value as 'book' | 'product' }))
            }
            className="h-10 w-full rounded-md border px-3 text-sm outline-none"
            style={inputStyle}
          >
            <option value="book">Kitob</option>
            <option value="product">Tovar</option>
          </select>
        </div>
      </div>
    </ModalLayout>
  );
}
