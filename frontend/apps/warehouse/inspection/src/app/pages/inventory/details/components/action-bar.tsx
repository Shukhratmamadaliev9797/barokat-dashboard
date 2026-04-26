import { BackButton, PageHeader } from '@frontend-nx2/ui';
import { useNavigate } from 'react-router-dom';
import type { InventoryDocument } from '../../types/inventory.types';
import { statusLabel } from '../styles/inventory-details.styles';

type ActionBarProps = {
  document: InventoryDocument;
  onBack: () => void;
};

export function ActionBar({ document, onBack }: ActionBarProps) {
  const navigate = useNavigate();

  return (
    <PageHeader
      title="Inventarizatsiya tafsiloti"
      description={`${document.documentNumber} • ${statusLabel(document.status)}`}
      icon={
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path
            d="M4 5h16M4 12h16M4 19h10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      }
      breadcrumbItems={[
        {
          label: 'Inspeksiya',
          onClick: () => navigate('/main-warehouse/inspection'),
        },
        {
          label: 'Inventarizatsiya',
          onClick: () => navigate('/main-warehouse/inspection/inventory'),
        },
        {
          label: document.documentNumber,
          onClick: () => navigate(`/main-warehouse/inspection/inventory/${document.id}`),
        },
      ]}
      action={<BackButton onClick={onBack} />}
    />
  );
}
