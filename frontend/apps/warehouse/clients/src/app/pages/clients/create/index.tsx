import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Form, IconOutlineButton, PageHeader, useToast } from '@frontend-nx2/ui';
import { useForm } from 'react-hook-form';
import { clientsApiBase } from '../../../services/clients.api';
import { ClientCreateFormFields } from './components/client-create-form-fields';
import { useClientCreatePage } from './hooks/use-client-create-page';
import type { ClientCreateFormValues } from './types/client-create.types';

export function ClientCreatePage() {
  const navigate = useNavigate();
  const params = useParams<{ id?: string }>();
  const toast = useToast();
  const apiBase = clientsApiBase();

  const editingClientId = useMemo(() => {
    if (!params.id) return null;
    const id = Number(params.id);
    return Number.isInteger(id) && id > 0 ? id : null;
  }, [params.id]);

  const isEditMode = editingClientId !== null;
  const methods = useForm<ClientCreateFormValues>({
    defaultValues: {
      telephone: '998',
      telephone2: '998',
    },
  });

  const page = useClientCreatePage({
    apiBase,
    editingClientId,
    isEditMode,
    methods,
    navigate,
    toast,
  });

  return (
    <section className="space-y-4">
      <PageHeader
        title={isEditMode ? 'Xaridorni tahrirlash' : 'Yangi xaridor'}
        description={
          isEditMode
            ? "Xaridor ma'lumotlarini yangilang."
            : "Yangi xaridor ma'lumotlarini kiriting."
        }
        breadcrumbItems={[
          { label: 'Xaridorlar', onClick: () => navigate('/clients/clients') },
          { label: isEditMode ? 'Xaridorni tahrirlash' : 'Yangi xaridor' },
        ]}
        action={
          <IconOutlineButton
            label="Orqaga"
            size="sm"
            icon={<BackIcon size={16} />}
            onClick={() => navigate(-1)}
          />
        }
      />

      <Form
        methods={methods}
        onSubmit={page.onSubmit}
        className="space-y-4"
        noValidate
      >
        <ClientCreateFormFields
          address={page.address}
          assignedUserId={page.assignedUserId}
          loadingInitial={page.loadingInitial}
          name={page.name}
          submitting={page.submitting}
          surname={page.surname}
          workers={page.workers}
          onAddressChange={page.setAddress}
          onAssignedUserIdChange={page.setAssignedUserId}
          onCancel={() => navigate(-1)}
          onNameChange={page.setName}
          onSurnameChange={page.setSurname}
        />
      </Form>
    </section>
  );
}

function BackIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}
