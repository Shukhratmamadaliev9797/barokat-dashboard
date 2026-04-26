import { BackButton, DeleteIcon, EditIcon, FilterSelect, IconOutlineButton, PasswordInput, SearchSelectInput, SectionContainer, Typography, formatUzPhoneInput } from '@frontend-nx2/ui';
import { FormProvider } from 'react-hook-form';
import { BranchesPageHeader } from '../../../../components/branches-page-header';
import { useBranchWorkerForm } from '../hooks/use-branch-worker-form';

export function BranchesWorkersFormPage() {
  const state = useBranchWorkerForm();

  return (
    <section className="space-y-4">
      <BranchesPageHeader
        title={state.isEditMode ? 'Fillial hodimini tahrirlash' : 'Fillial hodimi yaratish'}
        description={
          state.isEditMode
            ? "Fillial hodimi ma'lumotlarini yangilang."
            : "Yangi fillial hodimi uchun akkaunt ma'lumotlarini kiriting."
        }
        icon={
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        }
        action={<BackButton onClick={state.goBack} />}
      />

      <FormProvider {...state.formMethods}>
        <form className="space-y-4" onSubmit={(event) => void state.submit(event)}>
          <SectionContainer label="Asosiy ma'lumotlar" containerClassName="p-4">
            <div className="grid gap-4 md:grid-cols-2">
              <SearchSelectInput name="name" label="Ism" required errorText={state.nameError} value={state.nameValue} onChange={state.setNameValue} />
              <SearchSelectInput name="surname" label="Familiya" required errorText={state.surnameError} value={state.surnameValue} onChange={state.setSurnameValue} />
            </div>

            <div className="grid gap-4 md:grid-cols-2 md:items-end">
              <SearchSelectInput
                name="phoneNumber"
                label="Telefon"
                required
                errorText={state.phoneError}
                value={state.phoneNumberValue}
                onChange={(value) => state.setPhoneNumberValue(formatUzPhoneInput(value))}
                placeholder="+998 90 123 45 67"
              />

              <div className="space-y-1">
                <FilterSelect
                  label="Fillial"
                  required
                  value={state.selectedBranchId ? String(state.selectedBranchId) : ''}
                  onChange={(value: string) => state.setSelectedBranchId(Number(value || 0))}
                  options={state.branches.map((item) => ({ value: String(item.id), label: item.name }))}
                />
                {state.branchError ? (
                  <Typography variant="caption" tone="warning">
                    {state.branchError}
                  </Typography>
                ) : null}
              </div>
            </div>
          </SectionContainer>

          <SectionContainer label="Akkaunt ma'lumotlari" containerClassName="p-4">
            <div className="grid gap-4 md:grid-cols-2">
              <SearchSelectInput name="username" label="Login" required errorText={state.usernameError} value={state.usernameValue} onChange={state.setUsernameValue} />
              <PasswordInput name="password" label={state.isEditMode ? 'Yangi parol (ixtiyoriy)' : 'Parol'} required={!state.isEditMode} />
            </div>
          </SectionContainer>

          <div className="flex flex-wrap items-center justify-end gap-2">
            <IconOutlineButton
              type="button"
              label="Bekor qilish"
              size="sm"
              icon={<DeleteIcon size={16} />}
              iconColor="var(--color-red)"
              onClick={state.goBack}
            />
            <IconOutlineButton
              type="submit"
              label={state.submitting ? 'Saqlanmoqda...' : state.isEditMode ? 'Tahrirlashni saqlash' : 'Saqlash'}
              size="sm"
              icon={<EditIcon size={16} />}
              iconColor="var(--color-cyan-accent)"
              disabled={state.submitting}
            />
          </div>
        </form>
      </FormProvider>
    </section>
  );
}
