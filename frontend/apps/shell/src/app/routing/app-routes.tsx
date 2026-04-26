import { Component, type ComponentType, type ReactNode } from 'react';
import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { GlobalLoadingState, Typography } from '@frontend-nx2/ui';
import { DashboardPage } from '../pages/dashboard';
import { BlankPage } from '../pages/blank-page';
import { ReportsCashFlowPage } from '../pages/reports-cash-flow';
import { ReportsCashFlowCreatePage } from '../pages/reports-cash-flow-create';
import { ReportsInventoryPage } from '../pages/reports-inventory';
import { ReportsSalesRegisterPage } from '../pages/reports-sales-register';
import { ReportsProductsListPage } from '../pages/reports-products-list';
import { ReportsSupplierProductTurnoverPage } from '../pages/reports-supplier-product-turnover';
import { BranchAktSverkaPage } from '../../../../warehouse/branches/src/app/pages/warehouse/branch-akt-sverka';
import { BranchAktSverkaDetailPage } from '../../../../warehouse/branches/src/app/pages/warehouse/branch-akt-sverka/details';
import { TransferProfitPage } from '../../../../warehouse/branches/src/app/pages/warehouse/transfer-profit';
import { NetProfitPage } from '../../../../warehouse/branches/src/app/pages/warehouse/net-profit';
import { WorkerAktSverkaPage } from '../../../../warehouse/branches/src/app/pages/warehouse/worker-akt-sverka';
import { WorkerAktSverkaDetailPage } from '../../../../warehouse/branches/src/app/pages/warehouse/worker-akt-sverka/details';
import { CashbookPage } from '../../../../warehouse/inspection/src/app/pages/cashbook';
type RemoteModule = { default: ComponentType<any> };

const PROD_REMOTE_PORT_BY_NAME: Record<string, number> = {
  'main-warehouse': 8001,
  clients: 8002,
  workers: 8003,
  pos: 8004,
  branches: 8005,
  'online-shop': 8006,
  inspection: 8007,
  suppliers: 8008,
  'branch-pos': 8009,
  'branch-movements': 8010,
  'branch-inventory': 8011,
  'core-settings': 8012,
  'branch-user': 8013,
  'branch-inspection': 8014,
};

const REMOTE_RETRYABLE_ERROR = [
  /Outdated Optimize Dep/i,
  /Failed to fetch dynamically imported module/i,
  /ERR_ABORTED/i,
  /Failed to fetch/i,
];
const REMOTE_HARD_RELOAD_ERROR = [
  /Outdated Optimize Dep/i,
  /Failed to fetch dynamically imported module/i,
  /ERR_ABORTED/i,
];

function getRemoteEntryUrl(remoteName: string): string | null {
  if (import.meta.env.DEV) {
    const devRemoteEntryByName: Record<string, string> = {
      'main-warehouse': 'http://localhost:4202/remoteEntry.js',
      clients: 'http://localhost:4203/remoteEntry.js',
      suppliers: 'http://localhost:4209/remoteEntry.js',
      workers: 'http://localhost:4204/remoteEntry.js',
      'core-settings': 'http://localhost:4214/remoteEntry.js',
      branches: 'http://localhost:4206/remoteEntry.js',
      pos: 'http://localhost:4205/remoteEntry.js',
      'branch-pos': 'http://localhost:4210/remoteEntry.js',
      'branch-movements': 'http://localhost:4212/remoteEntry.js',
      'branch-inventory': 'http://localhost:4213/remoteEntry.js',
      'branch-inspection': 'http://localhost:4215/remoteEntry.js',
      'online-shop': 'http://localhost:4207/remoteEntry.js',
      inspection: 'http://localhost:4208/remoteEntry.js',
      'branch-user': 'http://localhost:4211/remoteEntry.js',
    };
    return devRemoteEntryByName[remoteName] ?? null;
  }

  if (typeof window === 'undefined') return null;

  const port = PROD_REMOTE_PORT_BY_NAME[remoteName];
  if (!port) return null;

  return `${window.location.protocol}//${window.location.hostname}:${port}/remoteEntry.js`;
}

