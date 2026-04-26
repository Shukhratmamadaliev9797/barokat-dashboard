import { useParams } from 'react-router-dom';
import { BranchesOrderCreatePage } from '../branches-order-create';
import { BranchesOrderRequestDetailsView } from './components';

export function BranchesOrderDetailsPage() {
  const { orderId } = useParams<{ orderId: string }>();

  if (orderId === 'yangi') {
    return <BranchesOrderCreatePage />;
  }

  return <BranchesOrderRequestDetailsView orderId={orderId} />;
}
