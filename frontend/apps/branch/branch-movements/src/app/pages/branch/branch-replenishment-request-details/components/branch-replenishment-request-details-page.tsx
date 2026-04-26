import { Typography } from '@frontend-nx2/ui';
import { useNavigate } from 'react-router-dom';
import { useBranchReplenishmentRequestDetails } from '../hooks';
import { RequestActions } from './request-actions';
import { RequestHeader } from './request-header';
import { RequestLinesSection } from './request-lines-section';
import { RequestSummaryCard } from './request-summary-card';

export function BranchReplenishmentRequestDetailsPage() {
  const navigate = useNavigate();
  const {
    activeTab,
    request,
    branchName,
    loading,
    submitting,
    error,
    requestedByLabel,
    lineRows,
    totalQuantity,
    totalAmount,
    onProcessRequest,
  } = useBranchReplenishmentRequestDetails();

  const panelStrongStyle = {
    borderColor: 'var(--color-slate-border)',
    backgroundColor: 'var(--color-panel-strong)',
    color: 'var(--color-title)',
  } as const;

  const goBack = () => {
    navigate(`/branch/requests?tab=${activeTab}`);
  };

  const onProcessAndGoBack = async (next: 'rejected' | 'fulfilled') => {
    const ok = await onProcessRequest(next);
    if (ok) {
      const targetTab = next === 'fulfilled' ? 'fulfilled' : 'cancelled';
      navigate(`/branch/requests?tab=${targetTab}`);
    }
    return ok;
  };

  return (
    <section className="space-y-4">
      <RequestHeader request={request} onBack={goBack} />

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
          <div className="flex justify-end pt-3">
            <RequestActions
              request={request}
              submitting={submitting}
              onProcessRequest={onProcessAndGoBack}
            />
          </div>

          <RequestSummaryCard
            request={request}
            branchName={branchName}
            requestedByLabel={requestedByLabel}
            panelStrongStyle={panelStrongStyle}
          />

          <RequestLinesSection
            lineRows={lineRows}
            totalQuantity={totalQuantity}
            totalAmount={totalAmount}
            notes={request.notes}
          />
        </>
      ) : null}
    </section>
  );
}
