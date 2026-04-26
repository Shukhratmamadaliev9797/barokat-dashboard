import {
  Button,
  Card,
  ModalLayout,
  SearchSelectInput,
} from '@frontend-nx2/ui';
import { formatRateInput } from '../utils';

type ExchangeRatesModalProps = {
  isOpen: boolean;
  saving: boolean;
  rateInput: string;
  onClose: () => void;
  onRateInputChange: (value: string) => void;
  onSubmit: () => Promise<void>;
};

export function ExchangeRatesModal({
  isOpen,
  saving,
  rateInput,
  onClose,
  onRateInputChange,
  onSubmit,
}: ExchangeRatesModalProps) {
  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={onClose}
      title="Yangi valyuta"
      width="520px"
    >
      <Card
        className="p-4"
        style={{
          borderColor: 'var(--color-slate-border)',
          backgroundColor: 'var(--color-panel-strong)',
        }}
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void onSubmit();
          }}
        >
          <div className="grid gap-3 md:grid-cols-[180px_1fr_auto] md:items-end">
            <div
              className="flex h-10 items-center rounded-lg border px-3 text-sm font-medium"
              style={{
                borderColor: 'var(--color-slate-border)',
                backgroundColor: 'var(--color-panel)',
                color: 'var(--color-title)',
              }}
            >
              USD / UZS
            </div>
            <SearchSelectInput
              value={rateInput}
              onChange={(value: string) =>
                onRateInputChange(formatRateInput(value))
              }
              placeholder="Masalan: 12 650,25"
              className="w-full"
            />
            <Button
              type="submit"
              label={saving ? 'Yangilanmoqda...' : 'Yangilash'}
              tone="primary"
              size="sm"
              disabled={saving}
            />
          </div>
        </form>
      </Card>
    </ModalLayout>
  );
}
