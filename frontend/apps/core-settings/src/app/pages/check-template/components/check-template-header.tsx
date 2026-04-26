import { EditIcon, IconOutlineButton, PageHeader } from '@frontend-nx2/ui';

type CheckTemplateHeaderProps = {
  loading: boolean;
  saving: boolean;
  onSave: () => void;
  onNavigateHome: () => void;
};

export function CheckTemplateHeader({
  loading,
  saving,
  onSave,
  onNavigateHome,
}: CheckTemplateHeaderProps) {
  return (
    <PageHeader
      title="Chek shabloni"
      description="Chek chiqarish ko'rinishi va tarkibini sozlash."
      icon={
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path
            d="M7 3h10a2 2 0 0 1 2 2v14l-3-2-2 2-2-2-2 2-3-2V5a2 2 0 0 1 2-2Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      }
      breadcrumbItems={[
        { label: 'Asosiy sozlamalar', onClick: onNavigateHome },
        { label: 'Chek shabloni' },
      ]}
      action={
        <IconOutlineButton
          label={saving ? 'Saqlanmoqda...' : 'Saqlash'}
          size="sm"
          icon={<EditIcon size={16} />}
          iconColor="var(--color-cyan)"
          onClick={onSave}
          disabled={loading || saving}
        />
      }
    />
  );
}
