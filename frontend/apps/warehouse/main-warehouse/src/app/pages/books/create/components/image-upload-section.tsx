import { SectionContainer, type CSSProperties } from '@frontend-nx2/ui';
import { useEffect, useRef, useState } from 'react';
import type { SelectedImage } from '../hooks/use-image-picker';
import { ImageUploadAddCard } from './image-upload-add-card';
import { ImageUploadExistingCard } from './image-upload-existing-card';
import { ImageUploadPreviewModal } from './image-upload-preview-modal';
import { ImageUploadSelectedCard } from './image-upload-selected-card';
import type { TranslateFn } from './image-upload-types';

type ImageUploadSectionProps = {
  t: TranslateFn;
  cardStyle: CSSProperties;
  images: SelectedImage[];
  imageCount: number;
  addImages: (files: FileList | null) => void;
  removeImage: (id: string) => void;
  reorderImages?: (sourceId: string, targetId: string) => void;
  existingImages?: string[];
  reorderExistingImages?: (sourceUrl: string, targetUrl: string) => void;
  removeExistingImage?: (url: string) => void;
  resolveImageCandidates?: (url: string) => string[];
};

export function ImageUploadSection({
  t,
  cardStyle,
  images,
  addImages,
  removeImage,
  reorderImages,
  existingImages = [],
  reorderExistingImages,
  removeExistingImage,
  resolveImageCandidates,
}: ImageUploadSectionProps) {
  const [previewImageUrl, setPreviewImageUrl] = useState('');
  const [draggedImageId, setDraggedImageId] = useState<string | null>(null);
  const [draggedExistingUrl, setDraggedExistingUrl] = useState<string | null>(null);
  const draggedImageIdRef = useRef<string | null>(null);
  const draggedExistingUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (!previewImageUrl) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPreviewImageUrl('');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewImageUrl]);

  return (
    <div>
      <SectionContainer
        label={t('app.inventoryAdd.images')}
        labelTone="muted"
        containerClassName="space-y-3 p-5"
        containerStyle={cardStyle}
      >
        <div className="flex gap-3 overflow-x-auto pb-1">
          {existingImages.map((url) => (
            <div
              key={url}
              draggable
              className={draggedExistingUrl === url ? 'cursor-grabbing opacity-70' : 'cursor-grab'}
              onDragStart={(event) => {
                setDraggedExistingUrl(url);
                draggedExistingUrlRef.current = url;
                event.dataTransfer.effectAllowed = 'move';
                event.dataTransfer.setData('text/plain', url);
              }}
              onDragOver={(event) => {
                event.preventDefault();
                const sourceUrl = event.dataTransfer.getData('text/plain') || draggedExistingUrlRef.current;
                if (!sourceUrl || sourceUrl === url) return;
                event.dataTransfer.dropEffect = 'move';
              }}
              onDrop={(event) => {
                event.preventDefault();
                const sourceUrl = event.dataTransfer.getData('text/plain') || draggedExistingUrlRef.current;
                if (!sourceUrl || sourceUrl === url) return;
                reorderExistingImages?.(sourceUrl, url);
                setDraggedExistingUrl(null);
                draggedExistingUrlRef.current = null;
              }}
              onDragEnd={() => {
                setDraggedExistingUrl(null);
                draggedExistingUrlRef.current = null;
              }}
            >
              <ImageUploadExistingCard
                t={t}
                url={url}
                onPreview={setPreviewImageUrl}
                onRemove={removeExistingImage}
                resolveImageCandidates={resolveImageCandidates}
              />
            </div>
          ))}

          {images.map((image) => (
            <div
              key={image.id}
              draggable
              className={draggedImageId === image.id ? 'cursor-grabbing opacity-70' : 'cursor-grab'}
              onDragStart={(event) => {
                setDraggedImageId(image.id);
                draggedImageIdRef.current = image.id;
                event.dataTransfer.effectAllowed = 'move';
                event.dataTransfer.setData('text/plain', image.id);
              }}
              onDragOver={(event) => {
                event.preventDefault();
                const sourceId = event.dataTransfer.getData('text/plain') || draggedImageIdRef.current;
                if (!sourceId || sourceId === image.id) return;
                event.dataTransfer.dropEffect = 'move';
              }}
              onDrop={(event) => {
                event.preventDefault();
                const sourceId = event.dataTransfer.getData('text/plain') || draggedImageIdRef.current;
                if (!sourceId || sourceId === image.id) return;
                reorderImages?.(sourceId, image.id);
                setDraggedImageId(null);
                draggedImageIdRef.current = null;
              }}
              onDragEnd={() => {
                setDraggedImageId(null);
                draggedImageIdRef.current = null;
              }}
            >
              <ImageUploadSelectedCard
                t={t}
                image={image}
                onPreview={setPreviewImageUrl}
                onRemove={removeImage}
              />
            </div>
          ))}

          <ImageUploadAddCard t={t} onSelectFiles={addImages} />
        </div>
      </SectionContainer>

      <ImageUploadPreviewModal
        t={t}
        previewImageUrl={previewImageUrl}
        onClose={() => setPreviewImageUrl('')}
      />
    </div>
  );
}
