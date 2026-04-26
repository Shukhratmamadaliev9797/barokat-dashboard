import { DeleteIcon, EditIcon, IconOutlineButton, Typography } from '@frontend-nx2/ui';
import type { CSSProperties, FormEvent } from 'react';
import type { UserFormState } from '../types/online-shop-users.types';
import {
  UserModalCheckbox,
  UserModalField,
} from './online-shop-user-modal.fields';

type Props = {
  isOpen: boolean;
  form: UserFormState;
  overlayStyle: CSSProperties;
  modalStyle: CSSProperties;
  inputStyle: CSSProperties;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onUpdateField: <K extends keyof UserFormState>(
    key: K,
    value: UserFormState[K],
  ) => void;
  submitError?: string;
};

export function OnlineShopUserModal({
  isOpen,
  form,
  overlayStyle,
  modalStyle,
  inputStyle,
  onClose,
  onSubmit,
  onUpdateField,
  submitError,
}: Props) {
  if (!isOpen) return null;

  const inputClass = 'h-10 w-full rounded-lg border px-3 text-sm focus-accent';

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      style={overlayStyle}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl border p-5"
        style={modalStyle}
        onClick={(event) => event.stopPropagation()}
      >
        <form onSubmit={onSubmit} className="space-y-4">
          <Typography variant="label" tone="title">
            Mobil foydalanuvchi (yaratish)
          </Typography>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <UserModalField label="neAktiv">
              <UserModalCheckbox
                checked={form.inactive}
                text="Faol emas"
                onChange={(v) => onUpdateField('inactive', v)}
                style={inputStyle}
              />
            </UserModalField>
            <UserModalField label="Tel" className="md:col-span-2">
              <input
                value={form.phone}
                onChange={(e) => onUpdateField('phone', e.target.value)}
                placeholder="+998"
                className={inputClass}
                style={inputStyle}
              />
            </UserModalField>
            <UserModalField label="Kod">
              <input
                value={form.code}
                onChange={(e) => onUpdateField('code', e.target.value)}
                className={inputClass}
                style={inputStyle}
              />
            </UserModalField>
            <UserModalField label="Xaridor ismi" className="md:col-span-2">
              <input
                value={form.customerName}
                onChange={(e) => onUpdateField('customerName', e.target.value)}
                className={inputClass}
                style={inputStyle}
              />
            </UserModalField>
            <UserModalField label="Narx">
              <select
                value={form.priceType}
                onChange={(e) => onUpdateField('priceType', e.target.value)}
                className={inputClass}
                style={inputStyle}
              >
                <option value="Chakana">Chakana</option>
                <option value="Optom">Optom</option>
                <option value="3 narx">3 narx</option>
              </select>
            </UserModalField>
            <UserModalField label="Tuman">
              <input
                value={form.district}
                onChange={(e) => onUpdateField('district', e.target.value)}
                className={inputClass}
                style={inputStyle}
              />
            </UserModalField>
            <UserModalField label="Viloyat">
              <input
                value={form.region}
                onChange={(e) => onUpdateField('region', e.target.value)}
                className={inputClass}
                style={inputStyle}
              />
            </UserModalField>
            <UserModalField label="Google token">
              <input
                value={form.googleToken}
                onChange={(e) => onUpdateField('googleToken', e.target.value)}
                className={inputClass}
                style={inputStyle}
              />
            </UserModalField>
            <UserModalField label="Email">
              <input
                type="email"
                value={form.email}
                onChange={(e) => onUpdateField('email', e.target.value)}
                className={inputClass}
                style={inputStyle}
              />
            </UserModalField>
            <UserModalField label="Google">
              <input
                value={form.google}
                onChange={(e) => onUpdateField('google', e.target.value)}
                className={inputClass}
                style={inputStyle}
              />
            </UserModalField>
            <UserModalField label="Do'kon">
              <UserModalCheckbox
                checked={form.isShop}
                text="Do'kon foydalanuvchisi"
                onChange={(v) => onUpdateField('isShop', v)}
                style={inputStyle}
              />
            </UserModalField>
            <UserModalField label="Sana" className="md:col-span-2">
              <input
                type="datetime-local"
                value={form.date}
                onChange={(e) => onUpdateField('date', e.target.value)}
                className={inputClass}
                style={inputStyle}
              />
            </UserModalField>
          </div>

          {submitError ? (
            <Typography variant="caption" tone="warning">
              {submitError}
            </Typography>
          ) : null}

          <div className="flex items-center justify-end gap-2">
            <IconOutlineButton
              type="button"
              size="sm"
              label="Bekor qilish"
              icon={<DeleteIcon size={16} />}
              iconColor="var(--color-red)"
              onClick={onClose}
            />
            <IconOutlineButton
              type="submit"
              size="sm"
              label="Saqlash va yopish"
              icon={<EditIcon size={16} />}
              iconColor="var(--color-cyan-accent)"
            />
          </div>
        </form>
      </div>
    </div>
  );
}
