import { Button, Card, Typography } from '@frontend-nx2/ui';
import type { InventoryBatchItem } from '../services/inventory-data.api';

type Props = {
  t: (key: string) => string;
  open: boolean;
  batch: InventoryBatchItem | null;
  onClose: () => void;
  cardStyle: Readonly<{ backgroundColor: string; borderColor: string }>;
  overlayStyle: Readonly<{ backgroundColor: string }>;
};

type DetailRowProps = { label: string; value: string };

function DetailRow({ label, value }: DetailRowProps) {
  return (
    <div className="space-y-1">
      <Typography variant="caption" tone="muted">
        {label}
      </Typography>
      <Typography variant="label" tone="title">
        {value || '-'}
      </Typography>
    </div>
  );
}

export function InventoryBatchInfoModal({
  t,
  open,
  batch,
  onClose,
  cardStyle,
  overlayStyle,
}: Props) {
  if (!open || !batch) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      style={overlayStyle}
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl rounded-xl border p-5"
        style={cardStyle}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Typography variant="h5" tone="white">
              {t('app.inventory.batchInfoTitle')}
            </Typography>
            <Button
              label={t('common.cancel')}
              tone="neutral"
              size="sm"
              onClick={onClose}
            />
          </div>

          <Card className="p-5" style={cardStyle}>
            <Typography variant="label" tone="title">
              {t('app.inventory.batchInfoTitle')}
            </Typography>
            <div className="mt-3 grid gap-4 md:grid-cols-3">
              <DetailRow label="Partiya ID" value={String(batch.id)} />
              <DetailRow label="Miqdor" value={String(batch.quantity)} />
              <DetailRow label="Sotib olish narxi" value={batch.costPrice} />
              <DetailRow label="Valyuta" value={batch.purchaseCurrency} />
              <DetailRow label="Sotuv narxi" value={batch.salePrice} />
              <DetailRow label="Ulgurji narx" value={batch.wholesalePrice} />
              <DetailRow label="Chakana narx" value={batch.retailPrice} />
              <DetailRow
                label="Qabul qilingan sana"
                value={new Date(batch.receivedAt).toLocaleDateString('uz-UZ')}
              />
            </div>
          </Card>

          <Card className="p-5" style={cardStyle}>
            <Typography variant="label" tone="title">
              {t('app.inventory.supplierInfoTitle')}
            </Typography>
            <div className="mt-3 grid gap-4 md:grid-cols-3">
              <DetailRow label="Nomi" value={batch.supplierName} />
              <DetailRow label="Telefon" value={batch.supplierTelephone} />
              <DetailRow label="Manzil" value={batch.supplierAddress} />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
