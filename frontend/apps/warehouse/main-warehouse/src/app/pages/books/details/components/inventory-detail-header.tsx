import { BackButton, Button, PageHeader } from '@frontend-nx2/ui';

type Props = {
  title: string;
  onBack: () => void;
  onEdit: () => void;
  onAddVariant: () => void;
  onActSverka: () => void;
  onDelete: () => void;
  isProduct: boolean;
};

export function InventoryDetailHeader({
  title,
  onBack,
  onEdit,
  onAddVariant,
  onActSverka,
  onDelete,
  isProduct,
}: Props) {
  return (
    <div className="space-y-3">
      <PageHeader
        title={title}
        description="Mahsulot bo'yicha umumiy ma'lumotlar, narxlar va kirimlar tarixi."
        breadcrumbItems={[
          { label: 'Asosiy ombor' },
          { label: "Kitoblar ro'yxati", onClick: onBack },
          { label: 'Batafsil' },
        ]}
        action={<BackButton label="Qaytish" size="sm" onClick={onBack} />}
      />

      <div className="flex flex-wrap items-center justify-end gap-2 pt-3">
        <Button
          label="Tahrirlash"
          tone="neutralMono"
          size="sm"
          icon={
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" style={{ color: 'var(--color-blue-primary)' }}>
              <path d="M12 20h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path
                d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          }
          onClick={onEdit}
        />
        {!isProduct ? (
          <Button
            label="Yangi variant qo'shish"
            tone="neutralMono"
            size="sm"
            icon={
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" style={{ color: 'var(--color-green-primary)' }}>
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            }
            onClick={onAddVariant}
          />
        ) : null}
        <Button
          label="Akt-sverka"
          tone="neutralMono"
          size="sm"
          icon={
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" style={{ color: 'var(--color-blue-soft)' }}>
              <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          }
          onClick={onActSverka}
        />
        <Button
          label="O'chirish"
          tone="neutralMono"
          size="sm"
          icon={
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" style={{ color: 'var(--color-red)' }}>
              <path d="M3 6h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M8 6V4h8v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M19 6l-1 14H6L5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M10 11v6M14 11v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          }
          onClick={onDelete}
        />
      </div>
    </div>
  );
}
