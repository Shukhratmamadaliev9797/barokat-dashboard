import { BackButton, PageHeader } from '@frontend-nx2/ui';
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { useBranchesEditForm } from '../hooks/use-branches-edit-form';
import type { BranchEditFormValues } from '../types/branches-edit.types';
import { BranchesEditForm } from './branches-edit-form';
import { BranchesEditHeaderIcon } from './branches-edit-header-icon';

export function BranchesEditPage() {
  const navigate = useNavigate();
  const params = useParams();
  const branchId = Number(params.id);

  const methods = useForm<BranchEditFormValues>({
    defaultValues: { description: '' },
  });

  const form = useBranchesEditForm({ branchId, methods });

  return (
    <section className="space-y-4">
      <PageHeader
        title="Fillialni tahrirlash"
        description="Mavjud fillial ma'lumotlarini yangilang."
        icon={<BranchesEditHeaderIcon />}
        action={<BackButton onClick={() => navigate('/main-warehouse/branches/info')} />}
      />

      <BranchesEditForm
        address={form.address}
        canSave={form.canSave}
        district={form.district}
        districtOptions={form.districtOptions}
        email={form.email}
        methods={methods}
        name={form.name}
        onCancel={() => navigate('/main-warehouse/branches/info')}
        onPhoneChange={form.onPhoneChange}
        onRegionChange={form.onRegionChange}
        onSubmit={(event) => void form.onSubmit(event)}
        phone={form.phone}
        region={form.region}
        loading={form.loading}
        saving={form.saving}
        setAddress={form.setAddress}
        setDistrict={form.setDistrict}
        setEmail={form.setEmail}
        setName={form.setName}
      />
    </section>
  );
}
