import { useTranslation } from '@frontend-nx2/i18n';
import {
  FilterContainer,
  FilterField,
  FilterInput,
  FilterResetButton,
  FilterSelect,
} from '@frontend-nx2/ui';
import type { SystemRole } from '../../services/system-access.api';

type SystemUsersFiltersProps = {
  query: string;
  roleId: string;
  roles: SystemRole[];
  onQueryChange: (value: string) => void;
  onRoleChange: (value: string) => void;
  onReset: () => void;
};

export function SystemUsersFilters({
  query,
  roleId,
  roles,
  onQueryChange,
  onRoleChange,
  onReset,
}: SystemUsersFiltersProps) {
  const { t } = useTranslation();

  return (
    <FilterContainer>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          gap: '12px',
        }}
      >
        <div style={{ flex: '1 1 320px', minWidth: '240px' }}>
          <FilterField label="Qidiruv">
            <FilterInput
              value={query}
              onChange={onQueryChange}
              placeholder="Ism, rol yoki telefon bo'yicha qidiring..."
            />
          </FilterField>
        </div>

        <div style={{ flex: '0 1 260px', minWidth: '220px' }}>
          <FilterField label="Rol">
            <FilterSelect
              value={roleId}
              onChange={onRoleChange}
              options={[
                { value: 'all', label: t('app.systemUsers.rolesAll') },
                ...roles.map((role) => ({
                  value: String(role.id),
                  label: role.name,
                })),
              ]}
            />
          </FilterField>
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'flex-end' }}>
          <FilterResetButton
            onClick={onReset}
            ariaLabel="reset-system-users-filters"
            title={t('app.systemUsers.clear')}
          />
        </div>
      </div>
    </FilterContainer>
  );
}
