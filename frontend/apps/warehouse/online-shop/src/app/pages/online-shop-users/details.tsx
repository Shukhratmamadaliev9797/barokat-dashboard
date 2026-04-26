import {
  BackButton,
  GlobalErrorState,
  GlobalLoadingState,
  GlobalNetworkErrorState,
  InfoListTable,
  PageHeader,
  SectionContainer,
  Typography,
} from '@frontend-nx2/ui';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { fetchOnlineOrders } from '../online-orders/services/online-orders.api';
import type { OnlineOrderRow } from '../online-orders/types/online-orders.types';
import { buildOnlineShopUserOrderColumns } from './components/online-shop-user-orders-table-columns';
import { onlineShopUsersInputStyle } from './constants/online-shop-users.styles';
import { fetchOnlineShopUsers } from './services/online-shop-users.api';
import type { OnlineShopUserRow } from './types/online-shop-users.types';
import { formatUsersDate } from './utils/online-shop-users.utils';

export function OnlineShopUserDetailsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams<{ id: string }>();

  const usersPath = location.pathname.startsWith('/main-warehouse/online-shop')
    ? '/main-warehouse/online-shop/users'
    : '/online-shop/users';
  const ordersPath = location.pathname.startsWith('/main-warehouse/online-shop')
    ? '/main-warehouse/buyurtmalar'
    : '/online-shop/orders';

  const userId = useMemo(() => {
    const parsed = Number(id);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
  }, [id]);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [user, setUser] = useState<OnlineShopUserRow | null>(null);
  const [userOrders, setUserOrders] = useState<OnlineOrderRow[]>([]);

  const loadUser = useCallback(async () => {
    if (!userId) {
      setLoadError('Foydalanuvchi topilmadi');
      setLoading(false);
      return;
    }

    setLoading(true);
    setLoadError(null);
    setUserOrders([]);
    try {
      const [users, orders] = await Promise.all([
        fetchOnlineShopUsers(),
        fetchOnlineOrders(),
      ]);
      const matched = users.find((row) => row.id === userId) ?? null;
      if (!matched) {
        setLoadError('Foydalanuvchi topilmadi');
        setUser(null);
        return;
      }

      setUser(matched);
      setUserOrders(
        orders.filter(
          (row) =>
            Number.isInteger(row.clientId) &&
            Number(row.clientId) > 0 &&
            Number(row.clientId) === userId,
        ),
      );
    } catch (error) {
      console.error('OnlineShopUserDetailsPage: failed to fetch user details', error);
      setUser(null);
      setUserOrders([]);
      setLoadError("Foydalanuvchi ma'lumotlarini yuklab bo'lmadi");
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    void loadUser();
  }, [loadUser]);

  const orderIndexMap = useMemo(
    () => new Map(userOrders.map((row, index) => [row.id, index + 1])),
    [userOrders],
  );
  const orderColumns = useMemo(
    () => buildOnlineShopUserOrderColumns(orderIndexMap),
    [orderIndexMap],
  );

  if (loading) return <GlobalLoadingState rows={2} />;

  if (loadError) {
    const isNetworkError = /fetch|network|connection|timeout/i.test(loadError);
    if (isNetworkError) {
      return <GlobalNetworkErrorState onRetry={() => void loadUser()} retryLabel="Qayta urinish" />;
    }
    return (
      <GlobalErrorState
        description={loadError}
        onRetry={() => void loadUser()}
        retryLabel="Qayta urinish"
      />
    );
  }

  if (!user) {
    return (
      <GlobalErrorState
        description="Foydalanuvchi topilmadi"
        onRetry={() => void loadUser()}
        retryLabel="Qayta urinish"
      />
    );
  }

  const pageTitle = "Foydalanuvchi tafsilotlari";

  return (
    <section className="space-y-5">
      <PageHeader
        title={pageTitle}
        description="Foydalanuvchi tafsilotlari"
        breadcrumbItems={[
          { label: "Onlayn do'kon", onClick: () => navigate(usersPath) },
          { label: 'Foydalanuvchilar', onClick: () => navigate(usersPath) },
          { label: pageTitle },
        ]}
        action={<BackButton onClick={() => navigate(usersPath)} />}
      />

      <SectionContainer label="Asosiy ma'lumotlar">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <InfoCard title="F.I.Sh" value={user.name} className="md:col-span-2" />
          <InfoCard title="Telefon raqam" value={user.phone} />
          <InfoCard title="Ro'yxatdan o'tgan sana" value={formatUsersDate(user.registeredAt)} />
          <InfoCard title="Elektron pochta" value={user.email} className="md:col-span-2" />
          <InfoCard title="Viloyat" value={user.region} />
          <InfoCard title="Tuman" value={user.district} />
          <InfoCard title="Narx turi" value={user.storeUser ? 'ulgurji' : 'chakana'} />
          <InfoCard title="Doimiy foydalanuvchi" value={user.storeUser ? 'Ha' : "Yo'q"} />
        </div>
      </SectionContainer>

      <div className="space-y-2">
        <Typography variant="label" tone="title">
          {t("Buyurtmalar ro'yxati")}
        </Typography>
        <InfoListTable
          columns={orderColumns}
          rows={userOrders}
          rowKey={(row) => row.id}
          pageSize={10}
          usePagination
          emptyLabel="Ushbu foydalanuvchi uchun buyurtmalar topilmadi."
          onRowClick={(row) => navigate(`${ordersPath}/${row.id}`)}
        />
      </div>
    </section>
  );
}

function InfoCard({
  title,
  value,
  className,
}: {
  title: string;
  value: string;
  className?: string;
}) {
  return (
    <div
      className={`space-y-1 rounded-lg border p-3 ${className ?? ''}`.trim()}
      style={onlineShopUsersInputStyle}
    >
      <Typography variant="caption" tone="muted">
        {title}
      </Typography>
      <Typography variant="label" tone="title">
        {value || '-'}
      </Typography>
    </div>
  );
}
