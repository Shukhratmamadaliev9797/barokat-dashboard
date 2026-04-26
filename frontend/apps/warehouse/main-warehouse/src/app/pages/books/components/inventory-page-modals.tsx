import { IconOutlineButton, InfoModal, ModalLayout, Typography } from '@frontend-nx2/ui';

type Props = {
  t: (key: string) => string;
  hardDeleteTargetId: number | null;
  setHardDeleteTargetId: (id: number | null) => void;
  isHardDeleting: boolean;
  onConfirmHardDelete: () => Promise<void>;
  hardDeleteBlockedReasons: string[];
  setHardDeleteBlockedReasons: (reasons: string[]) => void;
};

export function InventoryPageModals({
  t,
  hardDeleteTargetId,
  setHardDeleteTargetId,
  isHardDeleting,
  onConfirmHardDelete,
  hardDeleteBlockedReasons,
  setHardDeleteBlockedReasons,
}: Props) {
  return (
    <>
      <ModalLayout
        isOpen={hardDeleteTargetId !== null}
        title="O'chirish"
        widthClassName="max-w-md"
        onClose={() => setHardDeleteTargetId(null)}
        footer={
          <div className="flex items-center justify-end gap-2">
            <IconOutlineButton
              label={t('common.cancel')}
              size="sm"
              iconColor="var(--color-slate-border)"
              icon={
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              }
              onClick={() => setHardDeleteTargetId(null)}
            />
            <IconOutlineButton
              label={isHardDeleting ? t('common.loading') : "O'chirish"}
              size="sm"
              iconColor="var(--color-red)"
              icon={
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path d="M3 6h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M8 6V4h8v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M19 6l-1 14H6L5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M10 11v6M14 11v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              }
              disabled={isHardDeleting}
              onClick={() => void onConfirmHardDelete()}
            />
          </div>
        }
      >
        <Typography variant="p" tone="title">
          Bu amal qaytarilmaydi. Agar bog'lanishlar bo'lmasa, book variant (va kerak bo'lsa book) butunlay o'chiriladi.
        </Typography>
      </ModalLayout>

      <InfoModal
        isOpen={hardDeleteBlockedReasons.length > 0}
        onClose={() => setHardDeleteBlockedReasons([])}
        title="O'chirib bo'lmaydi"
        status="danger"
        buttonLabel="Tushunarli"
        widthClassName="max-w-lg"
        message="Bu kitobni hozircha o'chirib bo'lmaydi. Sababi:"
        onButtonClick={() => setHardDeleteBlockedReasons([])}
      >
        <div className="space-y-2">
          {hardDeleteBlockedReasons.length > 0 ? (
            hardDeleteBlockedReasons.map((reason, index) => (
              <Typography key={`${reason}-${index}`} as="p" variant="caption" tone="muted">
                - {reason}
              </Typography>
            ))
          ) : (
            <Typography variant="caption" tone="muted">
              O'chirishga ruxsat berilmadi.
            </Typography>
          )}
        </div>
      </InfoModal>
    </>
  );
}
