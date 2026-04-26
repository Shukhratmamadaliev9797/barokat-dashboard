import { ContainerCard, Typography } from '@frontend-nx2/ui';

type SupplierDiscountInfoCardProps = {
  label: string;
  value: string;
  onClick?: () => void;
};

export function SupplierDiscountInfoCard({
  label,
  value,
  onClick,
}: SupplierDiscountInfoCardProps) {
  return (
    <ContainerCard>
      <Typography variant="caption" tone="muted">
        {label}
      </Typography>
      {onClick ? (
        <button
          type="button"
          onClick={onClick}
          className="mt-1 text-left"
          style={{ color: 'var(--color-primary)' }}
        >
          <Typography as="span" variant="label" tone="title">
            {value}
          </Typography>
        </button>
      ) : (
        <Typography as="div" variant="label" tone="title" className="mt-1">
          {value}
        </Typography>
      )}
    </ContainerCard>
  );
}
