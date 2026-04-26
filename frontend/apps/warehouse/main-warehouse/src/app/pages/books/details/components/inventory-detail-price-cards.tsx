import { ContainerCard, SectionContainer, Typography } from '@frontend-nx2/ui';

type Props = {
  retailPrice: string;
  wholesalePrice: string;
  averagePrice: string;
  currency: string;
};

export function InventoryDetailPriceCards({
  retailPrice,
  wholesalePrice,
  averagePrice,
  currency,
}: Props) {
  return (
    <SectionContainer label="Oxirgi kirim narxlari">
      <div className="grid gap-3 md:grid-cols-3">
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            Oxirgi kirim narxi (Chakana)
          </Typography>
          <Typography variant="label" tone="titleBright" className="mt-1 font-semibold">
            {retailPrice} {currency}
          </Typography>
        </ContainerCard>
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            Oxirgi kirim narxi (Ulgurji)
          </Typography>
          <Typography variant="label" tone="titleBright" className="mt-1 font-semibold">
            {wholesalePrice} {currency}
          </Typography>
        </ContainerCard>
        <ContainerCard>
          <Typography variant="caption" tone="muted">
            Oxirgi kirim narxi (O'rtacha)
          </Typography>
          <Typography variant="label" tone="titleBright" className="mt-1 font-semibold">
            {averagePrice} {currency}
          </Typography>
        </ContainerCard>
      </div>
    </SectionContainer>
  );
}
