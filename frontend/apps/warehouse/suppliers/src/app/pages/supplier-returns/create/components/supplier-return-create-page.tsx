import {
  DeleteIcon,
  EditIcon,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  IconOutlineButton,
} from '@frontend-nx2/ui';
import { useNavigate } from 'react-router-dom';
import { useSupplierReturnCreateController } from '../hooks';
import { SupplierReturnCreateInfoSections } from './supplier-return-create-info-sections';
import { SupplierReturnCreateLinesTable } from './supplier-return-create-lines-table';
import { SupplierReturnCreateModals } from './supplier-return-create-modals';
import { SupplierReturnCreatePageHeader } from './supplier-return-create-page-header';

export function SupplierReturnCreatePage() {
  const controller = useSupplierReturnCreateController();
  const navigate = useNavigate();

  if (controller.loadingInitial) {
    return <GlobalLoadingState rows={2} />;
  }

  if (controller.loadError) {
    const isNetworkError = /fetch|network|connection|timeout/i.test(controller.loadError);
    if (isNetworkError) {
      return (
        <GlobalNetworkErrorState
          onRetry={controller.retryLoad}
          retryLabel="Qayta urinish"
        />
      );
    }
    return (
      <GlobalErrorState
        description={controller.loadError}
        onRetry={controller.retryLoad}
        retryLabel="Qayta urinish"
      />
    );
  }

  return (
    <section className="space-y-4">
      <SupplierReturnCreatePageHeader
        isEditMode={controller.isEditMode}
        suppliersPath={controller.suppliersPath}
        returnsPath={controller.returnsPath}
        onOpenPath={navigate}
      />

      <SupplierReturnCreateInfoSections controller={controller} />

      <div className="flex flex-wrap items-center justify-end gap-2">
        <IconOutlineButton
          label="Qator qo'shish"
          size="sm"
          icon={<AddLineIcon size={16} />}
          iconColor="var(--color-green)"
          onClick={controller.addLine}
        />
      </div>

      <SupplierReturnCreateLinesTable controller={controller} />

      <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
        <IconOutlineButton
          type="button"
          label="Bekor qilish"
          size="sm"
          icon={<DeleteIcon size={16} />}
          iconColor="var(--color-red)"
          disabled={controller.isSaving}
          onClick={() => navigate(controller.returnsPath)}
        />
        <IconOutlineButton
          type="button"
          label={controller.isSaving ? 'Saqlanmoqda...' : 'Saqlash'}
          size="sm"
          icon={<EditIcon size={16} />}
          iconColor="var(--color-cyan-accent)"
          disabled={controller.isSaving}
          onClick={controller.save}
        />
      </div>

      <SupplierReturnCreateModals controller={controller} />
    </section>
  );
}

function AddLineIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 5v14" />
      <path d="M5 12h14" />
      <path d="M4 4h16v16H4z" />
    </svg>
  );
}
