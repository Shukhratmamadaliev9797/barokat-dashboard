import { InfoModal, Typography } from '@frontend-nx2/ui';

type IncomingDetailBlockModalProps = {
  isOpen: boolean;
  status: 'warning' | 'danger';
  title: string;
  onClose: () => void;
  reasons: string[];
};

export function IncomingDetailBlockModal({
  isOpen,
  status,
  title,
  onClose,
  reasons,
}: IncomingDetailBlockModalProps) {
  return (
    <InfoModal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      status={status}
      widthClassName="max-w-lg"
      message="Bu amalni hozircha bajarib bo'lmaydi. Sababi:"
      buttonLabel="Tushunarli"
      onButtonClick={onClose}
    >
      <div className="space-y-2">
        {reasons.map((reason, index) => (
          <Typography key={`${reason}-${index}`} as="p" variant="caption" tone="muted">
            - {reason}
          </Typography>
        ))}
      </div>
    </InfoModal>
  );
}

