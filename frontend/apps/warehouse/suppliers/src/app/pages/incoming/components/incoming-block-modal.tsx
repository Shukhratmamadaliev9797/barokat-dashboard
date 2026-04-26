import { InfoModal, Typography, type InfoModalProps } from '@frontend-nx2/ui';

type IncomingBlockModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  status: NonNullable<InfoModalProps['status']>;
  reasons: string[];
  fallbackText: string;
};

export function IncomingBlockModal({
  isOpen,
  onClose,
  title,
  message,
  status,
  reasons,
  fallbackText,
}: IncomingBlockModalProps) {
  return (
    <InfoModal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      status={status}
      widthClassName="max-w-lg"
      message={message}
      buttonLabel="Tushunarli"
      onButtonClick={onClose}
    >
      <div className="space-y-2">
        {reasons.length > 0 ? (
          reasons.map((reason, index) => (
            <Typography key={`${reason}-${index}`} as="p" variant="caption" tone="muted">
              - {reason}
            </Typography>
          ))
        ) : (
          <Typography variant="caption" tone="muted">
            {fallbackText}
          </Typography>
        )}
      </div>
    </InfoModal>
  );
}
