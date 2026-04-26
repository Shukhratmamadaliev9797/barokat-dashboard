import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { INITIAL_FORM } from '../data/online-shop-users.data';
import type {
  OnlineShopUserRow,
  UserFormState,
} from '../types/online-shop-users.types';
import {
  createOnlineShopUser,
  fetchOnlineShopUsers,
  updateOnlineShopUserStore,
} from '../services/online-shop-users.api';

export function useOnlineShopUsersPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState<UserFormState>(INITIAL_FORM);
  const [users, setUsers] = useState<OnlineShopUserRow[]>([]);
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('');
  const [district, setDistrict] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setLoadError(null);

    try {
      const mapped = await fetchOnlineShopUsers();
      setUsers(mapped);
    } catch (err) {
      console.error('OnlineShopUsersPage: failed to fetch users', err);
      setUsers([]);
      setLoadError("Foydalanuvchilar ro'yxatini yuklab bo'lmadi");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  const openModal = () => {
    setForm(INITIAL_FORM);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setForm(INITIAL_FORM);
  };

  const updateField = <K extends keyof UserFormState>(
    key: K,
    value: UserFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    await createOnlineShopUser(form);
    closeModal();
    await loadUsers();
  };

  const updateUserStoreUser = useCallback(
    async (
      id: number,
      storeUser: boolean,
    ): Promise<OnlineShopUserRow | null> => {
      try {
        const mapped = await updateOnlineShopUserStore(id, storeUser);
        setUsers((prev) =>
          prev.map((row) => (row.id === mapped.id ? mapped : row)),
        );
        return mapped;
      } catch (err) {
        console.error(
          'OnlineShopUsersPage: failed to update store user status',
          err,
        );
        return null;
      }
    },
    [],
  );

  const regionOptions = useMemo(
    () =>
      Array.from(
        new Set(
          users
            .map((row) => row.region.trim())
            .filter((value) => value && value !== '-'),
        ),
      ).sort((a, b) => a.localeCompare(b, 'uz')),
    [users],
  );

  const districtOptions = useMemo(() => {
    const sourceRows = region
      ? users.filter((row) => row.region.trim() === region)
      : users;
    return Array.from(
      new Set(
        sourceRows
          .map((row) => row.district.trim())
          .filter((value) => value && value !== '-'),
      ),
    ).sort((a, b) => a.localeCompare(b, 'uz'));
  }, [region, users]);

  const filteredUsers = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('uz-UZ');

    return users.filter((row) => {
      if (region && row.region.trim() !== region) return false;
      if (district && row.district.trim() !== district) return false;

      if (normalizedQuery) {
        const byQuery =
          row.code.toLocaleLowerCase('uz-UZ').includes(normalizedQuery) ||
          row.name.toLocaleLowerCase('uz-UZ').includes(normalizedQuery) ||
          row.phone.toLocaleLowerCase('uz-UZ').includes(normalizedQuery);
        if (!byQuery) return false;
      }

      return true;
    });
  }, [district, query, region, users]);

  const updateRegion = (value: string) => {
    setRegion(value);
    setDistrict('');
  };

  return {
    isModalOpen,
    form,
    query,
    region,
    district,
    regionOptions,
    districtOptions,
    filteredUsers,
    loading,
    loadError,
    openModal,
    closeModal,
    setQuery,
    updateRegion,
    setDistrict,
    updateField,
    handleSubmit,
    updateUserStoreUser,
    retryLoad: loadUsers,
  };
}
