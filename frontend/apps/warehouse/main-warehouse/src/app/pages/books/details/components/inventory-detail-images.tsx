import { PhotoProvider, PhotoView } from 'react-photo-view';
import { SectionContainer } from '@frontend-nx2/ui';

type Props = {
  title: string;
  imageUrls: string[];
  imageCandidates: (url: string) => string[];
  onImageError: (event: React.SyntheticEvent<HTMLImageElement>) => void;
};

export function InventoryDetailImages({
  title,
  imageUrls,
  imageCandidates,
  onImageError,
}: Props) {
  if (imageUrls.length === 0) return null;

  return (
    <SectionContainer label="Rasmlar">
      <div className="flex flex-wrap gap-2">
        <PhotoProvider>
          {imageUrls.map((url) => {
            const candidates = imageCandidates(url);
            if (candidates.length === 0) return null;
            return (
              <PhotoView key={url} src={candidates[0]}>
                <img
                  src={candidates[0]}
                  data-fallbacks={JSON.stringify(candidates.slice(1))}
                  onError={onImageError}
                  alt={title}
                  className="h-52 w-36 cursor-zoom-in rounded-lg border object-cover"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                />
              </PhotoView>
            );
          })}
        </PhotoProvider>
      </div>
    </SectionContainer>
  );
}
