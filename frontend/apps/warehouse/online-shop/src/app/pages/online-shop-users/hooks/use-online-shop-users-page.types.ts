import type { OnlineShopUserRow, UserFormState } from '../types/online-shop-users.types';

export type ReturnTypeUseOnlineShopUsersPage = {
  isModalOpen: boolean;
  form: UserFormState;
  query: string;
  region: string;
  district: string;
  regionOptions: string[];
  districtOptions: string[];
  filteredUsers: OnlineShopUserRow[];
  loading: boolean;
  loadError: string | null;
  openModal: () => void;
  closeModal: () => void;
  setQuery: (value: string) => void;
  updateRegion: (value: string) => void;
  setDistrict: (value: string) => void;
  updateField: <K extends keyof UserFormState>(
    key: K,
    value: UserFormState[K],
  ) => void;
  handleSubmit: () => Promise<void>;
  updateUserStoreUser: (
    id: number,
    storeUser: boolean,
  ) => Promise<OnlineShopUserRow | null>;
  retryLoad: () => Promise<void>;
};
