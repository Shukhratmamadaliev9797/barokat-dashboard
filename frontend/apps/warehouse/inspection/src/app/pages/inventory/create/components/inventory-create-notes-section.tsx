import { FormProvider, type UseFormReturn } from 'react-hook-form';
import { SectionContainer, TextareaInput } from '@frontend-nx2/ui';

type NotesForm = { notes: string };

type Props = {
  notesForm: UseFormReturn<NotesForm>;
};

export function InventoryCreateNotesSection({ notesForm }: Props) {
  return (
    <SectionContainer label="Izoh">
      <FormProvider {...notesForm}>
        <TextareaInput
          name="notes"
          placeholder="Inventarizatsiya bo'yicha izoh"
          autoResize
        />
      </FormProvider>
    </SectionContainer>
  );
}
