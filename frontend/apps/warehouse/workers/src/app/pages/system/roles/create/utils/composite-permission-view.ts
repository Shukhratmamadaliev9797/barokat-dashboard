import { compositePermissionSections } from '../constants/role-composite-permissions';
import type {
  CompositePermissionViewSection,
  SystemPermission,
} from '../types';

function normalizePath(path: string): string {
  const pathOnly = String(path ?? '')
    .split('?')[0]
    .trim();
  if (!pathOnly) return '';
  if (pathOnly.length > 1 && pathOnly.endsWith('/')) return pathOnly.slice(0, -1);
  return pathOnly;
}

function toTemplateRegex(templatePath: string): RegExp | null {
  const normalized = normalizePath(templatePath);
  if (!normalized.startsWith('/')) return null;

  const segments = normalized.split('/').filter(Boolean);
  const pattern = segments
    .map((segment) => {
      if (segment.startsWith(':')) return '[^/]+';
      return segment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    })
    .join('/');

  return new RegExp(`^/${pattern}$`);
}

function toSectionDisplayTitle(
  routeTitle: string,
  itemLabels: string[],
): string {
  const firstLabel = String(itemLabels[0] ?? '').trim();
  if (firstLabel) {
    return firstLabel
      .replace(/\s+ro'yxatini ko'rish$/i, '')
      .replace(/\s+hisobotini ko'rish$/i, '')
      .replace(/\s+tafsilotini ko'rish$/i, '')
      .replace(/\s+ko'rish$/i, '')
      .trim();
  }

  const compactRoute = String(routeTitle ?? '')
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)[0];
  return compactRoute || 'Bo‘lim';
}

export function buildCompositePermissionViewSections(
  permissions: SystemPermission[],
): CompositePermissionViewSection[] {
  const rows = permissions
    .map((permission) => ({
      id: Number(permission.id ?? 0),
      method: String(permission.method ?? '')
        .trim()
        .toUpperCase(),
      path: normalizePath(permission.path),
    }))
    .filter((permission) => permission.id > 0 && permission.method && permission.path);

  return compositePermissionSections
    .map((section) => {
      const items = section.permissions
        .map((item) => {
          const matchedIds = new Set<number>();

          for (const endpoint of item.endpoints) {
            const endpointMethod = String(endpoint.method ?? '')
              .trim()
              .toUpperCase();
            const endpointRegex = toTemplateRegex(endpoint.path);
            if (!endpointMethod || !endpointRegex) continue;

            for (const permission of rows) {
              if (permission.method !== endpointMethod) continue;
              if (endpointRegex.test(permission.path)) {
                matchedIds.add(permission.id);
              }
            }
          }

          return {
            key: `${section.title}::${item.label}`,
            label: item.label,
            permissionIds: Array.from(matchedIds),
          };
        })
        .filter((item) => item.permissionIds.length > 0);

      return {
        key: section.title,
        title: section.title,
        displayTitle: toSectionDisplayTitle(
          section.title,
          items.map((item) => item.label),
        ),
        items,
      };
    })
    .filter((section) => section.items.length > 0);
}

