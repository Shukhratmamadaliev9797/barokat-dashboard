import {
  ArchiveConfirmModal,
  InfoModal,
  Typography,
} from '@frontend-nx2/ui';
import { SupplierPaymentCreateModal } from '../../../supplier-payments/components/create-modal';
import type { SupplierDetailController } from '../types';

type Props = {
  controller: SupplierDetailController;
};

export function SupplierDetailModals({ controller }: Props) {
  return (
    <>
      <SupplierPaymentCreateModal
        apiBase={controller.apiBase}
        isOpen={controller.isPaymentModalOpen}
        suppliers={
          controller.supplierId
            ? [
                {
                  id: controller.supplierId,
                  name: controller.supplierName,
                  telephone: controller.telephone || null,
                  telephone2: controller.telephone2 || null,
                  address: controller.address || null,
                  term: controller.term || null,
                  balances: {
                    uzs:
                      controller.balance?.rows?.find((row: any) => row.currency === 'UZS')
                        ?.balance ?? 0,
                    usd:
                      controller.balance?.rows?.find((row: any) => row.currency === 'USD')
                        ?.balance ?? 0,
                    card:
                      controller.balance?.rows?.find((row: any) => row.currency === 'CARD')
                        ?.balance ?? 0,
                  },
                },
              ]
            : []
        }
        currentUser={controller.currentUser}
        textKeyPrefix={
          controller.paymentDirection === 'DEBIT'
            ? 'app.suppliers.paymentPage'
            : 'app.suppliers.paymentToSupplierPage'
        }
        transactionDirection={controller.paymentDirection}
        presetSupplierId={controller.supplierId}
        lockSupplier
        onClose={() => controller.setIsPaymentModalOpen(false)}
        onCreated={() => void controller.onPaymentCreated()}
      />

      <ArchiveConfirmModal
        isOpen={controller.deleteCheck !== null && !controller.showDeleteBlockedModal}
        isLoading={controller.isDeleting}
        confirmDisabled={
          controller.isDeleteCheckLoading ||
          !controller.deleteCheck ||
          !controller.deleteCheck.canDelete
        }
        title="Ta'minotchini o'chirish"
        message={
          controller.supplierName
            ? `"${controller.supplierName}" ta'minotchisini o'chirmoqchimisiz?`
            : "Ta'minotchini o'chirmoqchimisiz?"
        }
        cancelLabel="Bekor qilish"
        confirmLabel="O'chirish"
        loadingLabel="O'chirilmoqda..."
        onClose={controller.closeDeleteModals}
        onConfirm={() => void controller.confirmHardDelete()}
      >
        {controller.isDeleteCheckLoading ? (
          <Typography as="p" variant="caption" tone="muted">
            O'chirishdan oldin holat tekshirilmoqda...
          </Typography>
        ) : null}
        <div
          className="rounded-lg border p-2"
          style={{
            borderColor: 'var(--color-slate-border)',
            backgroundColor: 'var(--color-panel)',
          }}
        >
          <Typography as="p" variant="caption" tone="muted">
            Bu amal qaytarilmaydi va ta&apos;minotchi to&apos;liq hard delete qilinadi.
          </Typography>
        </div>
      </ArchiveConfirmModal>

      <InfoModal
        isOpen={controller.deleteCheck !== null && controller.showDeleteBlockedModal}
        onClose={controller.closeDeleteModals}
        title="O'chirib bo'lmaydi"
        status="danger"
        widthClassName="max-w-md"
        message={
          controller.supplierName
            ? `"${controller.supplierName}" ta'minotchida bog'langan ma'lumotlar bor.`
            : "Ta'minotchida bog'langan ma'lumotlar bor."
        }
        buttonLabel="Tushunarli"
        onButtonClick={controller.closeDeleteModals}
      >
        <div className="space-y-1">
          {(controller.deleteCheck?.reasons ?? []).map((reason, index) => (
            <Typography key={`${reason}-${index}`} as="p" variant="caption" tone="muted">
              - {reason}
            </Typography>
          ))}
        </div>
      </InfoModal>
    </>
  );
}
