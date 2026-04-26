import { BackButton, PageHeader } from '@frontend-nx2/ui';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useBranchesCreateForm } from '../hooks/use-branches-create-form';
import type { BranchCreateFormValues } from '../types/branches-create.types';
import { BranchesCreateForm } from './branches-create-form';
import { BranchesCreateHeaderIcon } from './branches-create-header-icon';

export function BranchesCreatePage() {
  const navigate = useNavigate();
  const methods = useForm<BranchCreateFormValues>({
    defaultValues: { description: '' },
  });

  const form = useBranchesCreateForm({ methods });

  return (
    <section className="space-y-4">
      <PageHeader
        title="Yangi fillial"
        description="Yangi fillial qo'shish uchun asosiy ma'lumotlarni kiriting."
        icon={<BranchesCreateHeaderIcon />}
        action={
          <BackButton onClick={() => navigate('/main-warehouse/branches/info')} />
        }
      />

      <BranchesCreateForm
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
        saving={form.saving}
        setAddress={form.setAddress}
        setDistrict={form.setDistrict}
        setEmail={form.setEmail}
        setName={form.setName}
      />
    </section>
  );
}
