import { Card, IconOutlineButton, Typography, useToast } from '@frontend-nx2/ui';
import { useNavigate, useParams } from 'react-router-dom';
import { ActionBar } from './components/action-bar';
import { LinesTable } from './components/lines-table';
import { MovementsTable } from './components/movements-table';
import { SummaryCards } from './components/summary-cards';
import { useInventoryDetailsPage } from './hooks/use-inventory-details-page';
import { panelStrongStyle } from './styles/inventory-details.styles';

export function InventoryDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const controller = useInventoryDetailsPage({ id, toast });

  if (!id) return null;

  if (controller.isLoading || !controller.doc) {
    return (
      <Card className="p-5" style={panelStrongStyle}>
        <Typography variant="p" tone="muted">
          Yuklanmoqda...
        </Typography>
      </Card>
    );
  }

  return (
    <section className="space-y-4">
      <ActionBar
        document={controller.doc}
        onBack={() => navigate('/main-warehouse/inspection/inventory')}
      />
      {controller.doc.status === 'in_progress' ? (
        <div className="flex justify-end">
          <IconOutlineButton
            label="Reviziyani davom etish"
            size="sm"
            icon={<ContinueIcon size={16} />}
            iconColor="#16a34a"
            onClick={() => navigate('/main-warehouse/inspection/inventory/yangi')}
          />
        </div>
      ) : null}

      <SummaryCards
        system={controller.summary.system}
        counted={controller.summary.counted}
        diff={controller.summary.diff}
        plusAmount={controller.summary.plusAmount}
        minusAmount={controller.summary.minusAmount}
      />

      <div className="space-y-2">
        <Typography variant="h6" tone="white">
          Reviziya natijalari
        </Typography>
        <LinesTable
          rows={controller.lines}
          movements={controller.movements}
          isConfirmed={controller.doc.status === 'confirmed'}
        />
      </div>

      <div className="space-y-2">
        <Typography variant="h6" tone="white">
          Reviziya jarayonidagi harakatlar
        </Typography>
        <MovementsTable rows={controller.movements} />
      </div>
    </section>
  );
}

function ContinueIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8 6.5v11l9-5.5-9-5.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