function isRetryableRemoteError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error ?? '');
  return REMOTE_RETRYABLE_ERROR.some((pattern) => pattern.test(message));
}

function isHardReloadRemoteError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error ?? '');
  return REMOTE_HARD_RELOAD_ERROR.some((pattern) => pattern.test(message));
}

function tryHardReloadRemote(remoteName: string, error: unknown): boolean {
  if (typeof window === 'undefined' || !isHardReloadRemoteError(error)) return false;

  const guardKey = `mf-hard-reload:${remoteName}`;
  const now = Date.now();
  const previous = Number(window.sessionStorage.getItem(guardKey) ?? 0);
  // Loop himoyasi: bir remote uchun 15s ichida faqat 1 marta reload.
  if (previous && now - previous < 15_000) return false;

  window.sessionStorage.setItem(guardKey, String(now));
  const nextUrl = new URL(window.location.href);
  nextUrl.searchParams.set('__mf_reload', String(now));
  window.location.replace(nextUrl.toString());
  return true;
}

function extractErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;
  if (typeof error === 'object' && error && 'reason' in error) {
    return extractErrorMessage((error as { reason?: unknown }).reason);
  }
  return String(error ?? '');
}

function tryHardReloadOnGlobalRemoteError(error: unknown): boolean {
  const message = extractErrorMessage(error);
  if (!isHardReloadRemoteError(message)) return false;
  return tryHardReloadRemote('global', message);
}

async function prewarmRemoteEntry(remoteName: string): Promise<void> {
  const entryUrl = getRemoteEntryUrl(remoteName);
  if (!entryUrl) return;
  const separator = entryUrl.includes('?') ? '&' : '?';
  await fetch(`${entryUrl}${separator}t=${Date.now()}`, {
    cache: 'no-store',
    credentials: 'omit',
  }).catch(() => null);
}

async function importRemoteWithRetry(
  importer: () => Promise<RemoteModule>,
  remoteName: string,
  retries = 4,
  baseDelayMs = 350,
): Promise<RemoteModule> {
  let lastError: unknown = null;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    await prewarmRemoteEntry(remoteName);
    try {
      const result = await importer();
      if (typeof window !== 'undefined') {
        window.sessionStorage.removeItem(`mf-hard-reload:${remoteName}`);
      }
      return result;
    } catch (error) {
      lastError = error;
      const canRetry = attempt < retries && isRetryableRemoteError(error);
      if (!canRetry) break;
      const waitMs = baseDelayMs * (attempt + 1);
      await new Promise((resolve) => {
        window.setTimeout(resolve, waitMs);
      });
    }
  }

  if (import.meta.env.DEV && tryHardReloadRemote(remoteName, lastError)) {
    // Page reload bo'lishini kutamiz; bu qator amalda bajarilmasligi kerak.
    await new Promise(() => undefined);
  }

  throw (
    lastError ??
    new Error(`${remoteName} remote import failed`)
  );
}

