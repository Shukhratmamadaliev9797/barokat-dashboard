import {
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  PageHeader,
  useToast,
} from '@frontend-nx2/ui';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { OnlineShopUserModal } from './components/online-shop-user-modal';
import { OnlineShopUserStoreUserModal } from './components/online-shop-user-store-user-modal';
import { OnlineShopUsersFilters } from './components/online-shop-users-filters';
import { OnlineShopUsersHeaderIcon } from './components/online-shop-users-header-icon';
import { OnlineShopUsersTable } from './components/online-shop-users-table';
import {
  onlineShopUsersCardStyle,
  onlineShopUsersInputStyle,
  onlineShopUsersModalStyle,
  onlineShopUsersOverlayStyle,
} from './constants/online-shop-users.styles';
import { useOnlineShopUsersPage } from './hooks/use-online-shop-users-page';
import { useOnlineShopUsersToastActions } from './hooks/use-online-shop-users-toast-actions';
import type { OnlineShopUserRow } from './types/online-shop-users.types';

export function OnlineShopUsersPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const state = useOnlineShopUsersPage();
  const usersPath = location.pathname.startsWith('/main-warehouse/online-shop')
    ? '/main-warehouse/online-shop/users'
    : '/online-shop/users';
  const [storeUserModalUser, setStoreUserModalUser] =
    useState<OnlineShopUserRow | null>(null);

  const {
    handleSaveStoreUserFromAction,
    handleCreateUserSubmit,
  } = useOnlineShopUsersToastActions({
    toast,
    state,
    setStoreUserModalUser,
  });

  if (state.loading) {
    return <GlobalLoadingState rows={2} />;
  }

  if (state.loadError) {
    const isNetworkError = /fetch|network|connection|timeout/i.test(state.loadError);
    if (isNetworkError) {
      return <GlobalNetworkErrorState onRetry={state.retryLoad} retryLabel="Qayta urinish" />;
    }
    return (
      <GlobalErrorState
        description={state.loadError}
        onRetry={state.retryLoad}
        retryLabel="Qayta urinish"
      />
    );
  }

  return (
    <section className="space-y-4">
      <PageHeader
        title="Foydalanuvchilar"
        description="Onlayn do'kon foydalanuvchilari ro'yxati va ularga tegishli ma'lumotlarni boshqaring."
        breadcrumbItems={[
          { label: "Onlayn do'kon", onClick: () => navigate(usersPath) },
          { label: 'Foydalanuvchilar' },
        ]}
        icon={<OnlineShopUsersHeaderIcon />}
      />

      <OnlineShopUsersFilters
        query={state.query}
        region={state.region}
        district={state.district}
        regionOptions={state.regionOptions}
        districtOptions={state.districtOptions}
        onQueryChange={state.setQuery}
        onRegionChange={state.updateRegion}
        onDistrictChange={state.setDistrict}
        onReset={() => {
          state.setQuery('');
          state.updateRegion('');
          state.setDistrict('');
        }}
      />

      <OnlineShopUsersTable
        users={state.filteredUsers}
        cardStyle={onlineShopUsersCardStyle}
        onRowClick={(row) => navigate(`${usersPath}/${row.id}`)}
        onSetPermanentUser={setStoreUserModalUser}
      />

      <OnlineShopUserModal
        isOpen={state.isModalOpen}
        form={state.form}
        overlayStyle={onlineShopUsersOverlayStyle}
        modalStyle={onlineShopUsersModalStyle}
        inputStyle={onlineShopUsersInputStyle}
        onClose={state.closeModal}
        onSubmit={(event) => {
          void handleCreateUserSubmit(event);
        }}
        onUpdateField={state.updateField}
      />

      <OnlineShopUserStoreUserModal
        user={storeUserModalUser}
        onSave={handleSaveStoreUserFromAction}
        onClose={() => setStoreUserModalUser(null)}
      />
    </section>
  );
}
