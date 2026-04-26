import { ContainerCard, SectionContainer, Typography } from '@frontend-nx2/ui';

type SummaryCardsProps = {
  system: number;
  counted: number;
  diff: number;
  plusAmount: number;
  minusAmount: number;
};

export function SummaryCards({
  system,
  counted,
  diff,
  plusAmount,
  minusAmount,
}: SummaryCardsProps) {
  const cards = [
    { label: 'Tizim soni', value: system },
    { label: 'Sanalgan son', value: counted },
    { label: 'Farq (miqdor)', value: diff },
    { label: 'Farq + summa', value: plusAmount.toFixed(2) },
    { label: 'Farq - summa', value: minusAmount.toFixed(2) },
  ];

  return (
    <SectionContainer label="Yakuniy ko'rsatkichlar" containerClassName="!p-3">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {cards.map((card) => (
          <ContainerCard key={card.label}>
            <Typography variant="caption" tone="muted">
              {card.label}
            </Typography>
            <Typography variant="h5" tone="white">
              {card.value}
            </Typography>
          </ContainerCard>
        ))}
      </div>
    </SectionContainer>
  );
}
