import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useTranslation } from '@frontend-nx2/i18n';
import { Form, Typography } from '@frontend-nx2/ui';
import { createRole } from '../../services/system-access.api';
import {
  RoleCreateActions,
  RoleCreateBasicInfoSection,
  RoleCreatePageHeader,
  RolePermissionsSections,
} from './components';
import { useRoleCreatePermissions } from './hooks';

export function SystemRoleCreatePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const methods = useForm<{ name: string }>({
    defaultValues: { name: '' },
  });
  const {
    permissionIds,
    permissionGroups,
    togglePermission,
    togglePermissionGroup,
  } =
    useRoleCreatePermissions();
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (values: { name: string }) => {
    setError('');
    setSubmitting(true);
    const created = await createRole({
      name: String(values.name ?? '').trim(),
      permissionIds,
    });
    setSubmitting(false);
    if (!created) {
      setError(t('common.error'));
      return;
    }
    navigate('/workers/roles');
  };

  return (
    <section className="space-y-4">
      <RoleCreatePageHeader
        onBack={() => navigate('/workers/roles')}
        onOpenWorkers={() => navigate('/workers')}
        onOpenRoles={() => navigate('/workers/roles')}
      />

      <Form
        methods={methods}
        onSubmit={(values) => void onSubmit(values)}
        className="space-y-4"
      >
        <RoleCreateBasicInfoSection />

        <RolePermissionsSections
          permissionGroups={permissionGroups}
          selectedPermissionIds={permissionIds}
          onTogglePermission={togglePermission}
          onTogglePermissionGroup={togglePermissionGroup}
        />

        {error ? (
          <Typography variant="caption" tone="warning">
            {error}
          </Typography>
        ) : null}

        <RoleCreateActions
          submitting={submitting}
          onCancel={() => navigate('/workers/roles')}
        />
      </Form>
    </section>
  );
}
