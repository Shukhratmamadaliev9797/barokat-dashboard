import { useTranslation } from '@frontend-nx2/i18n';
import { Checkbox, SectionContainer, Typography } from '@frontend-nx2/ui';
import type { CompositePermissionViewSection } from '../../../roles/create/types';

type UserPermissionsSectionProps = {
  permissionGroups: CompositePermissionViewSection[];
  selectedItemKeys: string[];
};

export function UserPermissionsSection({
  permissionGroups,
  selectedItemKeys,
}: UserPermissionsSectionProps) {
  const { t } = useTranslation();

  return (
    <div
      className="max-h-[420px] space-y-3 overflow-y-auto"
      style={{ paddingRight: '4px' }}
    >
      {permissionGroups.length === 0 ? (
        <SectionContainer label={t('app.systemUsersDetails.permissions')}>
          <Typography variant="caption" tone="muted">
            {t('app.systemUsersDetails.permissionsEmpty')}
          </Typography>
        </SectionContainer>
      ) : (
        permissionGroups.map((group) => (
          <SectionContainer
            key={group.key}
            label={group.displayTitle}
          >
            <div className="grid gap-2 md:grid-cols-2">
              {group.items.map((item) => {
                const checked = selectedItemKeys.includes(item.key);
                const inputId = `perm-item-user-detail-${item.key}`;
                return (
                  <div
                    key={item.key}
                    className="flex items-start gap-2 rounded-md border px-2 py-2 text-sm"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    <Checkbox
                      id={inputId}
                      checked={checked}
                      disabled={true}
                    />
                    <Typography
                      as="label"
                      htmlFor={inputId}
                      variant="caption"
                      tone="title"
                    >
                      {item.label}
                    </Typography>
                  </div>
                );
              })}
            </div>
          </SectionContainer>
        ))
      )}
    </div>
  );
}
