import { Navigate, Route, Routes } from 'react-router-dom';
import { ToastContainer } from '@frontend-nx2/ui';
import { OnlineOrdersPage } from './pages/online-orders';
import { OnlineOrderDetailsPage } from './pages/online-order-details';
import { OnlineShopUsersPage } from './pages/online-shop-users';
import { OnlineShopUserDetailsPage } from './pages/online-shop-users/details';
import { ExtraRequestsPage } from './pages/extra-requests';
import { OnlineCommentsPage } from './pages/online-comments';
import { OnlineRefundsPage } from './pages/online-refunds';
import { OnlineAktSverkaPage } from './pages/online-akt-sverka';
import { OnlineSettingsPage } from './pages/online-settings';
import { OnlineDiscountsPage } from './pages/online-discounts';
import { OnlineDiscountsCreatePage } from './pages/online-discounts/create';
import { OnlineDiscountsDetailPage } from './pages/online-discounts/details';
import { OnlineDiscountsEditPage } from './pages/online-discounts/edit';
import { OnlineCouponsPage } from './pages/online-coupons';
import { OnlineCouponsCreatePage } from './pages/online-coupons/create';
import { OnlineCouponsDetailPage } from './pages/online-coupons/details';
import { OnlineCouponsEditPage } from './pages/online-coupons/edit';

