import {
  Button,
  ContainerCard,
  ModalLayout,
  SectionContainer,
  Typography,
} from '@frontend-nx2/ui';
import type { BookVariantSearchItem, VariantMeta } from '../types';
import { formatMoney } from '../utils';

type Props = {
  inputStyle: React.CSSProperties;
  sectionStyle: React.CSSProperties;
  isVariantModalOpen: boolean;
  selectedVariant: BookVariantSearchItem | null;
  selectedVariantImages: string[];
  variantMeta: VariantMeta | null;
  variantModalLoading: boolean;
  variantModalQuantity: string;
  variantModalError: string;
  isSelectedVariantOutOfStock: boolean;
  selectedVariantStock: number;
  selectedVariantLineTotal: number;
  closeVariantModal: () => void;
  confirmVariantSelection: () => void;
  setVariantModalQuantity: (value: string) => void;
  stepModalQuantity: (delta: number) => void;
};

export function BranchReplenishmentVariantModal(props: Props) {
  const {
    inputStyle,
    isVariantModalOpen,
    selectedVariant,
    selectedVariantImages,
    variantMeta,
    variantModalLoading,
    variantModalQuantity,
    variantModalError,
    isSelectedVariantOutOfStock,
    selectedVariantStock,
    selectedVariantLineTotal,
    closeVariantModal,
    confirmVariantSelection,
    setVariantModalQuantity,
    stepModalQuantity,
  } = props;

  if (!isVariantModalOpen || !selectedVariant) return null;

  const productName =
    variantMeta?.productName || selectedVariant.productName?.trim() || selectedVariant.title || '-';
  const retailPrice = formatMoney(selectedVariant.retailPrice);
  const wholesalePrice = formatMoney(selectedVariant.wholesalePrice);
  const salePrice = formatMoney(selectedVariant.salePrice);
  const apiBase = (
    import.meta.env.VITE_MAIN_WAREHOUSE_API_URL ??
    import.meta.env.VITE_GATEWAY_API_URL ??
    import.meta.env.VITE_ROOT_API_URL ??
    'http://localhost:9000/api'
  ).replace(/\/$/, '');
  const origin = apiBase.replace(/\/api\/?$/, '');
  const imageCandidates = (url: string) => {
    if (!url) return [];
    if (url.startsWith('http://') || url.startsWith('https://')) return [url];
    const normalized = url.startsWith('/') ? url : `/${url}`;
    return [`${apiBase}${normalized}`, `${origin}${normalized}`, normalized];
  };
  const onImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const target = event.currentTarget;
    const fallbacks = JSON.parse(target.dataset.fallbacks || '[]') as string[];
    const next = fallbacks.shift();
    if (!next) return;
    target.dataset.fallbacks = JSON.stringify(fallbacks);
    target.src = next;
  };

  const mainImageCandidates =
    selectedVariantImages.length > 0 ? imageCandidates(selectedVariantImages[0]) : [];

  return (
    <ModalLayout
      isOpen={isVariantModalOpen}
      onClose={closeVariantModal}
      title="Mahsulot ma'lumotlari"
      description="Asosiy ma'lumotlar va narxlar"
      width="1100px"
    >
      <div className="space-y-4">
        <SectionContainer label="Umumiy ma'lumotlar">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
            <InfoCard title="Nomi" value={productName} />
            <InfoCard title="Asosiy ombor qoldig'i" value={`${selectedVariantStock} ta`} />
            <InfoCard title="Muallif" value={variantMeta?.authorName || '-'} />
            <InfoCard title="Nashriyot" value={variantMeta?.publisherName || '-'} />
            <InfoCard title="Kategoriya" value={variantMeta?.categoryName || '-'} />
            <InfoCard title="Barcode" value={variantMeta?.barcode || '-'} />
            <InfoCard title="Muqova turi" value={variantMeta?.coverType || '-'} />
            <InfoCard title="Betlar soni" value={variantMeta?.pageCount || '-'} />
            <InfoCard title="Yozuv tili" value={variantMeta?.writtenLanguageName || '-'} />
            <InfoCard title="Kontent tili" value={variantMeta?.contentLanguageName || '-'} />
          </div>
          <ContainerCard>
            <Typography variant="caption" tone="muted">
              Tavsif
            </Typography>
            <Typography variant="label" tone="title">
              {variantMeta?.description || '-'}
            </Typography>
          </ContainerCard>
        </SectionContainer>

        <SectionContainer label="Rasmlar">
          <div className="flex flex-wrap gap-2">
            {variantModalLoading ? (
              <ContainerCard>
                <div className="flex h-52 w-36 items-center justify-center text-xs opacity-75">Yuklanmoqda...</div>
              </ContainerCard>
            ) : mainImageCandidates.length === 0 ? (
              <ContainerCard>
                <div className="flex h-52 w-36 items-center justify-center text-xs opacity-75">Rasm topilmadi</div>
              </ContainerCard>
            ) : (
              <>
                <img
                  src={mainImageCandidates[0]}
                  data-fallbacks={JSON.stringify(mainImageCandidates.slice(1))}
                  onError={onImageError}
                  alt={productName}
                  className="rounded-lg border object-cover"
                  style={{
                    borderColor: 'var(--color-slate-border)',
                    width: '9rem',
                    minWidth: '9rem',
                    maxWidth: '9rem',
                    height: '13rem',
                    minHeight: '13rem',
                    maxHeight: '13rem',
                  }}
                />
                {selectedVariantImages.slice(1).map((image, idx) => {
                  const candidates = imageCandidates(image);
                  if (candidates.length === 0) return null;
                  return (
                    <img
                      key={`${image}-${idx}`}
                      src={candidates[0]}
                      data-fallbacks={JSON.stringify(candidates.slice(1))}
                      onError={onImageError}
                      alt={`${productName}-${idx + 2}`}
                      className="rounded-lg border object-cover"
                      style={{
                        borderColor: 'var(--color-slate-border)',
                        width: '9rem',
                        minWidth: '9rem',
                        maxWidth: '9rem',
                        height: '13rem',
                        minHeight: '13rem',
                        maxHeight: '13rem',
                      }}
                    />
                  );
                })}
              </>
            )}
          </div>
        </SectionContainer>

        <SectionContainer label="Narxlar">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <InfoCard title="Ulgurji narx" value={`${wholesalePrice} so'm`} />
            <InfoCard title="Chakana narx" value={`${retailPrice} so'm`} />
            <InfoCard title="3 narx" value={`${salePrice} so'm`} />
          </div>
        </SectionContainer>

        <SectionContainer label="So'rovga qo'shish">
          <div className="space-y-3">
            <div className="space-y-1">
              <Typography variant="caption" tone="muted">
                Miqdor
              </Typography>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border text-sm"
                  style={inputStyle}
                  onClick={() => stepModalQuantity(-1)}
                >
                  -
                </button>
                <input
                  value={variantModalQuantity}
                  onChange={(event) => setVariantModalQuantity(event.target.value)}
                  className="h-10 w-full rounded-lg border px-3 text-center text-sm outline-none"
                  style={inputStyle}
                />
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border text-sm"
                  style={inputStyle}
                  onClick={() => stepModalQuantity(1)}
                >
                  +
                </button>
              </div>
            </div>
            <InfoCard title="Umumiy summa" value={`${formatMoney(selectedVariantLineTotal)} so'm`} />
          </div>
          {variantModalError ? (
            <Typography variant="caption" tone="warning">
              {variantModalError}
            </Typography>
          ) : null}
        </SectionContainer>
        <div className="flex justify-end">
          <Button
            label="Tasdiqlash"
            tone="primary"
            size="sm"
            disabled={isSelectedVariantOutOfStock}
            onClick={confirmVariantSelection}
          />
        </div>
      </div>
    </ModalLayout>
  );
}

function InfoCard({ title, value }: { title: string; value: string }) {
  return (
    <ContainerCard>
      <Typography variant="caption" tone="muted">
        {title}
      </Typography>
      <Typography variant="label" tone="title">
        {value}
      </Typography>
    </ContainerCard>
  );
}
