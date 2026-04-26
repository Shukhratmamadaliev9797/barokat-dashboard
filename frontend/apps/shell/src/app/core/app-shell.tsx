import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useEffect, lazy, Suspense, useState, type ReactNode } from 'react';
import {
  DashboardLayout,
  type MenuGroup,
  AuthGuard,
  PublicOnlyGuard,
  GlobalLoadingState,
  ToastContainer,
  useToast,
} from '@frontend-nx2/ui';
import {
  usePermissionChecker,
  useRestoreAuth,
  useLogout,
} from '@frontend-nx2/store';
import { useTranslation } from '@frontend-nx2/i18n';
import {
  warehouseMenuGroupConfig,
  branchMenuGroupConfig,
  pagePermissions,
  LogoIcon,
} from '../config/app-config';
import { AppRoutes } from '../routing/app-routes';
import { LoginPage } from '../pages/login';
import { useAppSelector } from '../../store';
const PosRemote = lazy(() => import('pos/RemoteApp'));
const BranchPosRemote = lazy(() => import('branch-pos/RemoteApp'));
type UserBranchAssignment = { branchId: number };
type RevisionPollingToggleDetail = { enabled?: boolean };

const BRANCH_ONLY_PREFIXES = ['/branch'] as const;
const REVISION_POLLING_STORAGE_KEY = 'barakot-revision-polling-enabled';
const REVISION_POLLING_TOGGLE_EVENT = 'barakot:revision-polling-toggle';

const BRANCH_ALLOWED_PREFIXES = [
  '/branch/inventory',
  '/branch/requests',
  '/branch/pos',
  '/branch/inspection',
] as const;

const BRANCH_ALLOWED_EXACT = ['/branch'] as const;

function startsWithPrefix(pathname: string, prefix: string) {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

function resolveAreaRedirect(pathname: string, isBranchUser: boolean) {
  if (pathname === '/login') return null;

  if (isBranchUser) {
    const allowed =
      BRANCH_ALLOWED_EXACT.includes(pathname as (typeof BRANCH_ALLOWED_EXACT)[number]) ||
      BRANCH_ALLOWED_PREFIXES.some((prefix) =>
        startsWithPrefix(pathname, prefix),
      );
    return allowed ? null : '/branch/inventory';
  }

  const pointsToBranchOnly = BRANCH_ONLY_PREFIXES.some((prefix) =>
    startsWithPrefix(pathname, prefix),
  );
  return pointsToBranchOnly ? '/main-warehouse/inventory' : null;
}
function toArray<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === 'object') {
    const data = (payload as { data?: unknown }).data;
    if (Array.isArray(data)) return data as T[];
    const results = (payload as { results?: unknown }).results;
    if (Array.isArray(results)) return results as T[];
  }
  return [];
}

