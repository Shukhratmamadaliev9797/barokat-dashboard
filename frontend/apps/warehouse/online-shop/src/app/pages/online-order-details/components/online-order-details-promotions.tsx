import { ContainerCard, SectionContainer, Typography } from '@frontend-nx2/ui';
import { useTranslation } from 'react-i18next';
import type { OnlineOrderRow } from '../../online-orders/types/online-orders.types';
import { formatMoney } from '../../online-orders/utils/online-orders.utils';

function PromoField({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <Typography as="span" variant="caption" tone="muted">
        {label}
      </Typography>
      <Typography as="p" variant="label" tone="title">
        {value || '-'}
      </Typography>
    </div>
  );
}

function formatPromotionType(type?: string | null): string {
  if (type === 'percent') return 'Foiz (%)';
  if (type === 'fixed_amount') return "Qat'iy summa";
  if (type === 'fixed_price') return 'Yangi narx';
  return '-';
}

function formatPromotionValue(type?: string | null, value?: number | null): string {
  const normalizedValue =
    value === null || value === undefined || !Number.isFinite(value) ? null : value;
  if (normalizedValue === null) return '-';
  if (type === 'percent') return `${normalizedValue}%`;
  return formatMoney(normalizedValue);
}

export function OnlineOrderDetailsPromotions({ order }: { order: OnlineOrderRow }) {
  const { t } = useTranslation();
  const tr = (key: string, fallback: string) => {
    const value = t(key);
    return value && value !== key ? value : fallback;
  };

  const discountMap = new Map<string, { name: string; type: string; value: string }>();

  for (const item of order.items) {
    const hasDiscount = (item.lineDiscountTotal ?? 0) > 0;
    const inferredDiscountPerUnit = Math.max(
      0,
      Number(item.originalPrice ?? 0) - Number(item.discountPrice ?? 0),
    );
    const hasDiscountMeta =
      Boolean(item.discountId) ||
      Boolean(item.discountType) ||
      item.discountValue !== null && item.discountValue !== undefined;
    if (!hasDiscount && !hasDiscountMeta && inferredDiscountPerUnit <= 0) continue;

    const rawDiscountId = Number(item.discountId);
    const discountId =
      Number.isInteger(rawDiscountId) && rawDiscountId > 0 ? rawDiscountId : null;
    const effectiveDiscountType = item.discountType ?? (inferredDiscountPerUnit > 0 ? 'fixed_amount' : null);
    const effectiveDiscountValue =
      item.discountValue !== null && item.discountValue !== undefined
        ? item.discountValue
        : inferredDiscountPerUnit > 0
          ? inferredDiscountPerUnit
          : null;
    const key =
      discountId === null
        ? `${effectiveDiscountType ?? 'unknown'}-${effectiveDiscountValue ?? 'unknown'}`
        : `id-${discountId}`;

    if (discountMap.has(key)) continue;

    const normalizedName = item.discountName?.trim();
    discountMap.set(key, {
      name:
        normalizedName && normalizedName.length > 0
          ? normalizedName
          : discountId === null
            ? tr('onlineOrderDetails.promotions.autoDiscount', "Avtomatik chegirma")
            : `${tr('onlineOrderDetails.promotions.discount', 'Chegirma')} #${discountId}`,
      type: formatPromotionType(effectiveDiscountType),
      value: formatPromotionValue(effectiveDiscountType, effectiveDiscountValue),
    });
  }

  const discountUsage = [...discountMap.values()];
  const hasCoupon =
    (order.couponDiscountAmount ?? 0) > 0 ||
    Boolean(order.couponCode?.trim()) ||
    Boolean(order.couponId);
  const couponName = order.couponName?.trim() || '-';
  const couponCode = order.couponCode?.trim() || '-';
  const couponType = formatPromotionType(order.couponDiscountType);
  const couponValue = formatPromotionValue(
    order.couponDiscountType,
    order.couponDiscountValue,
  );

  if (discountUsage.length === 0 && !hasCoupon) {
    return null;
  }

  return (
    <>
      {discountUsage.length > 0 ? (
        <SectionContainer
          label={tr('onlineOrderDetails.promotions.discountSection', "Chegirma ma'lumotlari")}
        >
          <div className="space-y-2">
            {discountUsage.map((discount, index) => (
              <div
                key={`${discount.name}-${index}`}
                className="grid grid-cols-1 gap-2 md:grid-cols-3"
              >
                <ContainerCard>
                  <PromoField
                    label={tr('onlineOrderDetails.promotions.discountName', 'Chegirma nomi')}
                    value={discount.name}
                  />
                </ContainerCard>
                <ContainerCard>
                  <PromoField
                    label={tr('onlineOrderDetails.promotions.discountType', 'Chegirma turi')}
                    value={discount.type}
                  />
                </ContainerCard>
                <ContainerCard>
                  <PromoField
                    label={tr('onlineOrderDetails.promotions.discountValue', 'Miqdori')}
                    value={discount.value}
                  />
                </ContainerCard>
              </div>
            ))}
          </div>
        </SectionContainer>
      ) : null}

      {hasCoupon ? (
        <SectionContainer
          label={tr('onlineOrderDetails.promotions.couponSection', "Promokod ma'lumotlari")}
        >
          <ContainerCard>
            <div className="grid grid-cols-1 gap-2 md:grid-cols-4">
              <PromoField
                label={tr('onlineOrderDetails.promotions.couponName', 'Nomi')}
                value={couponName}
              />
              <PromoField
                label={tr('onlineOrderDetails.promotions.couponCode', 'Code')}
                value={couponCode}
              />
              <PromoField
                label={tr('onlineOrderDetails.promotions.couponType', 'Turi')}
                value={couponType}
              />
              <PromoField
                label={tr('onlineOrderDetails.promotions.couponValue', 'Miqdori')}
                value={couponValue}
              />
            </div>
          </ContainerCard>
        </SectionContainer>
      ) : null}
    </>
  );
}
