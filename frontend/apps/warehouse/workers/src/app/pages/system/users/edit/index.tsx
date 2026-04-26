import { useCallback, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useTranslation } from '@frontend-nx2/i18n';
import { Form, FormActions, Typography, useToast } from '@frontend-nx2/ui';
import { updateUser } from '../../services/system-access.api';
import {
  UserEditLoginSection,
  UserEditPageHeader,
  UserEditPersonalSection,
  UserEditRoleSection,
  UserEditWorkSalarySection,
} from './components';
import { useUserEditInitialData } from './hooks';
import type { SystemUserEditFormValues } from './types';
import {
  buildUpdateUserPayload,
  validateUserEditForm,
} from './utils/user-edit-form.utils';

export function SystemUserEditPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const params = useParams<{ id: string }>();
  const toast = useToast();
  const [submitting, setSubmitting] = useState(false);

  const userId = useMemo(() => Number(params.id), [params.id]);

  const methods = useForm<SystemUserEditFormValues>({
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

  const onNotFound = useCallback(() => {
    toast.error(t('app.systemUsersDetails.notFound'));
  }, [t, toast]);

  const onLoadError = useCallback(() => {
    toast.error(t('common.error'));
  }, [t, toast]);

  const { roles, loading } = useUserEditInitialData({
    userId: Number.isFinite(userId) && userId > 0 ? userId : null,
    methods,
    onNotFound,
    onError: onLoadError,
  });

  const arrivalTimeValue = methods.watch('arrivalTime');
  const departureTimeValue = methods.watch('departureTime');

  const onSubmit = async (values: SystemUserEditFormValues) => {
    if (!Number.isFinite(userId) || userId <= 0) {
      toast.error(t('app.systemUsersDetails.notFound'));
      return;
    }

    setSubmitting(true);

    const validationMessage = validateUserEditForm(values);
    if (validationMessage) {
      setSubmitting(false);
      toast.warning(validationMessage);
      return;
    }

    const ok = await updateUser(userId, buildUpdateUserPayload(values));
    setSubmitting(false);

    if (!ok) {
      toast.error(t('common.error'));
      return;
    }

    toast.success('Hodim muvaffaqiyatli yangilandi');
    navigate('/workers/users');
  };

  if (loading) {
    return (
      <Typography variant="p" tone="muted">
        {t('common.loading')}
      </Typography>
    );
  }

  return (
    <section className="space-y-4">
      <UserEditPageHeader
        onBack={() => navigate('/workers/users')}
        onOpenWorkers={() => navigate('/workers')}
        onOpenUsers={() => navigate('/workers/users')}
      />

      <Form
        methods={methods}
        onSubmit={(values) => void onSubmit(values)}
        className="space-y-4"
      >
        <UserEditPersonalSection />

        <UserEditWorkSalarySection
          arrivalTimeValue={arrivalTimeValue}
          departureTimeValue={departureTimeValue}
          onArrivalTimeChange={(value) =>
            methods.setValue('arrivalTime', value, { shouldDirty: true })
          }
          onDepartureTimeChange={(value) =>
            methods.setValue('departureTime', value, { shouldDirty: true })
          }
        />

        <UserEditLoginSection />

        <UserEditRoleSection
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

