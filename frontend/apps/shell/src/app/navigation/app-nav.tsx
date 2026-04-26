import { NavLink } from 'react-router-dom';
import { Typography } from '@frontend-nx2/ui';
import { PermissionGate } from '@frontend-nx2/store';
import { BOOK_VARIANT_PATH } from '@frontend-nx2/api';
import { useTranslation } from '@frontend-nx2/i18n';

export function AppNav() {
  const { t } = useTranslation();
  const overviewPermission = { method: 'GET', path: BOOK_VARIANT_PATH.LIST };
  const dashboardPermission = { method: 'GET', path: BOOK_VARIANT_PATH.LIST };
  const layoutPermission = { method: 'GET', path: BOOK_VARIANT_PATH.LIST };

  return (
    <nav
      className="border-b px-6 py-4 backdrop-blur"
      style={{
        borderColor: 'var(--color-slate-border)',
        backgroundColor: 'var(--color-panel)',
      }}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center gap-6">
        <Typography variant="overline" tone="accent">
          {t('app.appTitle')}
        </Typography>
        <div className="flex items-center gap-4">
          <PermissionGate {...overviewPermission}>
            <NavLink to="/" end>
              {({ isActive }) => (
                <Typography
                  as="span"
                  variant="label"
                  tone={isActive ? 'accent' : 'muted'}
                >
                  {t('app.menu.overview')}
                </Typography>
              )}
            </NavLink>
          </PermissionGate>
          <PermissionGate {...dashboardPermission}>
            <NavLink to="/dashboard">
              {({ isActive }) => (
                <Typography
                  as="span"
                  variant="label"
                  tone={isActive ? 'accent' : 'muted'}
                >
                  {t('app.menu.dashboard')}
                </Typography>
              )}
            </NavLink>
          </PermissionGate>
          <PermissionGate {...layoutPermission}>
            <NavLink to="/layout-demo">
              {({ isActive }) => (
                <Typography
                  as="span"
                  variant="label"
                  tone={isActive ? 'accent' : 'muted'}
                >
                  {t('app.menu.layoutDemo')}
                </Typography>
              )}
            </NavLink>
          </PermissionGate>
        </div>
      </div>
    </nav>
  );
}
