import { Typography } from '@frontend-nx2/ui';
import { Link, Outlet, useLocation } from 'react-router-dom';

type BreadcrumbItem = {
  label: string;
  path: string;
};

const SEGMENT_LABELS: Record<string, string> = {
  info: "Filliallar ro'yxati",
  create: 'Yangi fillial',
  edit: 'Tahrirlash',
  orders: 'Tovar sotish',
  transfers: "Tovar o'tkazish",
  inventory: 'Inventar',
  payments: "To'lovlar",
  workers: 'Hodimlar',
  new: 'Yangi',
  yangi: 'Yangi',
};

function resolveLabel(segment: string, prevSegment: string | null): string {
  const normalized = segment.trim().toLowerCase();
  if (SEGMENT_LABELS[normalized]) return SEGMENT_LABELS[normalized];
  if (/^\d+$/.test(normalized)) {
    if (prevSegment === 'orders') return `Buyurtma #${segment}`;
    if (prevSegment === 'transfers') return `O'tkazma #${segment}`;
    if (prevSegment === 'info') return `Fillial #${segment}`;
    return `#${segment}`;
  }
  return segment;
}

function buildBreadcrumbs(pathname: string): BreadcrumbItem[] {
  const rawSegments = pathname.split('/').filter(Boolean);
  const branchIndex = rawSegments.findIndex((segment) => segment === 'branches');
  const scopedSegments =
    branchIndex >= 0 ? rawSegments.slice(branchIndex + 1) : rawSegments;

  const items: BreadcrumbItem[] = [
    { label: 'Filliallar', path: '/main-warehouse/branches/info' },
  ];

  let currentPath = '/main-warehouse/branches';
  for (let index = 0; index < scopedSegments.length; index += 1) {
    const segment = scopedSegments[index];
    if (!segment) continue;
    currentPath += `/${segment}`;
    items.push({
      label: resolveLabel(segment, scopedSegments[index - 1] ?? null),
      path: currentPath,
    });
  }

  return items;
}

export function BranchesBreadcrumbLayout() {
  const { pathname } = useLocation();
  const items = buildBreadcrumbs(pathname);

  return (
    <div className="space-y-3">
      <BranchesBreadcrumb items={items} />
      <Outlet />
    </div>
  );
}

export function BranchesBreadcrumb({ items }: { items?: BreadcrumbItem[] }) {
  const { pathname } = useLocation();
  const resolvedItems = items ?? buildBreadcrumbs(pathname);

  return (
    <nav aria-label="Breadcrumb">
      <div className="flex flex-wrap items-center gap-1 text-xs">
        {resolvedItems.map((item, index) => {
          const isLast = index === resolvedItems.length - 1;
          return (
            <span key={`${item.path}-${item.label}`} className="inline-flex items-center gap-1">
              {isLast ? (
                <Typography as="span" variant="caption" tone="title">
                  {item.label}
                </Typography>
              ) : (
                <Link to={item.path} className="hover:opacity-80">
                  <Typography as="span" variant="caption" tone="muted">
                    {item.label}
                  </Typography>
                </Link>
              )}
              {!isLast ? (
                <Typography as="span" variant="caption" tone="muted">
                  /
                </Typography>
              ) : null}
            </span>
          );
        })}
      </div>
    </nav>
  );
}
