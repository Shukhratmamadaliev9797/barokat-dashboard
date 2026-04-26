import { Button, Card, Typography } from '@frontend-nx2/ui';
import type { CSSProperties } from 'react';
import type { BookVariantSearchItem, VariantMeta } from '../types';
import { formatMoney } from '../utils';

type Props = {
  inputStyle: CSSProperties;
  sectionStyle: CSSProperties;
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
    sectionStyle,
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

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/55 p-4" role="presentation" onClick={closeVariantModal}>
      <div className="w-full max-w-3xl rounded-2xl border p-4 md:p-5" style={sectionStyle} role="dialog" aria-modal="true" aria-label="Mahsulot tanlash" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center justify-between gap-3">
          <Typography variant="h4" tone="white">Mahsulot ma&apos;lumotlari</Typography>
          <button type="button" className="flex h-8 w-8 items-center justify-center rounded-md border text-sm" style={inputStyle} onClick={closeVariantModal} aria-label="Yopish">X</button>
        </div>

        <div className="mt-3 grid gap-3 md:grid-cols-[240px_1fr]">
          <Card className="p-3" style={inputStyle}>
            <div className="rounded-lg border p-2" style={inputStyle}>
              {variantModalLoading ? (
                <div className="flex h-[220px] items-center justify-center text-xs opacity-75">Yuklanmoqda...</div>
              ) : selectedVariantImages.length === 0 ? (
                <div className="flex h-[220px] items-center justify-center text-xs opacity-75">Rasm topilmadi</div>
              ) : (
                <img
                  src={selectedVariantImages[0]}
                  alt={variantMeta?.productName || selectedVariant.productName?.trim() || selectedVariant.title}
                  className="h-[220px] w-full rounded-md object-contain"
                />
              )}
            </div>
          </Card>

          <div className="space-y-3">
            <Card className="p-3" style={inputStyle}>
              <div className="grid gap-2 md:grid-cols-2">
                <MetaCell label="Nomi" value={variantMeta?.productName || selectedVariant.productName?.trim() || selectedVariant.title} inputStyle={inputStyle} />
                <MetaCell label="Muallif" value={variantMeta?.authorName || '-'} inputStyle={inputStyle} />
                <MetaCell label="Nashriyot" value={variantMeta?.publisherName || '-'} inputStyle={inputStyle} />
                <MetaCell label="Kategoriya" value={variantMeta?.categoryName || '-'} inputStyle={inputStyle} />
                <MetaCell label="Narx" value={`${formatMoney(selectedVariant.wholesalePrice)} so'm`} inputStyle={inputStyle} />
                <MetaCell label="Asosiy ombor qoldig'i" value={`${selectedVariantStock} ta`} inputStyle={inputStyle} warning={isSelectedVariantOutOfStock} />
              </div>
            </Card>

            <Card className="p-3" style={inputStyle}>
              <div className="grid gap-3 md:grid-cols-[1fr_1fr_auto] md:items-end">
                <div className="space-y-1">
                  <Typography variant="caption" tone="muted">Miqdor</Typography>
                  <div className="flex items-center gap-2">
                    <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-lg border text-sm" style={inputStyle} onClick={() => stepModalQuantity(-1)}>-</button>
                    <input value={variantModalQuantity} onChange={(event) => setVariantModalQuantity(event.target.value)} placeholder="Miqdor" className="h-10 w-full rounded-lg border px-3 text-center text-sm outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" style={inputStyle} />
                    <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-lg border text-sm" style={inputStyle} onClick={() => stepModalQuantity(1)}>+</button>
                  </div>
                </div>
                <div className="space-y-1">
                  <Typography variant="caption" tone="muted">Umumiy summa</Typography>
                  <div className="flex h-10 items-center rounded-lg border px-3 text-sm" style={inputStyle}>{formatMoney(selectedVariantLineTotal)} so&apos;m</div>
                </div>
                <Button label="Tasdiqlash" tone="primary" size="sm" disabled={isSelectedVariantOutOfStock} onClick={confirmVariantSelection} />
              </div>
            </Card>
          </div>
        </div>

        {isSelectedVariantOutOfStock ? (
          <div className="mt-3 rounded-lg border px-3 py-2" style={inputStyle}>
            <Typography variant="caption" tone="warning">Bu mahsulot omborda yo&apos;q. Qoldiqdan ortiq buyurtma berib bo&apos;lmaydi.</Typography>
          </div>
        ) : null}
        {variantModalError ? (
          <div className="mt-3"><Typography variant="caption" tone="warning">{variantModalError}</Typography></div>
        ) : null}
      </div>
    </div>
  );
}

function MetaCell({
  label,
  value,
  inputStyle,
  warning = false,
}: {
  label: string;
  value: string;
  inputStyle: CSSProperties;
  warning?: boolean;
}) {
  return (
    <div className="space-y-1 rounded-lg border p-2" style={inputStyle}>
      <Typography variant="caption" tone="muted">{label}</Typography>
      <Typography as="span" variant="label" tone={warning ? 'warning' : 'title'}>{value}</Typography>
    </div>
  );
}
