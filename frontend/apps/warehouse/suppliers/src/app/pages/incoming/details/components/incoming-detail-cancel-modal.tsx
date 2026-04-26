import { Card, FormActions, Typography } from '@frontend-nx2/ui';

type IncomingDetailCancelModalProps = {
  open: boolean;
  processing: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export function IncomingDetailCancelModal({
  open,
  processing,
  onClose,
  onConfirm,
}: IncomingDetailCancelModalProps) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[140] flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(2, 6, 23, 0.45)' }}
    >
      <Card
        className="w-full max-w-lg space-y-3 p-5"
        style={{
          borderColor: 'var(--color-slate-border)',
          backgroundColor: 'var(--color-panel-strong)',
        }}
      >
        <div className="flex items-start justify-between gap-2">
          <Typography variant="h5" tone="white">
            Kirimni bekor qilish
          </Typography>
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-md border text-sm"
            style={{
              borderColor: 'var(--color-slate-border)',
              backgroundColor: 'var(--color-panel)',
              color: 'var(--color-title)',
            }}
            onClick={onClose}
            aria-label="Yopish"
          >
            X
          </button>
        </div>
        <Typography variant="caption" tone="muted">
          Bu amal kirim hujjatini `cancelled` holatiga o'tkazadi, stock lotlarni
          nofaol qiladi va ledgerga teskari yozuv (CREDIT/ADJUSTMENT) qo'shadi.
        </Typography>
        <Typography variant="caption" tone="warning">
          Hozirgi API’da bekor qilingan hujjatni qayta `confirmed` qilish
          endpointi yo'q.
        </Typography>
        <FormActions
          isSubmitting={processing}
          onCancel={onClose}
          onSubmit={onConfirm}
          cancelLabel="Yopish"
          submitLabel="Ha, bekor qilaman"
          submittingLabel="Bekor qilinmoqda..."
        />
      </Card>
    </div>
  );
}
