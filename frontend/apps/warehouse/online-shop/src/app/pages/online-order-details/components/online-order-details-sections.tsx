import { ContainerCard, SectionContainer, Typography } from '@frontend-nx2/ui';
import { useTranslation } from 'react-i18next';
import type { OnlineOrderRow } from '../../online-orders/types/online-orders.types';
import { OnlineOrderDetailsPromotions } from './online-order-details-promotions';

function InfoField({ label, value }: { label: string; value: string }) {
  return (
    <ContainerCard>
      <Typography as="span" variant="caption" tone="muted">
        {label}
      </Typography>
      <Typography as="p" variant="label" tone="title">
        {value || '-'}
      </Typography>
    </ContainerCard>
  );
}

export function OnlineOrderDetailsSections({
  order,
  firstContainerNote,
}: {
  order: OnlineOrderRow;
  firstContainerNote?: string;
}) {
  const { t } = useTranslation();
  const tr = (key: string, fallback: string) => {
    const value = t(key);
    return value && value !== key ? value : fallback;
  };
  const [firstName, ...restName] = (order.customer || '').trim().split(/\s+/);
  const lastName = restName.join(' ').trim();
  const isPickupDelivery = order.deliveryType === 'pickup';
  const hasMapCoords =
    Number.isFinite(order.deliveryLat) && Number.isFinite(order.deliveryLng);
  const addressQuery = [order.region, order.district, order.address]
    .map((part) => (part || '').trim())
    .filter(Boolean)
    .join(', ');
  const hasAddressQuery = addressQuery.length > 0;
  const mapQuery = hasMapCoords
    ? `${order.deliveryLat},${order.deliveryLng}`
    : hasAddressQuery
      ? encodeURIComponent(addressQuery)
      : '';
  const canShowMap = Boolean(mapQuery);
  const googleMapsUrl = canShowMap
    ? `https://www.google.com/maps?q=${mapQuery}`
    : '';
  const googleMapsEmbedUrl = canShowMap
    ? `https://maps.google.com/maps?q=${mapQuery}&z=15&output=embed`
    : '';
  const deliveryAddressCards = [
    { label: 'Xonadon/ofis', value: order.apartmentOrOffice || '' },
    { label: 'Kirish', value: order.entrance || '' },
    { label: 'Qavat', value: order.floor || '' },
    { label: 'Domofon', value: order.intercom || '' },
  ].filter((item) => item.value.trim().length > 0);
  const hasCourierNote = Boolean((order.courierNote || '').trim());

  return (
    <div className="space-y-3">
      <SectionContainer label="Haridor">
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
          <InfoField label="Ism" value={firstName || '-'} />
          <InfoField label="Familya" value={lastName || '-'} />
          <InfoField label="Telefon" value={order.phone} />
          <InfoField label="Email" value={order.email || '-'} />
        </div>
        {firstContainerNote ? (
          <div className="mt-2">
            <InfoField label="Sabab" value={firstContainerNote} />
          </div>
        ) : null}
      </SectionContainer>

      <SectionContainer label="Yetkazib berish manzili">
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
          <InfoField label="Viloyat" value={order.region} />
          <InfoField label="Tuman" value={order.district} />
        </div>
        {isPickupDelivery ? (
          <div className="mt-2 space-y-2">
            <InfoField
              label="Yetkazib berish turi"
              value="Qabul qilish punkti"
            />
            <InfoField
              label="Punkt manzili"
              value={order.pickupPoint || order.address || '-'}
            />
            <ContainerCard>
              <Typography variant="caption" tone="muted">
                {tr(
                  'onlineOrderDetails.delivery.pickupInfo',
                  "Buyurtma tanlangan qabul qilish punktiga yetkazib beriladi.",
                )}
              </Typography>
            </ContainerCard>
          </div>
        ) : (
          <>
            <div className="mt-2">
              <InfoField label="To'liq manzil" value={order.address} />
            </div>
            {deliveryAddressCards.length > 0 ? (
              <div className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-4">
                {deliveryAddressCards.map((item) => (
                  <InfoField
                    key={item.label}
                    label={item.label}
                    value={item.value}
                  />
                ))}
              </div>
            ) : null}
            {hasCourierNote ? (
              <div className="mt-2">
                <InfoField
                  label="Kuryer uchun izoh"
                  value={order.courierNote || '-'}
                />
              </div>
            ) : null}
            <div className="mt-2 space-y-2">
              {canShowMap ? (
                <>
                  <div
                    className="overflow-hidden rounded-xl border"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    <iframe
                      title="Yetkazib berish manzili xaritada"
                      src={googleMapsEmbedUrl}
                      width="100%"
                      height="260"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      style={{ border: 0, display: 'block' }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      window.open(googleMapsUrl, '_blank', 'noopener,noreferrer');
                    }}
                    className="inline-flex h-9 items-center rounded-lg border px-3 text-sm font-medium transition-opacity hover:opacity-80"
                    style={{
                      borderColor: 'var(--color-slate-border)',
                      color: 'var(--color-title)',
                    }}
                  >
                    <Typography as="span" variant="label" tone="title">
                      {tr('onlineOrderDetails.delivery.openMap', "Google Maps'da ochish")}
                    </Typography>
                  </button>
                </>
              ) : (
                <Typography variant="caption" tone="muted">
                  {tr(
                    'onlineOrderDetails.delivery.noMap',
                    "Xarita uchun manzil ma'lumoti mavjud emas.",
                  )}
                </Typography>
              )}
            </div>
          </>
        )}
        {order.comment ? (
          <div className="mt-2">
            <InfoField label="Izoh" value={order.comment} />
          </div>
        ) : null}
      </SectionContainer>

      <OnlineOrderDetailsPromotions order={order} />
    </div>
  );
}
