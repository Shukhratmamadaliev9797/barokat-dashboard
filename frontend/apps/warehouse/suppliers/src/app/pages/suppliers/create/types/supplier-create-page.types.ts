export type SupplierCreateFormState = {
  name: string;
  telephone: string;
  telephone2: string;
  term: string;
  address: string;
};

export type SupplierCreateController = {
  isEditMode: boolean;
  loadingInitial: boolean;
  loadError: string | null;
  submitting: boolean;
  form: SupplierCreateFormState;
  setName: (value: string) => void;
  setTelephone: (value: string) => void;
  setTelephone2: (value: string) => void;
  setTerm: (value: string) => void;
  setAddress: (value: string) => void;
  submit: () => Promise<void>;
  retryLoad: () => Promise<void>;
  cancel: () => void;
  openSuppliers: () => void;
};
