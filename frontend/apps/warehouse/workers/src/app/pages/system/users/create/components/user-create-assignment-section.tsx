import { SectionContainer, SelectInput } from '@frontend-nx2/ui';

type UserCreateAssignmentSectionProps = {
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value: string) => void;
};

export function UserCreateAssignmentSection({
  value,
  options,
  onChange,
}: UserCreateAssignmentSectionProps) {
  return (
    <SectionContainer label="Biriktirish">
      <div className="grid gap-4">
        <SelectInput
          name="workplaceAssignment"
          label="Joylashuv"
          value={value}
          onValueChange={onChange}
          options={options}
          placeholder="Asosiy ombor yoki fillial tanlang"
          className="w-full"
          required
        />
      </div>
    </SectionContainer>
  );
}
