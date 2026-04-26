import { IconOutlineButton, ModalLayout, Typography } from '@frontend-nx2/ui';
import type { PublisherRow } from '../types/publishers.types';
import type { InventoryListRow } from '../../books/services/inventory-data.api';
import { publisherBorderStyle } from '../constants/publishers.constants';

type Props = {
  selectedPublisher: PublisherRow | null;
  linkedItems: InventoryListRow[];
  onClose: () => void;
  onEdit?: (publisher: PublisherRow) => void;
  onDelete?: (publisher: PublisherRow) => void;
};

function InfoCell({ title, value }: { title: string; value: string | number }) {
  return (
    <div className="rounded-lg border p-3" style={publisherBorderStyle}>
      <Typography variant="caption" tone="muted">
        {title}
      </Typography>
      <Typography variant="label" tone="title">
        {value}
      </Typography>
    </div>
  );
}

export function PublishersDetailsModal({
  selectedPublisher,
  linkedItems,
  onClose,
  onEdit,
  onDelete,
}: Props) {
  return (
    <ModalLayout
      isOpen={selectedPublisher !== null}
      onClose={onClose}
      title={selectedPublisher ? selectedPublisher.name : 'Nashriyot tafsilotlari'}
      description="Nashriyot haqida asosiy ma'lumotlar"
      widthClassName="max-w-4xl"
    >
      {selectedPublisher ? (
        <div className="space-y-4">
          <div className="grid gap-3 md:grid-cols-2">
            <InfoCell title="Nashriyot" value={selectedPublisher.name} />
            <InfoCell title="Rasm" value={selectedPublisher.imageUrl ? 'Bor' : "Yo'q"} />
            <InfoCell
              title="Turi"
              value={selectedPublisher.itemType === 'product' ? 'Tovar' : 'Kitob'}
            />
            <InfoCell title={"Bog'langan mahsulotlar"} value={linkedItems.length} />
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2 pt-3">
            <IconOutlineButton
              label="Tahrirlash"
              size="sm"
              iconColor="var(--color-cyan-accent)"
              icon={
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path d="M12 20h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              }
              onClick={() => onEdit?.(selectedPublisher)}
            />
            <IconOutlineButton
              label="O'chirish"
              size="sm"
              iconColor="var(--color-danger)"
              icon={
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path d="M3 7h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M5 7h14v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M9 11h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              }
              onClick={() => onDelete?.(selectedPublisher)}
            />
          </div>
        </div>
      ) : null}
    </ModalLayout>
  );
}
