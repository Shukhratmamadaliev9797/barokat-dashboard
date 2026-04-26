import { Button } from '@frontend-nx2/ui';
import {
  ReceiptActionIcon,
  ReturnActionIcon,
} from './sales-history-details-action-icons';

type SalesHistoryDetailsActionsProps = {
  hasData: boolean;
  onOpenReceipt: () => void;
  onReturn: () => void;
};

export function SalesHistoryDetailsActions({
  hasData,
  onOpenReceipt,
  onReturn,
}: SalesHistoryDetailsActionsProps) {
  return (
    <div className="flex items-center justify-end gap-2">
      <Button
        label="Chek"
        type="button"
        tone="neutralMono"
        size="sm"
        icon={<ReceiptActionIcon />}
        onClick={onOpenReceipt}
        disabled={!hasData}
      />
      <Button
        label="Qaytarish"
        type="button"
        tone="neutralMono"
        size="sm"
        icon={<ReturnActionIcon />}
        onClick={onReturn}
        disabled={!hasData}
      />
    </div>
  );
}
