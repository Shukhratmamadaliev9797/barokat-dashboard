import {
  DeleteIcon,
  EditIcon,
  CheckboxInput,
  IconOutlineButton,
  Input,
  ModalLayout,
  TextareaInput,
  Typography,
} from '@frontend-nx2/ui';
import { useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { AuthorCreateImageField } from './author-create-image-field';

type Props = {
  t: (key: string) => string;
  showModal: boolean;
  closeModal: () => void;
  newAuthorName: string;
  setNewAuthorName: (value: string) => void;
  newAuthorImageUrl: string;
  setNewAuthorImageUrl: (value: string) => void;
  setNewAuthorImageFile: (file: File | null) => void;
  showDescriptionField?: boolean;
  newAuthorDescription?: string;
  setNewAuthorDescription?: (value: string) => void;
  showTopField?: boolean;
  isTop?: boolean;
  setIsTop?: (value: boolean) => void;
  title?: string;
  submitLabel?: string;
  isSaving?: boolean;
  nameError?: string;
  saveAuthor: () => void | Promise<void>;
};

export function AuthorCreateModal({
  t,
  showModal,
  closeModal,
  newAuthorName,
  setNewAuthorName,
  newAuthorImageUrl,
  setNewAuthorImageUrl,
  setNewAuthorImageFile,
  showDescriptionField = false,
  newAuthorDescription = '',
  setNewAuthorDescription,
  showTopField = false,
  isTop = false,
  setIsTop,
  title,
  submitLabel,
  isSaving = false,
  nameError,
  saveAuthor,
}: Props) {
  const formMethods = useForm({
    defaultValues: {
      authorName: '',
      authorDescription: '',
      authorIsTop: false,
    },
  });
  const watchedAuthorTop = formMethods.watch('authorIsTop');

  useEffect(() => {
    formMethods.setValue('authorIsTop', Boolean(isTop), { shouldDirty: false });
  }, [formMethods, isTop, showModal]);

  useEffect(() => {
    if (!showTopField) return;
    setIsTop?.(Boolean(watchedAuthorTop));
  }, [showTopField, watchedAuthorTop, setIsTop]);

  return (
    <ModalLayout
      isOpen={showModal}
      onClose={closeModal}
      title={title ?? t('app.inventoryAdd.authorCreateTitle')}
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
            disabled={isSaving || !newAuthorName.trim()}
            icon={<EditIcon size={16} />}
            iconColor="var(--color-cyan-accent)"
            onClick={saveAuthor}
          />
        </div>
      }
    >
      <FormProvider {...formMethods}>
        <div className="space-y-4">
          <Input
            name="authorName"
            className="px-1"
            label={t('app.inventoryAdd.authorNameLabel')}
            required
            value={newAuthorName}
            onChange={(event) => setNewAuthorName(event.target.value)}
            onKeyDown={(event) => {
              if (event.key !== 'Enter') return;
              event.preventDefault();
              event.stopPropagation();
              if (!newAuthorName.trim()) return;
              void saveAuthor();
            }}
          />
          {nameError ? (
            <Typography variant="caption" tone="warning">
              {nameError}
            </Typography>
          ) : null}
          {showDescriptionField ? (
            <TextareaInput
              name="authorDescription"
              className="px-1"
              label="Tavsif"
              rows={4}
              autoResize
              value={newAuthorDescription}
              onChange={(event) =>
                setNewAuthorDescription?.(event.target.value)
              }
            />
          ) : null}
          {showTopField ? (
            <CheckboxInput
              name="authorIsTop"
              label="Top muallif"
              className="space-y-1"
              disabled={isSaving}
            />
          ) : null}
          <AuthorCreateImageField
            t={t}
            imageUrl={newAuthorImageUrl}
            setImageUrl={setNewAuthorImageUrl}
            setImageFile={setNewAuthorImageFile}
          />
        </div>
      </FormProvider>
    </ModalLayout>
  );
}
