import type { EmployeeSalaryCycle, SystemUser } from '../../services/system-access.api';
import type { CompositePermissionViewSection } from '../../roles/create/types';

export type UserDetailsWorkTimeType = 'start' | 'end';

export type UserDetailsState = {
  user: SystemUser | null;
  loading: boolean;
  cycleLoading: boolean;
  error: string;
  cycles: EmployeeSalaryCycle[];
  fullName: string;
  permissionGroups: CompositePermissionViewSection[];
  selectedItemKeys: string[];
};
