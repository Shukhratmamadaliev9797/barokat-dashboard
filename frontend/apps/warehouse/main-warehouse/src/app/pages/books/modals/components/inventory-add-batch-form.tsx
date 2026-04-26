import { Card, Typography } from '@frontend-nx2/ui';
import { SupplierSelectField } from '../../create/components/supplier-select-field';
import { formatMoney } from '../utils/inventory-add-batch.utils';

type Props = {
  t: (key: string) => string;
  cardStyle: React.CSSProperties;
  inputStyle: React.CSSProperties;
  dropdownStyle: React.CSSProperties;
  dropdownButtonStyle: React.CSSProperties;
  supplierId?: number;
  setSupplierId: (value: number | undefined) => void;
  quantity: string;
  setQuantity: (value: string) => void;
  purchaseCurrency: 'UZS' | 'USD';
  setPurchaseCurrency: (value: 'UZS' | 'USD') => void;
  purchasePrice: string;
  setPurchasePrice: (value: string) => void;
  sellingPrice: string;
  setSellingPrice: (value: string) => void;
  averagePrice: string;
  setAveragePrice: (value: string) => void;
  wholesalePrice: string;
  setWholesalePrice: (value: string) => void;
  receivedAt: string;
  setReceivedAt: (value: string) => void;
};

export function InventoryAddBatchForm(props: Props) {
  return (
    <>
      <div className="space-y-1">
        <Typography variant="label" tone="muted">
          {props.t('app.inventoryAdd.batchSectionTitle')}
        </Typography>
        <Card className="p-5" style={props.cardStyle}>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            <div className="space-y-1">
              <Typography variant="caption" tone="muted">
                {props.t('app.inventoryAdd.quantity')}
              </Typography>
              <input
                value={props.quantity}
                inputMode="numeric"
                onChange={(event) => props.setQuantity(event.target.value.replace(/[^0-9]/g, ''))}
                className="h-10 w-full rounded-lg border px-3 text-sm outline-none"
                style={props.inputStyle}
              />
            </div>
            <div className="space-y-1">
              <Typography variant="caption" tone="muted">
                {props.t('common.date.today')}
              </Typography>
              <input
                type="datetime-local"
                value={props.receivedAt}
                onChange={(event) => props.setReceivedAt(event.target.value)}
                className="h-10 w-full rounded-lg border px-3 text-sm outline-none"
                style={props.inputStyle}
              />
            </div>
            <div className="space-y-1">
              <Typography variant="caption" tone="muted">
                {props.t('app.inventoryAdd.currency')}
              </Typography>
              <select
                value={props.purchaseCurrency}
                onChange={(event) =>
                  props.setPurchaseCurrency(event.target.value === 'USD' ? 'USD' : 'UZS')
                }
                className="h-10 w-full rounded-lg border px-3 text-sm outline-none"
                style={props.inputStyle}
              >
                <option value="UZS">{props.t('app.inventoryAdd.currencyUzs')}</option>
                <option value="USD">{props.t('app.inventoryAdd.currencyUsd')}</option>
              </select>
            </div>
            <div className="space-y-1">
              <Typography variant="caption" tone="muted">
                {props.t('app.inventoryAdd.purchasePrice')}
              </Typography>
              <input
                value={props.purchasePrice}
                inputMode="numeric"
                onChange={(event) =>
                  props.setPurchasePrice(formatMoney(event.target.value, props.purchaseCurrency))
                }
                className="h-10 w-full rounded-lg border px-3 text-sm outline-none"
                style={props.inputStyle}
              />
            </div>
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <div className="space-y-1">
              <Typography variant="caption" tone="muted">
                {props.t('app.inventoryAdd.sellingPrice')}
              </Typography>
              <input
                value={props.sellingPrice}
                inputMode="numeric"
                onChange={(event) =>
                  props.setSellingPrice(formatMoney(event.target.value, props.purchaseCurrency))
                }
                className="h-10 w-full rounded-lg border px-3 text-sm outline-none"
                style={props.inputStyle}
              />
            </div>
            <div className="space-y-1">
              <Typography variant="caption" tone="muted">
                {props.t('app.inventoryAdd.averageSellingPrice')}
              </Typography>
              <input
                value={props.averagePrice}
                inputMode="numeric"
                onChange={(event) =>
                  props.setAveragePrice(formatMoney(event.target.value, props.purchaseCurrency))
                }
                className="h-10 w-full rounded-lg border px-3 text-sm outline-none"
                style={props.inputStyle}
              />
            </div>
            <div className="space-y-1">
              <Typography variant="caption" tone="muted">
                {props.t('app.inventoryAdd.wholesalePrice')}
              </Typography>
              <input
                value={props.wholesalePrice}
                inputMode="numeric"
                onChange={(event) =>
                  props.setWholesalePrice(formatMoney(event.target.value, props.purchaseCurrency))
                }
                className="h-10 w-full rounded-lg border px-3 text-sm outline-none"
                style={props.inputStyle}
              />
            </div>
          </div>
        </Card>
      </div>

      <div className="space-y-1">
        <Typography variant="label" tone="muted">
          {props.t('app.inventoryAdd.supplierSectionTitle')}
        </Typography>
        <Card className="p-5" style={props.cardStyle}>
          <SupplierSelectField
            t={props.t}
            inputStyle={props.inputStyle}
            cardStyle={props.cardStyle}
            dropdownStyle={props.dropdownStyle}
            dropdownButtonStyle={props.dropdownButtonStyle}
            supplierId={props.supplierId}
            setSupplierId={props.setSupplierId}
          />
        </Card>
      </div>
    </>
  );
}
