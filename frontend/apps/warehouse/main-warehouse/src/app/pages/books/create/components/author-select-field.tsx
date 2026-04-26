import { SearchSelectInput, Typography } from '@frontend-nx2/ui';
import type { CSSProperties } from 'react';
import { useFormContext } from 'react-hook-form';
import { AuthorCreateModal } from './author-create-modal';
import { useAuthorSelectField } from '../hooks/use-author-select-field';

type AuthorSelectFieldProps = {
  t: (key: string) => string;
  cardStyle: CSSProperties;
  name?: string;
  initialValue?: string;
  required?: boolean;
};

export function AuthorSelectField({
  t,
  cardStyle: _cardStyle,
  name = 'author',
  initialValue,
  required = false,
}: AuthorSelectFieldProps) {
  void _cardStyle;
  const requiredMarker = t('common.requiredMarker') === 'common.requiredMarker' ? '*' : t('common.requiredMarker');
  const controller = useAuthorSelectField({ t, initialValue });
  const {
    formState: { errors },
  } = useFormContext();
  const fieldError = errors[name];
  const emptyAuthorsText = `${t('app.inventoryAdd.authorNotFound')} ${t('app.inventoryAdd.addNew')}`;

  return (
    <>
      <div className="space-y-1" ref={controller.authorWrapRef}>
        <Typography variant="caption" tone="muted">
          {t('app.inventoryAdd.author')}
          {required ? (
            <Typography as="span" variant="caption" tone="warning">
              {' '}
              {requiredMarker}
            </Typography>
          ) : null}
        </Typography>
        <input type="hidden" name={name} value={controller.selectedAuthor} />
        <div className="relative">
          <SearchSelectInput
            value={controller.selectedAuthor}
            required={required}
            errorText={fieldError?.message as string | undefined}
            onFocus={() => controller.setShowAuthorOptions(true)}
            onChange={(value) => {
              controller.setSelectedAuthor(value);
              controller.setShowAuthorOptions(true);
            }}
            showAddButton
            onAddClick={() => {
              controller.setShowAuthorOptions(false);
              controller.setShowModal(true);
            }}
            addButtonAriaLabel={t('app.inventoryAdd.addNew')}
          />
          {controller.showAuthorDropdown ? (
            <div
              className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-56 overflow-y-auto rounded-lg border p-1 shadow-xl"
              style={{
                borderColor: 'var(--color-slate-border)',
                backgroundColor: 'var(--color-panel-strong)',
              }}
            >
              {controller.filteredAuthors.map((author) => (
                <div
                  key={author.id}
                  className="flex items-center rounded-md px-2 py-1 transition-colors"
                  style={{
                    backgroundColor:
                      controller.hoveredAuthor === author.name
                        ? 'var(--color-blue-fade-30)'
                        : 'transparent',
                  }}
                  onMouseEnter={() => controller.setHoveredAuthor(author.name)}
                  onMouseLeave={() => controller.setHoveredAuthor('')}
                >
                  <button
                    type="button"
                    className="flex min-w-0 flex-1 px-1 py-1 text-left text-sm"
                    style={{ color: 'var(--color-title)' }}
                    onMouseDown={() => {
                      controller.setSelectedAuthor(author.name);
                      controller.setShowAuthorOptions(false);
                    }}
                  >
                    <Typography as="span" variant="caption" tone="title">
                      {author.name}
                    </Typography>
                  </button>
                </div>
              ))}
            </div>
          ) : null}
          {controller.showAuthorOptions &&
          controller.filteredAuthors.length === 0 ? (
            <div
              className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 rounded-lg border p-1 shadow-xl"
              style={{
                borderColor: 'var(--color-slate-border)',
                backgroundColor: 'var(--color-panel-strong)',
              }}
            >
              <Typography
                as="span"
                variant="caption"
                tone="warning"
                className="block px-3 py-2"
              >
                {emptyAuthorsText}
              </Typography>
            </div>
          ) : null}
        </div>
      </div>
      <AuthorCreateModal
        t={t}
        showModal={controller.showModal}
        closeModal={controller.closeModal}
        newAuthorName={controller.newAuthorName}
        setNewAuthorName={controller.setNewAuthorName}
        showDescriptionField
        newAuthorDescription={controller.newAuthorDescription}
        setNewAuthorDescription={controller.setNewAuthorDescription}
        nameError={controller.newAuthorNameError}
        newAuthorImageUrl={controller.newAuthorImageUrl}
        setNewAuthorImageUrl={controller.setNewAuthorImageUrl}
        setNewAuthorImageFile={controller.setNewAuthorImageFile}
        saveAuthor={controller.saveAuthor}
      />
    </>
  );
}
