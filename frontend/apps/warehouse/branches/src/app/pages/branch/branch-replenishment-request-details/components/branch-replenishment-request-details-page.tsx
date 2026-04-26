import { Typography } from '@frontend-nx2/ui';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useBranchReplenishmentRequestDetailsPage } from '../hooks/use-branch-replenishment-request-details-page';
import { BranchReplenishmentRequestDetailsActions } from './request-details-actions';
import { BranchReplenishmentRequestDetailsHeader } from './request-details-header';
import { BranchReplenishmentRequestDetailsLinesTable } from './request-details-lines-table';
import { BranchReplenishmentRequestDetailsSummary } from './request-details-summary';

export function BranchReplenishmentRequestDetailsPage() {
  const navigate = useNavigate();
  const { requestId } = useParams<{ requestId: string }>();
  const [searchParams] = useSearchParams();

  const activeTab = searchParams.get('tab') || 'submitted';
  const numericRequestId = Number(requestId);
  const goBack = () => navigate(`/branch/requests?tab=${activeTab}`);

  const {
    branchName,
    error,
    loading,
    request,
    submitting,
    totalAmount,
    totalQuantity,
    variantSnapshotById,
    processRequest,
  } = useBranchReplenishmentRequestDetailsPage({
    numericRequestId,
    onProcessed: goBack,
  });

  return (
    <section className="space-y-4">
      <BranchReplenishmentRequestDetailsHeader
        requestNumber={request?.requestNumber}
        status={request?.status}
        onBack={goBack}
      />

      {loading ? (
        <Typography variant="caption" tone="muted">
          Yuklanmoqda...
        </Typography>
      ) : null}

      {error ? (
        <Typography variant="caption" tone="warning">
          {error}
        </Typography>
      ) : null}

      {request ? (
        <>
          <BranchReplenishmentRequestDetailsSummary
            request={request}
            branchName={branchName}
            totalQuantity={totalQuantity}
            totalAmount={totalAmount}
          />

          <BranchReplenishmentRequestDetailsLinesTable
            lines={request.lines ?? []}
            variantSnapshotById={variantSnapshotById}
          />

          <BranchReplenishmentRequestDetailsActions
            status={request.status}
            submitting={submitting}
            onProcess={processRequest}
          />
        </>
      ) : null}
    </section>
  );
}
