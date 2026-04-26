import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { SearchSelectInput, Typography, useToast } from '@frontend-nx2/ui';
import { useFormContext } from 'react-hook-form';
import { normalizeApiBaseUrl } from '../services/inventory-add-book.api';
import { PublisherCreateModal } from './publisher-create-modal';

type PublisherOption = { id: number; name: string };
type PublisherCoverSelectFieldsProps = {
  t: (key: string) => string;
  dropdownStyle: CSSProperties;
  dropdownButtonStyle: CSSProperties;
  showCover?: boolean;
  itemType?: 'book' | 'product';
  initialPublisher?: string;
  initialCoverType?: 'yumshoq' | 'qattiq' | 'flexible';
  required?: boolean;
};

export function PublisherCoverSelectFields({
  t,
  dropdownStyle,
  dropdownButtonStyle,
  showCover = true,
  itemType = 'book',
  initialPublisher,
  initialCoverType = 'yumshoq',
  required = false,
}: PublisherCoverSelectFieldsProps) {
  const toast = useToast();
  const requiredMarker = t('common.requiredMarker') === 'common.requiredMarker' ? '*' : t('common.requiredMarker');
  const {
    formState: { errors },
  } = useFormContext();
  const publisherError = errors.publisher;
  const publisherWrapRef = useRef<HTMLDivElement | null>(null);
  const [publisherOptions, setPublisherOptions] = useState<PublisherOption[]>(
    [],
  );
  const [publisher, setPublisher] = useState('');
  const [coverType, setCoverType] = useState<'yumshoq' | 'qattiq' | 'flexible'>(
    initialCoverType,
  );
  const [showPublisherOptions, setShowPublisherOptions] = useState(false);
  const [hoveredPublisher, setHoveredPublisher] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isSavingPublisher, setIsSavingPublisher] = useState(false);
  const [newPublisherName, setNewPublisherName] = useState('');
  const [newPublisherNameError, setNewPublisherNameError] = useState('');
  const [newPublisherDescription, setNewPublisherDescription] = useState('');
  const [newPublisherImageUrl, setNewPublisherImageUrl] = useState('');
  const [newPublisherImageFile, setNewPublisherImageFile] = useState<File | null>(
    null,
  );

  const filteredPublishers = useMemo(() => {
    const query = publisher.trim().toLowerCase();
    return query
      ? publisherOptions.filter((item) =>
          item.name.toLowerCase().includes(query),
        )
      : publisherOptions;
  }, [publisher, publisherOptions]);
  const showPublisherDropdown =
    showPublisherOptions && filteredPublishers.length > 0;
  const emptyPublishersText = `${t('app.inventoryAdd.publisherNotFound')} ${t('app.inventoryAdd.addNew')}`;

  const parseErrorMessage = async (response: Response) => {
    const payload = (await response.json().catch(() => null)) as
      | { message?: string | string[] }
      | null;
    if (!payload?.message) return t('common.error');
    return Array.isArray(payload.message)
      ? (payload.message[0] ?? t('common.error'))
      : payload.message;
  };

  useEffect(() => {
    const loadOptions = async () => {
      try {
        const response = await fetch(
          `${normalizeApiBaseUrl()}/publishers?itemType=${itemType}`,
          { credentials: 'include' },
        );
        if (!response.ok) return setPublisherOptions([]);
        const payload = await response.json().catch(() => []);
        const source = Array.isArray(payload)
          ? payload
          : payload &&
              typeof payload === 'object' &&
              Array.isArray((payload as { data?: unknown }).data)
            ? (payload as { data: unknown[] }).data
            : [];
        setPublisherOptions(
          source
            .map((item) => {
              if (!item || typeof item !== 'object') return null;
              const id = Number((item as { id?: unknown }).id);
              const name = String(
                (item as { name?: unknown }).name ?? '',
              ).trim();
              return !id || !name ? null : { id, name };
            })
            .filter((item): item is PublisherOption => Boolean(item)),
        );
      } catch {
        setPublisherOptions([]);
      }
    };
    void loadOptions();
  }, [itemType]);

  useEffect(
    () => setPublisher((initialPublisher ?? '').trim()),
    [initialPublisher],
  );
  useEffect(() => setCoverType(initialCoverType), [initialCoverType]);
  useEffect(
    () => () => {
      if (newPublisherImageUrl) URL.revokeObjectURL(newPublisherImageUrl);
    },
    [newPublisherImageUrl],
  );

  useEffect(() => {
    const onMouseDown = (event: MouseEvent) => {
      if (
        publisherWrapRef.current &&
        !publisherWrapRef.current.contains(event.target as Node)
      ) {
        setShowPublisherOptions(false);
      }
    };
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, []);

  const closeCreateModal = () => {
    setShowCreateModal(false);
    setNewPublisherName('');
    setNewPublisherNameError('');
    setNewPublisherDescription('');
    setNewPublisherImageFile(null);
    if (newPublisherImageUrl) URL.revokeObjectURL(newPublisherImageUrl);
    setNewPublisherImageUrl('');
  };

  const savePublisher = async () => {
    const trimmedName = newPublisherName.trim();
    if (!trimmedName) {
      setNewPublisherNameError("Nashriyot nomini kiriting");
      return;
    }
    setNewPublisherNameError('');
    setIsSavingPublisher(true);
    try {
      let uploadedImageUrl: string | undefined;
      if (newPublisherImageFile) {
        const formData = new FormData();
        formData.set('publisherName', trimmedName);
        formData.set('image', newPublisherImageFile);
        const uploadResponse = await fetch(
          `${normalizeApiBaseUrl()}/publishers/upload-image`,
          {
            method: 'POST',
            credentials: 'include',
            body: formData,
          },
        );
        if (!uploadResponse.ok) {
          const errorMessage = await parseErrorMessage(uploadResponse);
          setNewPublisherNameError(errorMessage);
          return;
        }
        const uploadPayload = (await uploadResponse
          .json()
          .catch(() => null)) as { imageUrl?: string } | null;
        uploadedImageUrl =
          String(uploadPayload?.imageUrl ?? '').trim() || undefined;
      }

      const response = await fetch(`${normalizeApiBaseUrl()}/publishers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          name: trimmedName,
          itemType,
          imageUrl: uploadedImageUrl,
          description: newPublisherDescription.trim() || undefined,
        }),
      });
      if (!response.ok) {
        const errorMessage = await parseErrorMessage(response);
        setNewPublisherNameError(errorMessage);
        return;
      }
      const payload = (await response.json().catch(() => null)) as {
        id?: unknown;
        name?: unknown;
      } | null;
      const createdId = Number(payload?.id ?? 0);
      const createdName = String(payload?.name ?? trimmedName).trim() || trimmedName;
      setPublisher(createdName);
      setPublisherOptions((prev) =>
        prev.some(
          (item) =>
            item.name === createdName || (createdId > 0 && item.id === createdId),
        )
          ? prev
          : [...prev, { id: createdId > 0 ? createdId : Date.now(), name: createdName }],
      );
      closeCreateModal();
      toast.success("Nashriyot muvaffaqiyatli qo'shildi");
    } catch {
      toast.error(t('common.error'));
    } finally {
      setIsSavingPublisher(false);
    }
  };

  return (
    <>
      <div className="space-y-1" ref={publisherWrapRef}>
        <Typography variant="caption" tone="muted">
          {t('app.inventoryAdd.publisher')}
          {required ? (
            <Typography as="span" variant="caption" tone="warning">
              {' '}
              {requiredMarker}
            </Typography>
          ) : null}
        </Typography>
        <div className="relative">
          <SearchSelectInput
            name="publisher"
            required={required}
            errorText={publisherError?.message as string | undefined}
            value={publisher}
            onFocus={() => setShowPublisherOptions(true)}
            onChange={setPublisher}
            showAddButton
            onAddClick={() => {
              setShowPublisherOptions(false);
              setShowCreateModal(true);
            }}
            addButtonAriaLabel={t('app.inventoryAdd.addNew')}
          />
          {showPublisherDropdown ? (
            <div
              className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-56 overflow-y-auto rounded-lg border p-1 shadow-xl"
              style={{
                ...dropdownStyle,
                backgroundColor: 'var(--color-panel-strong)',
              }}
            >
              {filteredPublishers.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center rounded-md px-2 py-1 transition-colors"
                  style={{
                    ...dropdownButtonStyle,
                    backgroundColor:
                      hoveredPublisher === item.name
                        ? 'var(--color-blue-fade-30)'
                        : 'transparent',
                  }}
                  onMouseEnter={() => setHoveredPublisher(item.name)}
                  onMouseLeave={() => setHoveredPublisher('')}
                >
                  <button
                    type="button"
                    onMouseDown={() => {
                      setPublisher(item.name);
                      setShowPublisherOptions(false);
                    }}
                    className="flex min-w-0 flex-1 px-1 py-1 text-left text-sm"
                  >
                    <Typography as="span" variant="caption" tone="title">
                      {item.name}
                    </Typography>
                  </button>
                </div>
              ))}
            </div>
          ) : null}
          {showPublisherOptions && filteredPublishers.length === 0 ? (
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
                {emptyPublishersText}
              </Typography>
            </div>
          ) : null}
        </div>
        {showCover ? (
          <div className="space-y-1">
            <Typography variant="caption" tone="muted">
              {t('app.inventoryAdd.cover')}
            </Typography>
            <select
              name="coverType"
              value={coverType}
              onChange={(event) =>
                setCoverType(
                  event.target.value as 'yumshoq' | 'qattiq' | 'flexible',
                )
              }
              className="h-10 w-full rounded-lg border px-3 text-sm focus-accent"
              style={{
                borderColor: 'var(--color-slate-border)',
                backgroundColor: 'var(--color-panel)',
                color: 'var(--color-title)',
              }}
            >
              <option value="yumshoq">{t('app.inventoryAdd.coverSoft')}</option>
              <option value="qattiq">{t('app.inventoryAdd.coverHard')}</option>
              <option value="flexible">
                {t('app.inventoryAdd.coverFlexible')}
              </option>
            </select>
          </div>
        ) : null}
      </div>
      <PublisherCreateModal
        t={t}
        showModal={showCreateModal}
        closeModal={closeCreateModal}
        newPublisherName={newPublisherName}
        setNewPublisherName={(value) => {
          if (newPublisherNameError) setNewPublisherNameError('');
          setNewPublisherName(value);
        }}
        newPublisherDescription={newPublisherDescription}
        setNewPublisherDescription={setNewPublisherDescription}
        newPublisherImageUrl={newPublisherImageUrl}
        setNewPublisherImageUrl={setNewPublisherImageUrl}
        setNewPublisherImageFile={setNewPublisherImageFile}
        nameError={newPublisherNameError}
        isSaving={isSavingPublisher}
        savePublisher={savePublisher}
      />
    </>
  );
}
