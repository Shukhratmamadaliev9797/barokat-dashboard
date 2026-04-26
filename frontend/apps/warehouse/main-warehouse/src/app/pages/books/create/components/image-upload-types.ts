import type { SelectedImage } from '../hooks/use-image-picker';

export type TranslateFn = (key: string, vars?: Record<string, string | number>) => string;

export type ExistingImageCardProps = {
  t: TranslateFn;
  url: string;
  onPreview: (url: string) => void;
  onRemove?: (url: string) => void;
  resolveImageCandidates?: (url: string) => string[];
};

export type SelectedImageCardProps = {
  t: TranslateFn;
  image: SelectedImage;
  onPreview: (url: string) => void;
  onRemove: (id: string) => void;
};
