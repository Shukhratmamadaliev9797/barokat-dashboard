import { type ReactNode } from 'react';
import { PageHeader } from '@frontend-nx2/ui';

type BranchesPageHeaderProps = {
  title: string;
  description: string;
  icon: ReactNode;
  titleBadge?: ReactNode;
  action?: ReactNode;
};

export function BranchesPageHeader({
  title,
  description,
  icon,
  titleBadge,
  action,
}: BranchesPageHeaderProps) {
  return (
    <PageHeader
      title={title}
      titleBadge={titleBadge}
      description={description}
      icon={icon}
      action={action}
    />
  );
}
