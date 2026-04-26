import { ModalLayout, Typography } from '@frontend-nx2/ui';
import { useEffect, useState, type CSSProperties } from 'react';
import type { OnlineShopUserRow } from '../types/online-shop-users.types';
import { formatUsersDate } from '../utils/online-shop-users.utils';

type Props = {
  user: OnlineShopUserRow | null;
  overlayStyle: CSSProperties;
  modalStyle: CSSProperties;
  panelStyle: CSSProperties;
  onSaveStoreUser: (id: number, storeUser: boolean) => Promise<boolean>;
  onClose: () => void;
};

export function OnlineShopUserDetailsModal({
  user,
  overlayStyle: _overlayStyle,
  modalStyle: _modalStyle,
  panelStyle,
  onSaveStoreUser,
  onClose,
}: Props) {
  const [storeUser, setStoreUser] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    setStoreUser(user.storeUser);
    setSaving(false);
  }, [user]);

  if (!user) return null;

  const handleStoreUserChange = async (nextValue: boolean) => {
    if (saving) return;
    if (nextValue === storeUser) return;

    const previous = storeUser;
    setStoreUser(nextValue);
    setSaving(true);
    try {
      const ok = await onSaveStoreUser(user.id, nextValue);
      if (!ok) {
        setStoreUser(previous);
        return;
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <ModalLayout
      isOpen={Boolean(user)}
      onClose={onClose}
      title="Foydalanuvchi tafsilotlari"
      widthClassName="max-w-xl"
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Info
            title="F.I.Sh"
            value={user.name}
            style={panelStyle}
            className="md:col-span-2"
          />
          <Info title="Telefon raqam" value={user.phone} style={panelStyle} />
          <Info
            title="Ro'yxatdan o'tgan sana"
            value={formatUsersDate(user.registeredAt)}
            style={panelStyle}
          />
          <Info
            title="Elektron pochta"
            value={user.email}
            style={panelStyle}
            className="md:col-span-2"
          />

          <Info title="Viloyat" value={user.region} style={panelStyle} />
          <Info title="Tuman" value={user.district} style={panelStyle} />

          <div className="space-y-1 rounded-lg border p-3" style={panelStyle}>
            <Typography variant="caption" tone="muted">
              Doimiy foydalanuvchi
            </Typography>
            <select
              value={storeUser ? 'ha' : "yo'q"}
              onChange={(event) => {
                void handleStoreUserChange(event.target.value === 'ha');
              }}
              className="h-10 w-full rounded-lg border px-3 text-sm focus-accent"
              style={panelStyle}
              disabled={saving}
            >
              <option value="yo'q">Yo&apos;q</option>
              <option value="ha">Ha</option>
            </select>
          </div>
          <Info
            title="Narx turi"
            value={storeUser ? 'ulgurji' : 'chakana'}
            style={panelStyle}
          />
        </div>
      </div>
    </ModalLayout>
  );
}

function Info({
  title,
  value,
  style,
  className,
}: {
  title: string;
  value: string;
  style: CSSProperties;
  className?: string;
}) {
  return (
    <div className={`space-y-1 rounded-lg border p-3 ${className ?? ''}`} style={style}>
      <Typography variant="caption" tone="muted">
        {title}
      </Typography>
      <Typography variant="label" tone="title">
        {value || '-'}
      </Typography>
    </div>
  );
}
