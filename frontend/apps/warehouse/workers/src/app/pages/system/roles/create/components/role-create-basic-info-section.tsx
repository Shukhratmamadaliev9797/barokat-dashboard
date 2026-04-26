import { Input, SectionContainer } from '@frontend-nx2/ui';

export function RoleCreateBasicInfoSection() {
  return (
    <SectionContainer label="Asosiy ma'lumot">
      <div className="grid gap-3 md:grid-cols-1">
        <Input name="name" label="Rol nomi" placeholder="manager" />
      </div>
    </SectionContainer>
  );
}