const MainWarehouseRemote = lazy(() =>
  importRemoteWithRetry(() => import('main-warehouse/RemoteApp'), 'main-warehouse'),
);
const ClientsRemote = lazy(() =>
  importRemoteWithRetry(() => import('clients/RemoteApp'), 'clients'),
);
const SuppliersRemote = lazy(() =>
  importRemoteWithRetry(() => import('suppliers/RemoteApp'), 'suppliers'),
);
const WorkersRemote = lazy(() =>
  importRemoteWithRetry(() => import('workers/RemoteApp'), 'workers'),
);
const CoreSettingsRemote = lazy(() =>
  importRemoteWithRetry(() => import('core-settings/RemoteApp'), 'core-settings'),
);
const CoreSettingsLocalFallback = lazy(() =>
  import('../../../../core-settings/src/app/remote-entry'),
);
const BranchesRemote = lazy(() =>
  importRemoteWithRetry(() => import('branches/RemoteApp'), 'branches'),
);
const PosRemote = lazy(() =>
  importRemoteWithRetry(() => import('pos/RemoteApp'), 'pos'),
);
const BranchPosRemote = lazy(() =>
  importRemoteWithRetry(() => import('branch-pos/RemoteApp'), 'branch-pos'),
);
const BranchMovementsRemote = lazy(() =>
  importRemoteWithRetry(() => import('branch-movements/RemoteApp'), 'branch-movements'),
);
const BranchInventoryRemote = lazy(() =>
  importRemoteWithRetry(() => import('branch-inventory/RemoteApp'), 'branch-inventory'),
);
const BranchInspectionRemote = lazy(() =>
  importRemoteWithRetry(
    () => import('branch-inspection/RemoteApp'),
    'branch-inspection',
  ),
);
const OnlineShopRemote = lazy(() =>
  importRemoteWithRetry(() => import('online-shop/RemoteApp'), 'online-shop'),
);
const InspectionRemote = lazy(() =>
  importRemoteWithRetry(() => import('inspection/RemoteApp'), 'inspection'),
);

