import { useTranslation } from '@frontend-nx2/i18n';
import { ContainerCard, SelectInput, Typography } from '@frontend-nx2/ui';
import type { UseFormReturn } from 'react-hook-form';
import type { SystemRole } from '../../../services/system-access.api';
import type { SystemUserEditFormValues } from '../types';
import { userEditSectionCardStyle } from '../utils/user-edit-form.utils';

type UserEditRoleSectionProps = {
  roles: SystemRole[];
  methods: UseFormReturn<SystemUserEditFormValues>;
  onAddRole: () => void;
};

export function UserEditRoleSection({
  roles,
  methods,
  onAddRole,
}: UserEditRoleSectionProps) {
  const { t } = useTranslation();

  return (
    <div className="space-y-2">
      <Typography variant="label" tone="title">
        {t('app.systemUsersCreate.roleSection')}
      </Typography>
      <ContainerCard className="space-y-3 p-4" style={userEditSectionCardStyle}>
        <SelectInput
          name="roleId"
          label={t('app.systemUsersCreate.role')}
          placeholder={t('app.systemUsersCreate.rolePlaceholder')}
          options={roles.map((role) => ({
            value: String(role.id),
            label: role.name,
          }))}
          onValueChange={(value) => {
            methods.setValue('roleId', value, { shouldDirty: true });
          }}
          showAddButton
          onAddClick={onAddRole}
          addButtonAriaLabel={t('app.inventoryAdd.addNew')}
        />
      </ContainerCard>
    </div>
  );
}