export function App() {
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path="orders" element={<OnlineOrdersPage />} />
        <Route
          path="orders/yangi"
          element={<Navigate to="/online-shop/orders" replace />}
        />
        <Route path="orders/:orderId" element={<OnlineOrderDetailsPage />} />
        <Route path="orders/:orderId/*" element={<OnlineOrderDetailsPage />} />
        <Route path="users" element={<OnlineShopUsersPage />} />
        <Route path="users/:id" element={<OnlineShopUserDetailsPage />} />
        <Route path="extra-requests" element={<ExtraRequestsPage />} />
        <Route path="refunds" element={<OnlineRefundsPage />} />
        <Route path="akt-sverka" element={<OnlineAktSverkaPage />} />
        <Route path="akt-sverka/:clientId" element={<OnlineAktSverkaPage />} />
        <Route path="settings" element={<OnlineSettingsPage />} />
        <Route path="discounts" element={<OnlineDiscountsPage />} />
        <Route path="discounts/create" element={<OnlineDiscountsCreatePage />} />
        <Route path="discounts/:discountId/edit" element={<OnlineDiscountsEditPage />} />
        <Route path="discounts/:discountId" element={<OnlineDiscountsDetailPage />} />
        <Route path="coupons" element={<OnlineCouponsPage />} />
        <Route path="coupons/create" element={<OnlineCouponsCreatePage />} />
        <Route path="coupons/:couponId/edit" element={<OnlineCouponsEditPage />} />
        <Route path="coupons/:couponId" element={<OnlineCouponsDetailPage />} />
        <Route
          path="refunds/:refundId/orders/:orderId"
          element={<OnlineOrderDetailsPage />}
        />
        <Route path="comments" element={<OnlineCommentsPage />} />
        <Route path="/online-shop/orders" element={<OnlineOrdersPage />} />
        <Route
          path="/online-shop/orders/yangi"
          element={<Navigate to="/online-shop/orders" replace />}
        />
        <Route
          path="/online-shop/orders/:orderId"
          element={<OnlineOrderDetailsPage />}
        />
        <Route
          path="/online-shop/orders/:orderId/*"
          element={<OnlineOrderDetailsPage />}
        />
        <Route path="/online-shop/users" element={<OnlineShopUsersPage />} />
        <Route path="/online-shop/users/:id" element={<OnlineShopUserDetailsPage />} />
        <Route
          path="/online-shop/extra-requests"
          element={<ExtraRequestsPage />}
        />
        <Route path="/online-shop/refunds" element={<OnlineRefundsPage />} />
        <Route path="/online-shop/akt-sverka" element={<OnlineAktSverkaPage />} />
        <Route
          path="/online-shop/akt-sverka/:clientId"
          element={<OnlineAktSverkaPage />}
        />
        <Route
          path="/online-shop/refunds/:refundId/orders/:orderId"
          element={<OnlineOrderDetailsPage />}
        />
        <Route path="/online-shop/comments" element={<OnlineCommentsPage />} />
        <Route path="/online-shop/settings" element={<OnlineSettingsPage />} />
        <Route path="/online-shop/discounts" element={<OnlineDiscountsPage />} />
        <Route path="/online-shop/discounts/create" element={<OnlineDiscountsCreatePage />} />
        <Route
          path="/online-shop/discounts/:discountId/edit"
          element={<OnlineDiscountsEditPage />}
        />
        <Route
          path="/online-shop/discounts/:discountId"
          element={<OnlineDiscountsDetailPage />}
        />
        <Route path="/online-shop/coupons" element={<OnlineCouponsPage />} />
        <Route
          path="/online-shop/coupons/create"
          element={<OnlineCouponsCreatePage />}
        />
        <Route
          path="/online-shop/coupons/:couponId/edit"
          element={<OnlineCouponsEditPage />}
        />
        <Route
          path="/online-shop/coupons/:couponId"
          element={<OnlineCouponsDetailPage />}
        />
        <Route
          path="/main-warehouse/buyurtmalar"
          element={<OnlineOrdersPage />}
        />
        <Route
          path="/main-warehouse/buyurtmalar/yangi"
          element={<Navigate to="/online-shop/orders" replace />}
        />
        <Route
          path="/main-warehouse/buyurtmalar/:orderId"
          element={<OnlineOrderDetailsPage />}
        />
        <Route
          path="/main-warehouse/buyurtmalar/:orderId/*"
          element={<OnlineOrderDetailsPage />}
        />
        <Route
          path="/main-warehouse/online-shop/users"
          element={<OnlineShopUsersPage />}
        />
        <Route
          path="/main-warehouse/online-shop/users/:id"
          element={<OnlineShopUserDetailsPage />}
        />
        <Route
          path="/main-warehouse/online-shop/extra-requests"
          element={<ExtraRequestsPage />}
        />
        <Route
          path="/main-warehouse/online-shop/refunds"
          element={<OnlineRefundsPage />}
        />
        <Route
          path="/main-warehouse/online-shop/akt-sverka"
          element={<OnlineAktSverkaPage />}
        />
        <Route
          path="/main-warehouse/online-shop/akt-sverka/:clientId"
          element={<OnlineAktSverkaPage />}
        />
        <Route
          path="/main-warehouse/reports/online-akt-sverka"
          element={<OnlineAktSverkaPage />}
        />
        <Route
          path="/main-warehouse/reports/online-akt-sverka/*"
          element={<OnlineAktSverkaPage />}
        />
        <Route
          path="/main-warehouse/reports/online-akt-sverka/:clientId"
          element={<OnlineAktSverkaPage />}
        />
        <Route
          path="/main-warehouse/online-shop/refunds/:refundId/orders/:orderId"
          element={<OnlineOrderDetailsPage />}
        />
        <Route
          path="/main-warehouse/online-shop/comments"
          element={<OnlineCommentsPage />}
        />
        <Route
          path="/main-warehouse/online-shop/discounts"
          element={<OnlineDiscountsPage />}
        />
        <Route
          path="/main-warehouse/online-shop/discounts/create"
          element={<OnlineDiscountsCreatePage />}
        />
        <Route
          path="/main-warehouse/online-shop/discounts/:discountId/edit"
          element={<OnlineDiscountsEditPage />}
        />
        <Route
          path="/main-warehouse/online-shop/discounts/:discountId"
          element={<OnlineDiscountsDetailPage />}
        />
        <Route
          path="/main-warehouse/online-shop/coupons"
          element={<OnlineCouponsPage />}
        />
        <Route
          path="/main-warehouse/online-shop/coupons/create"
          element={<OnlineCouponsCreatePage />}
        />
        <Route
          path="/main-warehouse/online-shop/coupons/:couponId/edit"
          element={<OnlineCouponsEditPage />}
        />
        <Route
          path="/main-warehouse/online-shop/coupons/:couponId"
          element={<OnlineCouponsDetailPage />}
        />
        <Route
          path="/main-warehouse/online-shop/settings"
          element={<OnlineSettingsPage />}
        />
        <Route
          path="*"
          element={<Navigate to="/online-shop/orders" replace />}
        />
      </Routes>
    </>
  );
}

export default App;
