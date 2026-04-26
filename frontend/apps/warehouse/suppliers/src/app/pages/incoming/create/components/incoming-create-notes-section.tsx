import { SectionContainer, Textarea } from '@frontend-nx2/ui';

type IncomingCreateNotesSectionProps = {
  value: string;
  onChange: (value: string) => void;
};

export function IncomingCreateNotesSection({
  value,
  onChange,
}: IncomingCreateNotesSectionProps) {
  return (
    <SectionContainer label="Izoh" labelTone="title">
      <Textarea
        label="Izoh"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={3}
        placeholder="Qo'shimcha izoh kiriting..."
      />
    </SectionContainer>
  );
}
