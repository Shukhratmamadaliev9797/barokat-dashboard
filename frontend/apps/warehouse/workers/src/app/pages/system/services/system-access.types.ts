export type AnyRecord = Record<string, unknown>;

export type SystemRole = {
  id: number;
  name: string;
  permissions: Array<{ id: number; method: string; path: string }>;
  createdAt?: string;
};

export type SystemUser = {
  id: number;
  username: string;
  name?: string | null;
  surname?: string | null;
  monthlySalary?: number | string | null;
  salary?: number | string | null;
  arrivalTime?: string | null;
  departureTime?: string | null;
  phoneNumber?: string | null;
  email?: string | null;
  address?: string | null;
  role: SystemRole | null;
  createdAt: string;
  updatedAt: string;
};

export type BranchSummary = {
  id: number;
  name: string;
  code?: string | null;
};

export type UserBranchAssignment = {
  id: number;
  userId: number;
  branchId: number;
  isPrimary: boolean;
};

export type ExchangeRateItem = {
  id: number;
  baseCurrency: string;
  quoteCurrency: string;
  rate: number;
  effectiveAt: string;
  changedByUserId: string | null;
  changedAt: string;
};

export type SalaryPaymentType = 'som' | 'dollar' | 'otkazma';

export type SalaryPaymentLine = {
  id: number;
  employeeId: number;
  employeeName: string;
  paymentType: SalaryPaymentType;
  monthlySalary: number;
  amount: number;
};

export type SalaryPayment = {
  id: number;
  paymentDate: string;
  paidByUser?: string | null;
  lines: SalaryPaymentLine[];
  createdAt: string;
};

export type AdvancePaymentSummary = {
  employeeId: number;
  monthlySalary: number;
  advancePaid: number;
  salaryPaid: number;
  remainingSalary: number;
};

export type AdvancePayment = {
  id: number;
  employeeId: number;
  employeeName: string;
  amount: number;
  paymentType: SalaryPaymentType;
  entryType: 'advance' | 'salary';
  monthlySalarySnapshot: number;
  remainingSalarySnapshot: number;
  paymentDate: string;
  paidByUser?: string | null;
  note?: string | null;
  financialTransactionId?: number | null;
};

export type EmployeeSalaryCycle = {
  id: number;
  year: number;
  month: number;
  baseSalary: number;
  advancePaidTotal: number;
  salaryPaidTotal: number;
  remainingAmount: number;
};

export type UserHardDeleteCheckResponse = {
  canDelete: boolean;
  references: Array<{ table: string; column: string; count: number }>;
  reasons: string[];
};

export type RoleDeleteResult = {
  ok: boolean;
  reasons: string[];
  message?: string;
};

export type EmployeeActionLogRow = {
  id: number;
  actorUserId?: number | null;
  actorUsername?: string | null;
  service: string;
  module: string;
  action: string;
  entityType: string;
  entityId: string;
  method?: string | null;
  path?: string | null;
  success: boolean;
  statusCode?: number | null;
  createdAt: string;
};

export type EmployeeActionLogPage = {
  total: number;
  limit: number;
  offset: number;
  results: EmployeeActionLogRow[];
};
