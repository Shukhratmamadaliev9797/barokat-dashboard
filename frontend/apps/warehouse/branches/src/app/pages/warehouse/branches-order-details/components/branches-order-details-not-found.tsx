import { BackButton, Typography } from '@frontend-nx2/ui';
import { useNavigate } from 'react-router-dom';
import { BranchesPageHeader } from '../../../../components/branches-page-header';

type BranchesOrderDetailsNotFoundProps = {
  panelStrongStyle: Record<string, string>;
};

export function BranchesOrderDetailsNotFound({
  panelStrongStyle,
}: BranchesOrderDetailsNotFoundProps) {
  const navigate = useNavigate();

  return (
    <section className="space-y-4">
      <BranchesPageHeader
        title="Buyurtma topilmadi"
        description="Buyurtma mavjud emas yoki o'chirilgan."
        icon={
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M4 5h16M4 12h16M4 19h10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
        action={<BackButton onClick={() => navigate('/main-warehouse/branches/orders')} />}
      />
      <div className="rounded-xl border p-4" style={panelStrongStyle}>
        <Typography variant="p" tone="muted">
          Buyurtma mavjud emas yoki o'chirilgan.
        </Typography>
      </div>
    </section>
  );
}
