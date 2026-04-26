import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from '@frontend-nx2/i18n';
import { Typography } from '@frontend-nx2/ui';
import {
  RoleAssignedUsersTable,
  RoleDetailPageHeader,
  RoleDetailPermissionsSections,
  RoleDetailSaveActions,
} from './components';
import { useRoleDetailData } from './hooks';

export function SystemRoleDetailPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const params = useParams<{ id: string }>();
  const roleId = useMemo(() => Number(params.id), [params.id]);

  const {
    roleName,
    assignedUsers,
    selectedItemKeys,
    permissionGroups,
    loading,
    saving,
    error,
    togglePermission,
    togglePermissionGroup,
    save,
  } = useRoleDetailData(
    Number.isFinite(roleId) && roleId > 0 ? roleId : null,
    t('common.error'),
  );

  if (loading) {
    return (
      <Typography variant="p" tone="muted">
        {t('common.loading')}
      </Typography>
    );
  }

  return (
    <section className="space-y-4">
      <RoleDetailPageHeader
        roleName={roleName}
        roleFallbackLabel={t('app.systemUsers.columns.role')}
        onBack={() => navigate('/workers/roles')}
        onOpenWorkers={() => navigate('/workers')}
        onOpenRoles={() => navigate('/workers/roles')}
      />

      <RoleAssignedUsersTable users={assignedUsers} />

      <div className="space-y-3">
        <RoleDetailPermissionsSections
          permissionGroups={permissionGroups}
          selectedItemKeys={selectedItemKeys}
          onTogglePermission={togglePermission}
          onTogglePermissionGroup={togglePermissionGroup}
        />
        <RoleDetailSaveActions
          error={error}
          saving={saving}
          onSave={() => void save()}
        />
      </div>
    </section>
  );
}
