import { Checkbox, SectionContainer, Typography } from '@frontend-nx2/ui';
import type { CompositePermissionViewSection } from '../types';

type RolePermissionsSectionsProps = {
  permissionGroups: CompositePermissionViewSection[];
  selectedPermissionIds: number[];
  onTogglePermission: (ids: number[], checked: boolean) => void;
  onTogglePermissionGroup: (ids: number[], checked: boolean) => void;
};

export function RolePermissionsSections({
  permissionGroups,
  selectedPermissionIds,
  onTogglePermission,
  onTogglePermissionGroup,
}: RolePermissionsSectionsProps) {
  return (
    <div
      className="max-h-[420px] space-y-3 overflow-y-auto"
      style={{ paddingRight: '4px' }}
    >
      {permissionGroups.map((group) => (
        <SectionContainer
          key={group.key}
          label={group.displayTitle}
        >
          {(() => {
            const shouldShowGroupToggle = group.items.length > 2;
            const groupIds = group.items.flatMap((item) => item.permissionIds);
            const selectedCount = groupIds.filter((id) =>
              selectedPermissionIds.includes(id),
            ).length;
            const allChecked =
              groupIds.length > 0 && selectedCount === groupIds.length;

            if (!shouldShowGroupToggle) return null;

            return (
              <label className="mb-2 flex items-center gap-2">
                <Checkbox
                  checked={allChecked}
                  onChange={(checked) =>
                    onTogglePermissionGroup(groupIds, checked)
                  }
                />
                <Typography as="span" variant="caption" tone="muted">
                  Bo'limni to'liq belgilash
                </Typography>
              </label>
            );
          })()}

          <div className="grid gap-2 md:grid-cols-2">
            {group.items.map((item) => {
              const selectedCount = item.permissionIds.filter((id) =>
                selectedPermissionIds.includes(id),
              ).length;
              const checked =
                item.permissionIds.length > 0 &&
                selectedCount === item.permissionIds.length;
              const inputId = `perm-item-${item.key}`;

              return (
                <div
                  key={item.key}
                  className="flex items-start gap-2 rounded-md border px-2 py-2 text-sm"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  <Checkbox
                    id={inputId}
                    checked={checked}
                    onChange={(nextChecked) =>
                      onTogglePermission(item.permissionIds, nextChecked)
                    }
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
      ))}
    </div>
  );
}
