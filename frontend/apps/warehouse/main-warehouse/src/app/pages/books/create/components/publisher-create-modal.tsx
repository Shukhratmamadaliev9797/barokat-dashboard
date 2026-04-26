import {
  DeleteIcon,
  EditIcon,
  IconOutlineButton,
  ModalLayout,
  SearchSelectInput,
  Textarea,
  Typography,
} from '@frontend-nx2/ui';
import { AuthorCreateImageField } from './author-create-image-field';

type PublisherCreateModalProps = {
  t: (key: string) => string;
  showModal: boolean;
  closeModal: () => void;
  newPublisherName: string;
  setNewPublisherName: (value: string) => void;
  newPublisherDescription: string;
  setNewPublisherDescription: (value: string) => void;
  newPublisherImageUrl: string;
  setNewPublisherImageUrl: (value: string) => void;
  setNewPublisherImageFile: (file: File | null) => void;
  nameError?: string;
  isSaving?: boolean;
  title?: string;
  submitLabel?: string;
  savePublisher: () => void | Promise<void>;
};

export function PublisherCreateModal({
  t,
  showModal,
  closeModal,
  newPublisherName,
  setNewPublisherName,
  newPublisherDescription,
  setNewPublisherDescription,
  newPublisherImageUrl,
  setNewPublisherImageUrl,
  setNewPublisherImageFile,
  nameError,
  isSaving = false,
  title,
  submitLabel,
  savePublisher,
}: PublisherCreateModalProps) {
  return (
    <ModalLayout
      isOpen={showModal}
      onClose={closeModal}
      title={title ?? t('app.inventoryAdd.publisherCreateTitle')}
      widthClassName="max-w-xl"
      footer={
        <div className="flex items-center justify-end gap-2">
          <IconOutlineButton
            size="sm"
            label="Bekor qilish"
            disabled={isSaving}
            icon={<DeleteIcon size={16} />}
            iconColor="var(--color-red)"
            onClick={closeModal}
          />
          <IconOutlineButton
            size="sm"
            label={submitLabel ?? 'Saqlash'}
            disabled={isSaving || !newPublisherName.trim()}
            icon={<EditIcon size={16} />}
            iconColor="var(--color-cyan-accent)"
            onClick={savePublisher}
          />
        </div>
      }
    >
      <div className="space-y-4">
        <SearchSelectInput
          className="px-1"
          label={t('app.inventoryAdd.publisherNameLabel')}
          required
          value={newPublisherName}
          onChange={setNewPublisherName}
          onKeyDown={(event) => {
            if (event.key !== 'Enter') return;
            event.preventDefault();
            event.stopPropagation();
            if (!newPublisherName.trim()) return;
            void savePublisher();
          }}
        />
        {nameError ? (
          <Typography variant="caption" tone="warning">
            {nameError}
          </Typography>
        ) : null}
        <Textarea
          className="px-1"
          label={t('app.inventoryAdd.publisherDescriptionLabel')}
          rows={4}
          value={newPublisherDescription}
          onChange={(event) => setNewPublisherDescription(event.target.value)}
        />
        <AuthorCreateImageField
          t={t}
          imageUrl={newPublisherImageUrl}
          setImageUrl={setNewPublisherImageUrl}
          setImageFile={setNewPublisherImageFile}
        />
      </div>
    </ModalLayout>
  );
}
