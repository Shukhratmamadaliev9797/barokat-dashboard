import { useEffect, useMemo, useRef, useState } from 'react';

export type SelectedImage = {
  id: string;
  file: File;
  previewUrl: string;
  status: 'uploading' | 'ready';
  progress: number;
};

export function useImagePicker() {
  const [images, setImages] = useState<SelectedImage[]>([]);
  const imagesRef = useRef<SelectedImage[]>([]);
  const timerMapRef = useRef<Record<string, number>>({});

  useEffect(() => {
    imagesRef.current = images;
  }, [images]);

  useEffect(() => {
    return () => {
      Object.values(timerMapRef.current).forEach((timer) =>
        window.clearInterval(timer),
      );
      imagesRef.current.forEach((image) =>
        URL.revokeObjectURL(image.previewUrl),
      );
    };
  }, []);

  const imageCount = useMemo(() => images.length, [images]);

  const addImages = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const nextItems: SelectedImage[] = Array.from(files).map((file) => ({
      id: `${file.name}-${file.lastModified}-${Math.random().toString(36).slice(2, 10)}`,
      file,
      previewUrl: URL.createObjectURL(file),
      status: 'uploading',
      progress: 0,
    }));

    setImages((prev) => [...prev, ...nextItems]);

    nextItems.forEach((item) => {
      const timer = window.setInterval(() => {
        setImages((prev) =>
          prev.map((current) => {
            if (current.id !== item.id) return current;
            const nextProgress = Math.min(current.progress + 20, 100);
            const nextStatus = nextProgress >= 100 ? 'ready' : 'uploading';
            return { ...current, progress: nextProgress, status: nextStatus };
          }),
        );
      }, 140);

      timerMapRef.current[item.id] = timer;

      window.setTimeout(() => {
        const activeTimer = timerMapRef.current[item.id];
        if (activeTimer) {
          window.clearInterval(activeTimer);
          delete timerMapRef.current[item.id];
        }
        setImages((prev) =>
          prev.map((current) =>
            current.id === item.id
              ? { ...current, progress: 100, status: 'ready' }
              : current,
          ),
        );
      }, 800);
    });
  };

  const removeImage = (id: string) => {
    setImages((prev) => {
      const target = prev.find((image) => image.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      const activeTimer = timerMapRef.current[id];
      if (activeTimer) {
        window.clearInterval(activeTimer);
        delete timerMapRef.current[id];
      }
      return prev.filter((image) => image.id !== id);
    });
  };

  const reorderImages = (sourceId: string, targetId: string) => {
    if (sourceId === targetId) return;

    setImages((prev) => {
      const sourceIndex = prev.findIndex((image) => image.id === sourceId);
      const targetIndex = prev.findIndex((image) => image.id === targetId);
      if (sourceIndex < 0 || targetIndex < 0) return prev;

      const next = [...prev];
      const [moved] = next.splice(sourceIndex, 1);
      next.splice(targetIndex, 0, moved);
      return next;
    });
  };

  return {
    images,
    imageCount,
    addImages,
    removeImage,
    reorderImages,
  };
}
