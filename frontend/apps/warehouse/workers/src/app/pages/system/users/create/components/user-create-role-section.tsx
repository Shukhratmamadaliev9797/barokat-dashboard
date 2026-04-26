import { useTranslation } from '@frontend-nx2/i18n';
import { ContainerCard, SelectInput, Typography } from '@frontend-nx2/ui';
import type { UseFormReturn } from 'react-hook-form';
import type { SystemRole } from '../../../services/system-access.api';
import type { SystemUserCreateFormValues } from '../types';
import { userCreateSectionCardStyle } from '../utils/user-create-form.utils';

type UserCreateRoleSectionProps = {
  roles: SystemRole[];
  methods: UseFormReturn<SystemUserCreateFormValues>;
  onAddRole: () => void;
};

export function UserCreateRoleSection({
  roles,
  methods,
  onAddRole,
}: UserCreateRoleSectionProps) {
  const { t } = useTranslation();

  return (
    <div className="space-y-2">
      <Typography variant="label" tone="title">
        {t('app.systemUsersCreate.roleSection')}
      </Typography>
      <ContainerCard className="space-y-3 p-4" style={userCreateSectionCardStyle}>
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