function readRevisionPollingEnabled() {
  try {
    return window.localStorage.getItem(REVISION_POLLING_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function writeRevisionPollingEnabled(enabled: boolean) {
  try {
    if (enabled) {
      window.localStorage.setItem(REVISION_POLLING_STORAGE_KEY, '1');
      return;
    }
    window.localStorage.removeItem(REVISION_POLLING_STORAGE_KEY);
  } catch {
    // no-op
  }
}

export default function App() {
  const location = useLocation();
  const toast = useToast();
  const { isLoading } = useRestoreAuth((message) => toast.error(message), {
    suppressErrors: location.pathname.startsWith('/login'),
  });
  const canAccess = usePermissionChecker();
  const { t } = useTranslation();
  const logout = useLogout();
  const authUser = useAppSelector((state) => state.auth.user);
  const permissionKeys = useAppSelector((state) => state.auth.permissionKeys);
  const roleName = authUser?.role?.name?.toLowerCase() ?? '';
  const roleImpliesBranch =
    roleName.includes('branch') || roleName.includes('filial');
  const canReadUserBranchesFromKeys = permissionKeys.some((key: string) => {
    const separator = key.indexOf(':');
    const path = separator >= 0 ? key.slice(separator + 1) : key;
    return path === '/users/:id/branches';
  });
  const [isBranchEmployee, setIsBranchEmployee] = useState(false);
  const [isBranchModeResolved, setIsBranchModeResolved] = useState(false);
  const [isRevisionInProgress, setIsRevisionInProgress] = useState(false);
  const [isRevisionPollingEnabled, setIsRevisionPollingEnabled] = useState(() =>
    readRevisionPollingEnabled(),
  );
  useEffect(() => {
    const savedTheme = window.localStorage.getItem('tabarok-theme');
    const theme = savedTheme === 'light' ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, []);
  useEffect(() => {
    let isCancelled = false;
    const userId = Number(authUser?.id);
    if (!Number.isInteger(userId) || userId <= 0) {
      setIsBranchEmployee(false);
      setIsBranchModeResolved(true);
      return;
    }
    if (roleImpliesBranch) {
      setIsBranchEmployee(true);
      setIsBranchModeResolved(true);
      return;
    }
    if (!canReadUserBranchesFromKeys) {
      setIsBranchEmployee(false);
      setIsBranchModeResolved(true);
      return;
    }
    setIsBranchModeResolved(false);
    const gatewayBase = (
      import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api'
    ).replace(/\/$/, '');
    const resolveBranchMode = async () => {
      try {
        const response = await fetch(
          `${gatewayBase}/users/${userId}/branches`,
          { credentials: 'include' },
        );
        if (!response.ok) {
          if (!isCancelled) {
            setIsBranchEmployee(false);
            setIsBranchModeResolved(true);
          }
          return;
        }
        const payload = await response.json().catch(() => null);
        const rows = toArray<UserBranchAssignment>(payload);
        const linked = rows.some(
          (row) =>
            Number.isInteger(Number(row?.branchId)) && Number(row.branchId) > 0,
        );
        if (!isCancelled) {
          setIsBranchEmployee(linked);
          setIsBranchModeResolved(true);
        }
      } catch {
        if (!isCancelled) {
          setIsBranchEmployee(false);
          setIsBranchModeResolved(true);
        }
      }
    };
    void resolveBranchMode();
    return () => {
      isCancelled = true;
    };
  }, [authUser?.id, canReadUserBranchesFromKeys, roleImpliesBranch]);
  useEffect(() => {
    let isCancelled = false;
    const isBranchArea = startsWithPrefix(location.pathname, '/branch');
    const shouldUseBranchRevisionApi = isBranchArea || roleImpliesBranch;
    const gatewayBase = (
      import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api'
    ).replace(/\/$/, '');

    const hasActiveRevisionFromPayload = (
      payload:
        | {
            total?: unknown;
            data?: unknown[];
            items?: unknown[];
            results?: unknown[];
          }
        | null,
    ) => {
      const total = Number(payload?.total ?? 0);
      if (Number.isFinite(total) && total > 0) return true;
      return (
        (Array.isArray(payload?.data) && payload.data.length > 0) ||
        (Array.isArray(payload?.items) && payload.items.length > 0) ||
        (Array.isArray(payload?.results) && payload.results.length > 0)
      );
    };

    const checkRevisionState = async () => {
      const revisionEndpoint = shouldUseBranchRevisionApi
        ? `${gatewayBase}/branch/inventory-documents?page=1&limit=1&status=in_progress`
        : `${gatewayBase}/inventory-documents?page=1&limit=1&status=in_progress`;
      try {
        const response = await fetch(revisionEndpoint, { credentials: 'include' });
        if (!response.ok) {
          if (!isCancelled) setIsRevisionInProgress(false);
          return;
        }
        const payload = (await response.json().catch(() => null)) as
          | {
              total?: unknown;
              data?: unknown[];
              items?: unknown[];
              results?: unknown[];
            }
          | null;
        const hasActiveRevision = hasActiveRevisionFromPayload(payload);
        if (isCancelled) return;
        setIsRevisionInProgress(hasActiveRevision);
        if (hasActiveRevision && !isRevisionPollingEnabled) {
          setIsRevisionPollingEnabled(true);
          writeRevisionPollingEnabled(true);
        } else if (!hasActiveRevision && isRevisionPollingEnabled) {
          setIsRevisionPollingEnabled(false);
          writeRevisionPollingEnabled(false);
        }
      } catch {
        if (isCancelled) return;
        setIsRevisionInProgress(false);
      }
    };

    if (!isRevisionPollingEnabled) {
      setIsRevisionInProgress(false);
      return () => {
        isCancelled = true;
      };
    }

    void checkRevisionState();
    const intervalId = window.setInterval(() => {
      void checkRevisionState();
    }, 3000);

    return () => {
      isCancelled = true;
      window.clearInterval(intervalId);
    };
  }, [location.pathname, roleImpliesBranch, isRevisionPollingEnabled]);

  useEffect(() => {
    const handleToggle = (event: Event) => {
      const detail = (event as CustomEvent<RevisionPollingToggleDetail>).detail;
      const enabled = Boolean(detail?.enabled);
      setIsRevisionPollingEnabled(enabled);
      writeRevisionPollingEnabled(enabled);
      if (!enabled) {
        setIsRevisionInProgress(false);
      }
    };
    window.addEventListener(
      REVISION_POLLING_TOGGLE_EVENT,
      handleToggle as EventListener,
    );
    return () => {
      window.removeEventListener(
        REVISION_POLLING_TOGGLE_EVENT,
        handleToggle as EventListener,
      );
    };
  }, []);

  if (isLoading) {
    return (
      <GlobalLoadingState
        title="Sessiya tiklanmoqda"
        description="Foydalanuvchi ma'lumotlari tekshirilmoqda..."
        rows={3}
        className="p-4"
      />
    );
  }
  type ConfigMenuItem = {
    titleKey: string;
    url: string;
    icon?: ReactNode;
    rightSlot?: ReactNode;
    items?: ConfigMenuItem[];
    isSection?: boolean;
    newTab?: boolean;
    activeMatch?: 'segment' | 'exact';
    activeExcludePrefixes?: string[];
  };
  const mapMenuItem = (
    item: ConfigMenuItem,
  ): MenuGroup['items'][number] | null => {
    const permission = pagePermissions[item.url];
    const allowed =
      permission === undefined
        ? true
        : permission === null
          ? true
          : canAccess(permission.method, permission.path);
    if (!allowed) return null;
    const mappedChildren = item.items
      ?.map((child) => mapMenuItem(child))
      .filter((child): child is MenuGroup['items'][number] => child !== null);
    if (item.items && (!mappedChildren || mappedChildren.length === 0)) {
      return null;
    }
    return {
      title: t(item.titleKey),
      url: item.url,
      ...(item.isSection ? { isSection: true } : {}),
      ...(item.newTab ? { newTab: true } : {}),
      ...(item.activeMatch ? { activeMatch: item.activeMatch } : {}),
      ...(item.activeExcludePrefixes
        ? { activeExcludePrefixes: item.activeExcludePrefixes }
        : {}),
      ...(item.icon ? { icon: item.icon } : {}),
      ...(item.rightSlot ? { rightSlot: item.rightSlot } : {}),
      ...(mappedChildren && mappedChildren.length > 0
        ? { items: mappedChildren }
        : {}),
    };
  };
  const hasUsersReadPermission = canAccess('GET', '/users');
  const hasBranchesReadPermission = canAccess('GET', '/branches');
  const branchPermissionFromKeys = permissionKeys.some((key: string) => {
    const separator = key.indexOf(':');
    const path = separator >= 0 ? key.slice(separator + 1) : key;
    return (
      path.startsWith('/branches') || path.startsWith('/replenishment-requests')
    );
  });
  const roleImpliesAdminOrWarehouse =
    roleName.includes('admin') ||
    roleName.includes('administrator') ||
    roleName.includes('ombor') ||
    roleName.includes('warehouse');
  const inferredBranchEmployee =
    !roleImpliesAdminOrWarehouse &&
    ((!hasUsersReadPermission &&
      (hasBranchesReadPermission || branchPermissionFromKeys)) ||
      roleImpliesBranch);
  const isBranchUser = isBranchEmployee || inferredBranchEmployee;
  const activeMenuGroupConfig = isBranchUser
    ? branchMenuGroupConfig
    : warehouseMenuGroupConfig;
  const areaRedirectPath =
    isBranchModeResolved || inferredBranchEmployee
      ? resolveAreaRedirect(location.pathname, isBranchUser)
      : null;
  const filteredMenuGroups = activeMenuGroupConfig
    .map((group) => {
      const items = group.items
        .map((item) => mapMenuItem(item as ConfigMenuItem))
        .filter((item): item is MenuGroup['items'][number] => item !== null);
      if (items.length === 0) return null;
      return { label: t(group.labelKey), items };
    })
    .filter((group): group is MenuGroup => group !== null);
  const headerMenuActions = (
    <>
      <button
        type="button"
        className="inline-flex h-8 items-center gap-2 rounded-md px-2.5 text-sm font-medium transition-all duration-200 hover:brightness-110"
        style={{
          color: '#ef4444',
          backgroundColor: 'rgba(239, 68, 68, 0.12)',
        }}
        onClick={() => {
          void logout('/login');
        }}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
        {t('common.logout')}
      </button>{' '}
    </>
  );
  return (
    <>
      {' '}
      <ToastContainer />{' '}
      <Routes>
        {' '}
        {/* Public routes */}{' '}
        <Route
          path="/login"
          element={
            <PublicOnlyGuard>
              {' '}
              <LoginPage />{' '}
            </PublicOnlyGuard>
          }
        />{' '}
        <Route
          path="/pos/sales-window/*"
          element={
            <AuthGuard>
              {' '}
              <Suspense
                fallback={
                  <main className="min-h-screen p-4">
                    <GlobalLoadingState
                      title="POS yuklanmoqda"
                      description="Sahifa komponentlari tayyorlanmoqda..."
                      rows={2}
                    />
                  </main>
                }
              >
                {' '}
                {isBranchUser ? (
                  <Navigate to="/branch/pos/sales-window" replace />
                ) : (
                  <PosRemote />
                )}{' '}
              </Suspense>{' '}
            </AuthGuard>
          }
        />{' '}
        <Route
          path="/branch/pos/sales-window/*"
          element={
            <AuthGuard>
              {' '}
              <Suspense
                fallback={
                  <main className="min-h-screen p-4">
                    <GlobalLoadingState
                      title="POS yuklanmoqda"
                      description="Sahifa komponentlari tayyorlanmoqda..."
                      rows={2}
                    />
                  </main>
                }
              >
                {' '}
                {isBranchUser ? <BranchPosRemote /> : <Navigate to="/pos/sales-window" replace />}{' '}
              </Suspense>{' '}
            </AuthGuard>
          }
        />{' '}
        {/* Protected routes */}{' '}
        <Route
          path="/*"
          element={
            <AuthGuard>
              {areaRedirectPath ? (
                <Navigate to={areaRedirectPath} replace />
              ) : (
                <DashboardLayout
                  logo={<LogoIcon />}
                  appTitle={t('app.appTitle')}
                  menuGroups={filteredMenuGroups}
                  headerTitle={t('app.headerTitle')}
                  headerActions={headerMenuActions}
                  headerRevisionLiveActive={isRevisionInProgress}
                  headerUserName={
                    String(authUser?.name ?? '').trim() ||
                    String(authUser?.username ?? '').trim()
                  }
                >
                  {' '}
                  <AppRoutes useBranchPos={isBranchUser} />{' '}
                </DashboardLayout>
              )}
            </AuthGuard>
          }
        />{' '}
      </Routes>{' '}
    </>
  );
}
