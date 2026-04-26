import { BackButton, Button, DeleteIcon, EditIcon, IconOutlineButton, PageHeader, useToast } from '@frontend-nx2/ui';
import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { CashFlowCreateInfoSection } from './components/cash-flow-create-info-section';
import { CashFlowCreateLinesTable } from './components/cash-flow-create-lines-table';
import { useCashFlowCreatePage } from './hooks/use-cash-flow-create-page';

type CashFlowCreatePageProps = {
  mode?: 'inspection' | 'reports';
};

export function CashFlowCreatePage({ mode = 'inspection' }: CashFlowCreatePageProps) {
  const navigate = useNavigate();
  const params = useParams<{ id?: string }>();
  const [searchParams] = useSearchParams();
  const editId = Number(params.id ?? searchParams.get('editId') ?? 0);
  const isEditMode = Number.isInteger(editId) && editId > 0;
  const isReportsMode = mode === 'reports';
  const basePath = isReportsMode
    ? '/main-warehouse/reports/cash-flow'
    : '/main-warehouse/inspection/payments/cash-flow';
  const toast = useToast();
  const currentUser = useSelector((state: any) => state?.auth?.user);
  const controller = useCashFlowCreatePage({
    editId,
    isEditMode,
    toast,
    navigate,
  });

  const currentUserName = useMemo(() => {
    const fullName = [currentUser?.name, currentUser?.surname]
      .map((item) => String(item ?? '').trim())
      .filter(Boolean)
      .join(' ');
    if (fullName) return fullName;
    return String(currentUser?.username ?? '').trim() || 'Aniqlanmagan';
  }, [currentUser]);

  const inputStyle = useMemo(
    () =>
      ({
        color: 'var(--color-text-primary)',
      }) as const,
    [],
  );

  return (
    <section className="space-y-4">
      <PageHeader
        title={isEditMode ? 'Kirim-chiqishni tahrirlash' : "Kirim-chiqish qo'shish"}
        description="Kassa kirim-chiqim uchun yangi hujjat yaratish sahifasi."
        breadcrumbItems={[
          { label: isReportsMode ? 'Xisobotlar' : 'Tekshiruv' },
          {
            label: 'Kassa kirim chiqimi',
            onClick: () => navigate(basePath),
          },
          { label: isEditMode ? 'Kirim-chiqishni tahrirlash' : "Kirim-chiqish qo'shish" },
        ]}
        action={<BackButton onClick={() => navigate(basePath)} />}
      />

      <CashFlowCreateInfoSection
        currentDateLabel={controller.currentDateLabel}
        currentUserName={currentUserName}
        usdRate={controller.usdRate}
      />

      <div className="space-y-3">
        <div className="flex items-center justify-end">
          <Button
            label="+ Qator qo'shish"
            size="sm"
            tone="neutralMono"
            disabled={controller.isHydrating}
            onClick={controller.addRow}
          />
        </div>

        <CashFlowCreateLinesTable
          rows={controller.rows}
          inputStyle={inputStyle}
          onUpdateRow={controller.updateRow}
          onRemoveRow={controller.removeRow}
        />

        <div className="flex items-center justify-end gap-2">
          <IconOutlineButton
            label="Bekor qilish"
            size="sm"
            icon={<DeleteIcon size={16} />}
            iconColor="var(--color-red)"
            onClick={() => navigate(basePath)}
          />
          <IconOutlineButton
            label={
              controller.isHydrating
                ? 'Yuklanmoqda...'
                : controller.isSaving
                  ? 'Saqlanmoqda...'
                  : 'Saqlash'
            }
            size="sm"
            icon={<EditIcon size={16} />}
            iconColor="var(--color-cyan-accent)"
            disabled={controller.isSaving || controller.isHydrating}
            onClick={() => {
              void controller.save();
            }}
          />
        </div>
      </div>
    </section>
  );
}
