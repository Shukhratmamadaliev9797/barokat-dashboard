import { useCallback, type Dispatch, type FormEvent, type SetStateAction } from 'react';
import type { ReturnTypeUseOnlineShopUsersPage } from './use-online-shop-users-page.types';
import type { OnlineShopUserRow } from '../types/online-shop-users.types';

type ToastApi = {
  promise: <T>(
    promiseOrFactory: Promise<T> | (() => Promise<T>),
    labels: { loading: string; success: string; error: string },
  ) => Promise<T>;
};

type Params = {
  toast: ToastApi;
  state: ReturnTypeUseOnlineShopUsersPage;
  setStoreUserModalUser: Dispatch<SetStateAction<OnlineShopUserRow | null>>;
};

export function useOnlineShopUsersToastActions({
  toast,
  state,
  setStoreUserModalUser,
}: Params) {
  const handleSaveStoreUserFromAction = useCallback(
    async (id: number, storeUser: boolean): Promise<boolean> => {
      try {
        const updated = await toast.promise(
          (async () => {
            const result = await state.updateUserStoreUser(id, storeUser);
            if (!result) throw new Error('update_failed');
            return result;
          })(),
          {
            loading: "Doimiy foydalanuvchi holati yangilanmoqda...",
            success: "Doimiy foydalanuvchi holati saqlandi.",
            error: "Doimiy foydalanuvchi holatini yangilab bo'lmadi.",
          },
        );
        setStoreUserModalUser(updated);
        return true;
      } catch {
        return false;
      }
    },
    [setStoreUserModalUser, state, toast],
  );

  const handleCreateUserSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      await toast.promise(
        async () => {
          await state.handleSubmit();
        },
        {
          loading: 'Foydalanuvchi saqlanmoqda...',
          success: "Foydalanuvchi muvaffaqiyatli saqlandi.",
          error: "Foydalanuvchini saqlab bo'lmadi.",
        },
      );
    },
    [state, toast],
  );

  return {
    handleSaveStoreUserFromAction,
    handleCreateUserSubmit,
  };
}
