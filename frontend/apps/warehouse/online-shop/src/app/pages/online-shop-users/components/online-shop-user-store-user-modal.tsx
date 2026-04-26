import { DeleteIcon, EditIcon, IconOutlineButton, ModalLayout, Typography } from '@frontend-nx2/ui';
import { useEffect, useState } from 'react';
import type { OnlineShopUserRow } from '../types/online-shop-users.types';

type Props = {
  user: OnlineShopUserRow | null;
  onClose: () => void;
  onSave: (id: number, storeUser: boolean) => Promise<boolean>;
};

export function OnlineShopUserStoreUserModal({ user, onClose, onSave }: Props) {
  const [storeUser, setStoreUser] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    setStoreUser(user.storeUser);
    setSaving(false);
  }, [user]);

  if (!user) return null;

  const inputStyle = {
    borderColor: 'var(--color-slate-border)',
    backgroundColor: 'var(--color-panel)',
    color: 'var(--color-title)',
  } as const;

  const handleSave = async () => {
    if (saving) return;
    setSaving(true);
    try {
      const ok = await onSave(user.id, storeUser);
      if (!ok) {
        return;
      }
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalLayout
      isOpen={Boolean(user)}
      onClose={onClose}
      title="Doimiy foydalanuvchi holati"
      widthClassName="max-w-md"
    >
      <div className="space-y-4">
        <div className="space-y-1 rounded-lg border p-3" style={inputStyle}>
          <Typography variant="caption" tone="muted">
            Foydalanuvchi
          </Typography>
          <Typography variant="label" tone="title">
            {user.name}
          </Typography>
        </div>

        <div className="space-y-1 rounded-lg border p-3" style={inputStyle}>
          <Typography variant="caption" tone="muted">
            Doimiy foydalanuvchi
          </Typography>
          <select
            value={storeUser ? 'ha' : "yo'q"}
            onChange={(event) => setStoreUser(event.target.value === 'ha')}
            className="h-10 w-full rounded-lg border px-3 text-sm focus-accent"
            style={inputStyle}
            disabled={saving}
          >
            <option value="yo'q">Yo&apos;q</option>
            <option value="ha">Ha</option>
          </select>
        </div>
        <div className="flex justify-end gap-2">
          <IconOutlineButton
            type="button"
            size="sm"
            label="Bekor qilish"
            icon={<DeleteIcon size={16} />}
            iconColor="var(--color-red)"
            onClick={onClose}
            disabled={saving}
          />
          <IconOutlineButton
            type="button"
            size="sm"
            label={saving ? 'Saqlanmoqda...' : 'Saqlash'}
            icon={<EditIcon size={16} />}
            iconColor="var(--color-cyan-accent)"
            onClick={() => {
              void handleSave();
            }}
            disabled={saving}
          />
        </div>
      </div>
    </ModalLayout>
  );
}
