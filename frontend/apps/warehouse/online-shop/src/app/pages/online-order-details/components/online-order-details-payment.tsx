import { ContainerCard, SectionContainer, Typography } from '@frontend-nx2/ui';
import { formatMoney } from '../../online-orders/utils/online-orders.utils';
import type { OnlineOrderRow } from '../../online-orders/types/online-orders.types';

type Props = {
  order: OnlineOrderRow;
};

function PaymentField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <ContainerCard className="min-w-0 flex-1">
      <Typography variant="caption" tone="muted">
        {label}
      </Typography>
      <Typography variant="label" tone="title">
        {value}
      </Typography>
    </ContainerCard>
  );
}

export function OnlineOrderDetailsPayment({ order }: Props) {
  return (
    <SectionContainer label="To'lov tafsilotlari">
      <div className="flex flex-nowrap gap-2">
        <PaymentField
          label="Mahsulotlar summasi"
          value={formatMoney(order.onlineAmount)}
        />
        <PaymentField
          label="Chegirma"
          value={formatMoney(order.discountAmount)}
        />
        <PaymentField
          label="Jami"
          value={formatMoney(order.totalAmount)}
        />
      </div>
    </SectionContainer>
  );
}
