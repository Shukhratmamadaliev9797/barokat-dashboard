import { Checkbox, SectionContainer, Typography } from '@frontend-nx2/ui';
import type { CompositePermissionViewSection } from '../../create/types';

type RoleDetailPermissionsSectionsProps = {
  permissionGroups: CompositePermissionViewSection[];
  selectedItemKeys: string[];
  onTogglePermission: (itemKey: string, checked: boolean) => void;
  onTogglePermissionGroup: (itemKeys: string[], checked: boolean) => void;
};

export function RoleDetailPermissionsSections({
  permissionGroups,
  selectedItemKeys,
  onTogglePermission,
  onTogglePermissionGroup,
}: RoleDetailPermissionsSectionsProps) {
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
            const groupKeys = group.items.map((item) => item.key);
            const selectedCount = groupKeys.filter((key) =>
              selectedItemKeys.includes(key),
            ).length;
            const allChecked =
              groupKeys.length > 0 && selectedCount === groupKeys.length;

            if (!shouldShowGroupToggle) return null;

            return (
              <label className="mb-2 flex items-center gap-2">
                <Checkbox
                  checked={allChecked}
                  onChange={(checked) =>
                    onTogglePermissionGroup(groupKeys, checked)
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
              const checked = selectedItemKeys.includes(item.key);
              const inputId = `perm-item-detail-${item.key}`;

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
                      onTogglePermission(item.key, nextChecked)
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
