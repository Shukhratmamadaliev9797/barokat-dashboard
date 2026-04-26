import { Typography } from '@frontend-nx2/ui';
import type { ReactNode } from 'react';
import type { BranchRequestStatus } from '../../../../services/branches.api';
import {
  formatMoney,
  formatDate,
  type OnlineOrderRow,
} from '../../branches-orders/data';
import { REQUEST_STATUS_OPTIONS, ORDER_TYPE_OPTIONS } from '../constants';
import { normalizeOrderType, toDateTimeLocal } from '../utils';
import { BranchesOrderReadonlyField } from './readonly-field';

type BranchesOrderDetailsSectionsProps = {
  order: OnlineOrderRow;
  isCreateMode: boolean;
  orderItemsSum: number;
  requestStatus: BranchRequestStatus;
  statusUpdating: boolean;
  statusError: string;
  panelStyle: Record<string, string>;
  onStatusChange: (value: BranchRequestStatus) => void;
};

function SectionWrap({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1">
      <Typography variant="label" tone="title">
        {title}
      </Typography>
      {children}
    </div>
  );
}

export function BranchesOrderDetailsSections({
  order,
  isCreateMode,
  orderItemsSum,
  requestStatus,
  statusUpdating,
  statusError,
  panelStyle,
  onStatusChange,
}: BranchesOrderDetailsSectionsProps) {
  return (
    <div className="space-y-3">
      <SectionWrap title="Asosiy Ma'lumotlar">
        <div className="rounded-xl border p-3 md:p-4" style={panelStyle}>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
            <BranchesOrderReadonlyField
              label="Tartib raqam"
              value={order.documentNumber}
              inputStyle={panelStyle}
              isEditable={isCreateMode}
            />
            <BranchesOrderReadonlyField
              label="Sana"
              value={
                isCreateMode
                  ? toDateTimeLocal(order.createdAt)
                  : formatDate(order.createdAt)
              }
              inputStyle={panelStyle}
              isEditable={isCreateMode}
              type={isCreateMode ? 'datetime-local' : 'text'}
            />
            <BranchesOrderReadonlyField
              label="Ombor"
              value={order.warehouse}
              inputStyle={panelStyle}
            />
            <BranchesOrderReadonlyField
              label="Foydalanuvchi"
              value={order.operator}
              inputStyle={panelStyle}
            />
          </div>
        </div>
      </SectionWrap>

      <SectionWrap title="Mijoz Ma'lumotlari">
        <div className="rounded-xl border p-3 md:p-4" style={panelStyle}>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
            <BranchesOrderReadonlyField
              label="Haridor"
              value={order.customer}
              inputStyle={panelStyle}
              isEditable={isCreateMode}
            />
            <BranchesOrderReadonlyField
              label="Telefon raqam"
              value={order.phone}
              inputStyle={panelStyle}
              isEditable={isCreateMode}
            />
            <BranchesOrderReadonlyField
              label="Manzil"
              value={order.address}
              inputStyle={panelStyle}
              isEditable={isCreateMode}
            />
            <BranchesOrderReadonlyField
              label="Comment"
              value={order.comment}
              inputStyle={panelStyle}
              isEditable={isCreateMode}
            />
          </div>
        </div>
      </SectionWrap>

      <SectionWrap title="To'lov Ma'lumotlari">
        <div className="rounded-xl border p-3 md:p-4" style={panelStyle}>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
            <BranchesOrderReadonlyField
              label="Umumiy summa"
              value={formatMoney(orderItemsSum)}
              inputStyle={panelStyle}
            />
            <BranchesOrderReadonlyField
              label="Chegirma"
              value={isCreateMode ? '' : formatMoney(order.discountAmount)}
              inputStyle={panelStyle}
              isEditable={isCreateMode}
              type={isCreateMode ? 'number' : 'text'}
            />
            <BranchesOrderReadonlyField
              label="Tulov summasi"
              value={isCreateMode ? '' : formatMoney(orderItemsSum)}
              inputStyle={panelStyle}
            />
            <BranchesOrderReadonlyField
              label="Dollar kursi"
              value={formatMoney(order.exchangeRate)}
              inputStyle={panelStyle}
              isEditable={isCreateMode}
              type={isCreateMode ? 'number' : 'text'}
            />
          </div>
        </div>
      </SectionWrap>

      <SectionWrap title="Buyurtma Turi">
        <div className="rounded-xl border p-3 md:p-4" style={panelStyle}>
          <div className="space-y-1">
            <Typography variant="caption" tone="muted">
              Buyurtma turi
            </Typography>
            <select
              className="focus-accent h-10 w-full rounded-lg border px-3 text-sm outline-none disabled:cursor-not-allowed disabled:opacity-80"
              style={panelStyle}
              value={
                isCreateMode
                  ? requestStatus
                  : normalizeOrderType(order.orderType)
              }
              onChange={(event) =>
                onStatusChange(event.target.value as BranchRequestStatus)
              }
              disabled={!isCreateMode || statusUpdating}
            >
              <option value="">Tanlang</option>
              {isCreateMode
                ? REQUEST_STATUS_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))
                : ORDER_TYPE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
            </select>
            {statusUpdating ? (
              <Typography variant="caption" tone="muted">
                Status yangilanmoqda...
              </Typography>
            ) : null}
            {statusError ? (
              <Typography variant="caption" tone="warning">
                {statusError}
              </Typography>
            ) : null}
          </div>
        </div>
      </SectionWrap>
    </div>
  );
}
