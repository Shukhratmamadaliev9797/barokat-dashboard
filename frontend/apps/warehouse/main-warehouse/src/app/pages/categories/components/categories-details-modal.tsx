import { ContainerCard, IconOutlineButton, ModalLayout, Typography } from '@frontend-nx2/ui';
import type { CategoryRow } from '../types/categories.types';

type Props = {
  selectedCategory: CategoryRow | null;
  onClose: () => void;
  onEdit?: (row: CategoryRow) => void;
  onDelete?: (row: CategoryRow) => void;
};

export function CategoriesDetailsModal({
  selectedCategory,
  onClose,
  onEdit,
  onDelete,
}: Props) {
  return (
    <ModalLayout
      isOpen={selectedCategory !== null}
      onClose={onClose}
      title={selectedCategory ? selectedCategory.name : "Bo'lim tafsilotlari"}
      widthClassName="max-w-4xl"
    >
      {selectedCategory ? (
        <div className="space-y-4">
          <div className="grid gap-3 md:grid-cols-2">
            <ContainerCard className="!gap-1 !py-3 px-3">
              <Typography variant="caption" tone="muted">
                Asosiy bo'lim
              </Typography>
              <Typography variant="label" tone="title">
                {selectedCategory.parentId
                  ? selectedCategory.parentName || '-'
                  : selectedCategory.name}
              </Typography>
            </ContainerCard>
            {selectedCategory.parentId ? (
              <ContainerCard className="!gap-1 !py-3 px-3">
                <Typography variant="caption" tone="muted">
                  Sub bo'lim
                </Typography>
                <Typography variant="label" tone="title">
                  {selectedCategory.name}
                </Typography>
              </ContainerCard>
            ) : null}
            <ContainerCard className="!gap-1 !py-3 px-3">
              <Typography variant="caption" tone="muted">
                Tur
              </Typography>
              <Typography variant="label" tone="title">
                {selectedCategory.itemType === 'product' ? 'Tovar' : 'Kitob'}
              </Typography>
            </ContainerCard>
            <ContainerCard className="!gap-1 !py-3 px-3">
              <Typography variant="caption" tone="muted">
                Bog'langan kitoblar soni
              </Typography>
              <Typography variant="label" tone="title">
                {Number(selectedCategory.linkedCount ?? 0)}
              </Typography>
            </ContainerCard>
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
              onClick={() => onEdit?.(selectedCategory)}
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
              onClick={() => onDelete?.(selectedCategory)}
            />
          </div>
        </div>
      ) : null}
    </ModalLayout>
  );
}