function CoreSettingsRemoteSlot({
  loadingFallback,
}: {
  loadingFallback: ReactNode;
}) {
  const [mode, setMode] = useState<'loading' | 'remote' | 'local' | 'error'>(
    'loading',
  );
  const [errorMessage, setErrorMessage] = useState('');

  const tryActivateRemote = useCallback(async (silent = false) => {
    try {
      await importRemoteWithRetry(
        () => import('core-settings/RemoteApp'),
        'core-settings',
        2,
        300,
      );
      setMode('remote');
      setErrorMessage('');
      return true;
    } catch (error) {
      if (!silent) {
        // Dev start paytida remote hali ko'tarilmagan bo'lishi mumkin.
        // Bu holatni console warning bilan shovqin qilmaymiz.
      }
      return false;
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const bootstrap = async () => {
      const remoteReady = await tryActivateRemote(true);
      if (cancelled) return;

      if (remoteReady) return;

      if (import.meta.env.DEV) {
        try {
          await import('../../../../core-settings/src/app/remote-entry');
          if (cancelled) return;
          setMode('local');
          return;
        } catch (error) {
          console.warn(
            '[mf] core-settings local fallback ham yuklanmadi:',
            error,
          );
        }
      }

      if (!cancelled) {
        setMode('error');
        setErrorMessage(
          "Core settings microservice yuklanmadi. `4214` portda ishga tushganini tekshiring.",
        );
      }
    };

    void bootstrap();
    return () => {
      cancelled = true;
    };
  }, [tryActivateRemote]);

  useEffect(() => {
    if (mode !== 'local') return;

    const intervalId = window.setInterval(() => {
      void tryActivateRemote(true);
    }, 10_000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [mode, tryActivateRemote]);

  if (mode === 'error') {
    return (
      <div className="rounded-2xl border p-6" style={{ borderColor: 'var(--color-orange)' }}>
        <Typography variant="p" tone="warning">
          {errorMessage}
        </Typography>
      </div>
    );
  }

  if (mode === 'loading') {
    return <>{loadingFallback}</>;
  }

  return (
    <Suspense fallback={loadingFallback}>
      {mode === 'remote' ? <CoreSettingsRemote /> : <CoreSettingsLocalFallback />}
    </Suspense>
  );
}

type RemoteErrorBoundaryProps = { children: ReactNode; message: string };
type RemoteErrorBoundaryState = { hasError: boolean };
class RemoteErrorBoundary extends Component<
  RemoteErrorBoundaryProps,
  RemoteErrorBoundaryState
> {
  override state: RemoteErrorBoundaryState = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  override render() {
    if (this.state.hasError) {
      return (
        <div
          className="rounded-2xl border p-6"
          style={{ borderColor: 'var(--color-orange)' }}
        >
          {' '}
          <Typography variant="p" tone="warning">
            {' '}
            {this.props.message}{' '}
          </Typography>{' '}
        </div>
      );
    }
    return this.props.children;
  }
}

function IncomingDetailRedirect() {
  const { id } = useParams<{ id: string }>();
  return <Navigate to={`/suppliers/incoming/${id ?? ''}`} replace />;
}

function OnlineAktSverkaReportRedirect() {
  const { clientId } = useParams<{ clientId?: string }>();
  if (clientId) {
    return (
      <Navigate
        to={`/main-warehouse/online-shop/akt-sverka/${clientId}`}
        replace
      />
    );
  }
  return <Navigate to="/main-warehouse/online-shop/akt-sverka" replace />;
}

function CashFlowEditRedirect() {
  const { id } = useParams<{ id?: string }>();
  return (
    <Navigate
      to={`/main-warehouse/inspection/payments/cash-flow/${id ?? ''}/edit`}
      replace
    />
  );
}

function ProtectedBuildingRoute({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function AppRoutes({
  useBranchPos = false,
}: {
  useBranchPos?: boolean;
}) {
  useEffect(() => {
    if (!import.meta.env.DEV || typeof window === 'undefined') return;

    const onUnhandledRejection = (event: PromiseRejectionEvent) => {
      if (tryHardReloadOnGlobalRemoteError(event.reason)) {
        event.preventDefault();
      }
    };

    const onWindowError = (event: ErrorEvent) => {
      if (tryHardReloadOnGlobalRemoteError(event.error ?? event.message)) {
        event.preventDefault();
      }
    };

    window.addEventListener('unhandledrejection', onUnhandledRejection);
    window.addEventListener('error', onWindowError);

    return () => {
      window.removeEventListener('unhandledrejection', onUnhandledRejection);
      window.removeEventListener('error', onWindowError);
    };
  }, []);

  const remoteLoadingFallback = (
    <GlobalLoadingState
      title=""
      description=""
      rows={2}
    />
  );
  const mainWarehouseElement = (
    <RemoteErrorBoundary message="Main warehouse microservice yuklanmadi. `4202` portda ishga tushganini tekshiring.">
      {' '}
      <Suspense fallback={remoteLoadingFallback}>
        {' '}
        <MainWarehouseRemote />{' '}
      </Suspense>{' '}
    </RemoteErrorBoundary>
  );
  const clientsRemoteElement = (
    <RemoteErrorBoundary message="Clients microservice yuklanmadi. `4203` portda ishga tushganini tekshiring.">
      {' '}
      <Suspense fallback={remoteLoadingFallback}>
        {' '}
        <ClientsRemote />{' '}
      </Suspense>{' '}
    </RemoteErrorBoundary>
  );
  const workersRemoteElement = (
    <RemoteErrorBoundary message="Workers microservice yuklanmadi. `4204` portda ishga tushganini tekshiring.">
      {' '}
      <Suspense fallback={remoteLoadingFallback}>
        {' '}
        <WorkersRemote />{' '}
      </Suspense>{' '}
    </RemoteErrorBoundary>
  );
  const suppliersRemoteElement = (
    <RemoteErrorBoundary message="Suppliers microservice yuklanmadi. `4209` portda ishga tushganini tekshiring.">
      {' '}
      <Suspense fallback={remoteLoadingFallback}>
        {' '}
        <SuppliersRemote />{' '}
      </Suspense>{' '}
    </RemoteErrorBoundary>
  );
  const branchesRemoteElement = (
    <RemoteErrorBoundary message="Branches microservice yuklanmadi. `4206` portda ishga tushganini tekshiring.">
      {' '}
      <Suspense fallback={remoteLoadingFallback}>
        {' '}
        <BranchesRemote />{' '}
      </Suspense>{' '}
    </RemoteErrorBoundary>
  );
  const coreSettingsRemoteElement = (
    <RemoteErrorBoundary message="Core settings microservice yuklanmadi. `4214` portda ishga tushganini tekshiring.">
      <CoreSettingsRemoteSlot loadingFallback={remoteLoadingFallback} />
    </RemoteErrorBoundary>
  );
  const branchMovementsRemoteElement = (
    <RemoteErrorBoundary message="Branch movements microservice yuklanmadi. `4212` portda ishga tushganini tekshiring.">
      {' '}
      <Suspense fallback={remoteLoadingFallback}>
        {' '}
        <BranchMovementsRemote />{' '}
      </Suspense>{' '}
    </RemoteErrorBoundary>
  );
  const branchInventoryRemoteElement = (
    <RemoteErrorBoundary message="Branch inventory microservice yuklanmadi. `4213` portda ishga tushganini tekshiring.">
      {' '}
      <Suspense fallback={remoteLoadingFallback}>
        {' '}
        <BranchInventoryRemote />{' '}
      </Suspense>{' '}
    </RemoteErrorBoundary>
  );
  const branchInspectionRemoteElement = (
    <RemoteErrorBoundary message="Branch inspection microservice yuklanmadi. `4215` portda ishga tushganini tekshiring.">
      {' '}
      <Suspense fallback={remoteLoadingFallback}>
        {' '}
        <BranchInspectionRemote />{' '}
      </Suspense>{' '}
    </RemoteErrorBoundary>
  );
  const posRemoteElement = (
    <RemoteErrorBoundary message="POS microservice yuklanmadi. `4205` portda ishga tushganini tekshiring.">
      {' '}
      <Suspense fallback={remoteLoadingFallback}>
        {' '}
        <PosRemote />{' '}
      </Suspense>{' '}
    </RemoteErrorBoundary>
  );
  const branchPosRemoteElement = (
    <RemoteErrorBoundary message="Branch POS microservice yuklanmadi. `4210` portda ishga tushganini tekshiring.">
      {' '}
      <Suspense fallback={remoteLoadingFallback}>
        {' '}
        <BranchPosRemote />{' '}
      </Suspense>{' '}
    </RemoteErrorBoundary>
  );
  const activePosRemoteElement = useBranchPos
    ? branchPosRemoteElement
    : posRemoteElement;
  const onlineShopRemoteElement = (
    <RemoteErrorBoundary message="Online-shop microservice yuklanmadi. `4207` portda ishga tushganini tekshiring.">
      {' '}
      <Suspense fallback={remoteLoadingFallback}>
        {' '}
        <OnlineShopRemote />{' '}
      </Suspense>{' '}
    </RemoteErrorBoundary>
  );
  const inspectionRemoteElement = (
    <RemoteErrorBoundary message="Inspection microservice yuklanmadi. `4208` portda ishga tushganini tekshiring.">
      {' '}
      <Suspense fallback={remoteLoadingFallback}>
        {' '}
        <InspectionRemote />{' '}
      </Suspense>{' '}
    </RemoteErrorBoundary>
  );
  return (
    <Routes>
      {' '}
      <Route
        path="/"
        element={
          <ProtectedBuildingRoute>
            <Navigate to="/dashboard" replace />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse"
        element={<Navigate to="/main-warehouse/inventory" replace />}
      />{' '}
      <Route
        path="/branch/requests/*"
        element={
          <ProtectedBuildingRoute>
            {branchMovementsRemoteElement}
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/branch"
        element={<Navigate to="/branch/inventory" replace />}
      />{' '}
      <Route
        path="/branch/inventory/*"
        element={
          <ProtectedBuildingRoute>
            {branchInventoryRemoteElement}
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/branch/inspection/*"
        element={
          <ProtectedBuildingRoute>
            {branchInspectionRemoteElement}
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/branch/*"
        element={<Navigate to="/branch/inventory" replace />}
      />{' '}
      <Route
        path="/main-warehouse/requests/mobile-requests"
        element={
          <ProtectedBuildingRoute>
            <BlankPage
              title="Mobil ilova so'rovlari"
              path="/main-warehouse/requests/mobile-requests"
            />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/branches/*"
        element={
          <ProtectedBuildingRoute>
            {branchesRemoteElement}
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/requests/branch-requests"
        element={<Navigate to="/main-warehouse/inventory" replace />}
      />{' '}
      <Route
        path="/main-warehouse/requests/branch-requests/:requestId"
        element={<Navigate to="/main-warehouse/inventory" replace />}
      />{' '}
      <Route
        path="/main-warehouse/branch-inventory"
        element={<Navigate to="/main-warehouse/branches/info" replace />}
      />{' '}
      <Route
        path="/main-warehouse/inventar/kirimlar"
        element={<Navigate to="/suppliers/incoming" replace />}
      />{' '}
      <Route
        path="/main-warehouse/inventar/kirimlar/yangi"
        element={<Navigate to="/suppliers/incoming/yangi" replace />}
      />{' '}
      <Route
        path="/main-warehouse/inventar/kirimlar/:id"
        element={<IncomingDetailRedirect />}
      />{' '}
      <Route
        path="/main-warehouse/*"
        element={
          <ProtectedBuildingRoute>
            {mainWarehouseElement}
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/sotuvlar"
        element={
          <ProtectedBuildingRoute>
            <BlankPage
              title="Savdo monitoringi"
              path="/main-warehouse/sotuvlar"
            />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/online-shop/*"
        element={
          <ProtectedBuildingRoute>
            {onlineShopRemoteElement}
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/buyurtmalar/*"
        element={
          <ProtectedBuildingRoute>
            {onlineShopRemoteElement}
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/online-shop/*"
        element={
          <ProtectedBuildingRoute>
            {onlineShopRemoteElement}
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/branch/pos/*"
        element={
          <ProtectedBuildingRoute>
            {useBranchPos ? (
              activePosRemoteElement
            ) : (
              <Navigate to="/pos/sales-window" replace />
            )}
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/pos/check-template"
        element={<Navigate to="/core-settings/check-template" replace />}
      />{' '}
      <Route
        path="/branch/pos/check-template"
        element={<Navigate to="/core-settings/check-template" replace />}
      />{' '}
      <Route
        path="/pos/*"
        element={
          <ProtectedBuildingRoute>
            {useBranchPos ? (
              <Navigate to="/branch/pos/sales-window" replace />
            ) : (
              activePosRemoteElement
            )}
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/clients/*"
        element={
          <ProtectedBuildingRoute>
            {clientsRemoteElement}
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/suppliers/*"
        element={
          <ProtectedBuildingRoute>
            {suppliersRemoteElement}
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/reports/sales"
        element={
          <ProtectedBuildingRoute>
            <ReportsSalesRegisterPage />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/reports/sales-register"
        element={
          <ProtectedBuildingRoute>
            <ReportsSalesRegisterPage />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/reports/cashbook"
        element={
          <ProtectedBuildingRoute>
            <CashbookPage />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/reports/cash-flow"
        element={
          <ProtectedBuildingRoute>
            <ReportsCashFlowPage />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/reports/cash-flow/new"
        element={
          <ProtectedBuildingRoute>
            <ReportsCashFlowCreatePage />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/reports/cash-flow/:id/edit"
        element={
          <ProtectedBuildingRoute>
            <ReportsCashFlowCreatePage />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/reports/online-akt-sverka"
        element={
          <ProtectedBuildingRoute>
            <OnlineAktSverkaReportRedirect />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/reports/online-akt-sverka/:clientId"
        element={
          <ProtectedBuildingRoute>
            <OnlineAktSverkaReportRedirect />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/reports/supplier-product-turnover"
        element={
          <ProtectedBuildingRoute>
            <ReportsSupplierProductTurnoverPage />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/reports/*"
        element={
          <ProtectedBuildingRoute>
            <CashbookPage />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/reports/inventory"
        element={
          <ProtectedBuildingRoute>
            <ReportsInventoryPage />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/reports/products-list"
        element={
          <ProtectedBuildingRoute>
            <ReportsProductsListPage />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/reports/worker-akt-sverka"
        element={
          <ProtectedBuildingRoute>
            <WorkerAktSverkaPage />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/reports/worker-akt-sverka/:id"
        element={
          <ProtectedBuildingRoute>
            <WorkerAktSverkaDetailPage />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/reports/branch-akt-sverka"
        element={
          <ProtectedBuildingRoute>
            <BranchAktSverkaPage />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/reports/branch-akt-sverka/:id"
        element={
          <ProtectedBuildingRoute>
            <BranchAktSverkaDetailPage />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/reports/transfer-profit"
        element={
          <ProtectedBuildingRoute>
            <TransferProfitPage />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/reports/net-profit"
        element={
          <ProtectedBuildingRoute>
            <NetProfitPage />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/inspection/inventory-audit"
        element={
          <ProtectedBuildingRoute>
            <Navigate to="/main-warehouse/inspection/inventory" replace />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/inspection/supplier-discounts"
        element={
          <ProtectedBuildingRoute>
            <Navigate to="/suppliers/discounts" replace />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/inspection/supplier-returns"
        element={
          <ProtectedBuildingRoute>
            <Navigate to="/suppliers/returns" replace />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/inspection/customer-refunds"
        element={
          <ProtectedBuildingRoute>
            <Navigate to="/clients/customer-refunds" replace />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/inspection/incoming"
        element={
          <ProtectedBuildingRoute>
            <Navigate to="/suppliers/incoming" replace />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/inspection/incoming/yangi"
        element={
          <ProtectedBuildingRoute>
            <Navigate to="/suppliers/incoming/yangi" replace />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/inspection/incoming/:id"
        element={
          <ProtectedBuildingRoute>
            <IncomingDetailRedirect />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/inspection/*"
        element={
          <ProtectedBuildingRoute>
            {inspectionRemoteElement}
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/payments/cash-flow"
        element={
          <ProtectedBuildingRoute>
            <Navigate to="/main-warehouse/inspection/payments/cash-flow" replace />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/payments/cash-flow/new"
        element={
          <ProtectedBuildingRoute>
            <Navigate
              to="/main-warehouse/inspection/payments/cash-flow/new"
              replace
            />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/payments/cash-flow/:id/edit"
        element={
          <ProtectedBuildingRoute>
            <CashFlowEditRedirect />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/payments/*"
        element={
          <ProtectedBuildingRoute>
            <Navigate to="/main-warehouse/inspection/payments/cash-flow" replace />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/core-settings/*"
        element={
          <ProtectedBuildingRoute>
            {coreSettingsRemoteElement}
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/workers/exchange-rates/*"
        element={<Navigate to="/core-settings/exchange-rates" replace />}
      />{' '}
      <Route
        path="/workers/*"
        element={
          <ProtectedBuildingRoute>
            {workersRemoteElement}
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/main-warehouse/sozlamalar"
        element={
          <ProtectedBuildingRoute>
            <BlankPage title="Sozlamalar" path="/main-warehouse/sozlamalar" />
          </ProtectedBuildingRoute>
        }
      />{' '}
      <Route
        path="/dashboard/*"
        element={
          <ProtectedBuildingRoute>
            <DashboardPage />
          </ProtectedBuildingRoute>
        }
      />{' '}
    </Routes>
  );
}
