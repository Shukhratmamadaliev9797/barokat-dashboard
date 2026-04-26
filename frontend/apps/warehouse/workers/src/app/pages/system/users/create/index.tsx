import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useTranslation } from '@frontend-nx2/i18n';
import { Form, FormActions, useToast } from '@frontend-nx2/ui';
import {
  assignUserBranch,
  createUser,
  fetchBranches,
  type BranchSummary,
} from '../../services/system-access.api';
import {
  UserCreateAssignmentSection,
  UserCreateLoginSection,
  UserCreatePageHeader,
  UserCreatePersonalSection,
  UserCreateRoleSection,
  UserCreateWorkSalarySection,
} from './components';
import { useUserCreateRoles } from './hooks';
import type { SystemUserCreateFormValues } from './types';
import {
  buildCreateUserPayload,
  validateUserCreateForm,
} from './utils/user-create-form.utils';

export function SystemUsersCreatePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const toast = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [branches, setBranches] = useState<BranchSummary[]>([]);
  const [assignmentValue, setAssignmentValue] = useState('main');

  const methods = useForm<SystemUserCreateFormValues>({
    defaultValues: {
      name: '',
      surname: '',
      phoneNumber: '',
      email: '',
      address: '',
      monthlySalary: '',
      arrivalTime: '',
      departureTime: '',
      username: '',
      password: '',
      roleId: '',
    },
  });

  const onRolesLoadError = useCallback(() => {
    toast.error(t('common.error'));
  }, [toast, t]);

  const { roles } = useUserCreateRoles(onRolesLoadError);

  const arrivalTimeValue = methods.watch('arrivalTime');
  const departureTimeValue = methods.watch('departureTime');
  const initialBranchId = useMemo(
    () => Number(searchParams.get('branchId') ?? 0),
    [searchParams],
  );

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      const rows = await fetchBranches();
      if (cancelled) return;
      setBranches(rows);
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (Number.isInteger(initialBranchId) && initialBranchId > 0) {
      setAssignmentValue(`branch:${initialBranchId}`);
    }
  }, [initialBranchId]);

  const assignmentOptions = useMemo(() => {
    const rows = [
      { value: 'main', label: 'Asosiy ombor' },
      ...branches.map((branch) => ({
        value: `branch:${branch.id}`,
        label: branch.name?.trim()
          ? `Fillial: ${branch.name}`
          : `Fillial #${branch.id}`,
      })),
    ];
    if (
      assignmentValue.startsWith('branch:') &&
      !rows.some((item) => item.value === assignmentValue)
    ) {
      rows.push({
        value: assignmentValue,
        label: `Fillial #${assignmentValue.replace('branch:', '')}`,
      });
    }
    return rows;
  }, [assignmentValue, branches]);

  const onSubmit = async (values: SystemUserCreateFormValues) => {
    setSubmitting(true);

    const validationMessage = validateUserCreateForm(values);
    if (validationMessage) {
      setSubmitting(false);
      toast.warning(validationMessage);
      return;
    }

    const createdUser = await createUser(buildCreateUserPayload(values));
    if (!createdUser) {
      setSubmitting(false);
      toast.error(t('common.error'));
      return;
    }

    const selectedBranchId = assignmentValue.startsWith('branch:')
      ? Number(assignmentValue.replace('branch:', ''))
      : 0;
    if (Number.isInteger(selectedBranchId) && selectedBranchId > 0) {
      const assigned = await assignUserBranch(createdUser.id, selectedBranchId);
      if (!assigned) {
        setSubmitting(false);
        toast.warning(
          "Hodim yaratildi, lekin fillialga biriktirib bo'lmadi. Keyinroq qayta urinib ko'ring.",
        );
        navigate('/workers/users');
        return;
      }
    }

    setSubmitting(false);
    toast.success("Hodim muvaffaqiyatli yaratildi");
    navigate('/workers/users');
  };

  return (
    <section className="space-y-4">
      <UserCreatePageHeader
        onBack={() => navigate('/workers/users')}
        onOpenWorkers={() => navigate('/workers')}
        onOpenUsers={() => navigate('/workers/users')}
      />

      <Form
        methods={methods}
        onSubmit={(values) => void onSubmit(values)}
        className="space-y-4"
      >
        <UserCreatePersonalSection />

        <UserCreateWorkSalarySection
          arrivalTimeValue={arrivalTimeValue}
          departureTimeValue={departureTimeValue}
          onArrivalTimeChange={(value) =>
            methods.setValue('arrivalTime', value, { shouldDirty: true })
          }
          onDepartureTimeChange={(value) =>
            methods.setValue('departureTime', value, { shouldDirty: true })
          }
        />

        <UserCreateLoginSection />

        <UserCreateAssignmentSection
          value={assignmentValue}
          onChange={setAssignmentValue}
          options={assignmentOptions}
        />

        <UserCreateRoleSection
          roles={roles}
          methods={methods}
          onAddRole={() => navigate('/workers/roles/create')}
        />

        <FormActions
          isSubmitting={submitting}
          onCancel={() => navigate('/workers/users')}
          onSubmit={() => {
            void methods.handleSubmit(onSubmit)();
          }}
          cancelLabel={t('app.systemUsersCreate.cancel')}
          submitLabel={t('app.systemUsersCreate.save')}
          submittingLabel={t('common.sending')}
        />
      </Form>
    </section>
  );
}
