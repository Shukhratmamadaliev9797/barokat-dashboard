import { HomeIcon, DashboardIcon, UsersIcon } from '@frontend-nx2/ui';
function BoxIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {' '}
      <path d="M3 7l9-4 9 4-9 4z" /> <path d="M3 7v10l9 4 9-4V7" />{' '}
      <path d="M12 11v10" />{' '}
    </svg>
  );
}
function CartIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {' '}
      <circle cx="9" cy="20" r="1.5" /> <circle cx="18" cy="20" r="1.5" />{' '}
      <path d="M3 4h2l2.4 11h11.6l2-8H7" />{' '}
    </svg>
  );
}
function ReportIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {' '}
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />{' '}
      <path d="M14 2v6h6" /> <path d="M8 13h8" /> <path d="M8 17h5" />{' '}
    </svg>
  );
}
export const menuGroupConfig = [
  {
    labelKey: 'Menu',
    items: [
      {
        titleKey: 'Dashboard',
        url: '/dashboard',
        icon: <HomeIcon size={20} />,
      },
      {
        titleKey: 'POS',
        url: '/pos',
        icon: <CartIcon size={20} />,
        items: [
          { titleKey: 'Savdo oynasi', url: '/pos/sales-window' },
          { titleKey: 'Savdolar tarixi', url: '/pos/sales-history' },
          {
            titleKey: 'Qaytarilgan savdolar tarixi',
            url: '/pos/customer-returns',
          },
        ],
      },
      {
        titleKey: 'Asosiy Ombor',
        url: '/main-warehouse/inventory',
        icon: <BoxIcon size={20} />,
        items: [
          { titleKey: 'Kitoblar', url: '/main-warehouse/inventory' },
          { titleKey: 'Tovarlar', url: '/main-warehouse/products' },
          { titleKey: 'Mualliflar', url: '/main-warehouse/authors' },
          { titleKey: 'Nashriyotlar', url: '/main-warehouse/publishers' },
          { titleKey: "Bo'limlar", url: '/main-warehouse/categories' },
        ],
      },
      {
        titleKey: 'Filliallar',
        url: '/main-warehouse/branches/info',
        icon: <DashboardIcon size={20} />,
        items: [
          { titleKey: 'Filliallar', url: '/main-warehouse/branches/info' },
          {
            titleKey: 'Fillial inventari',
            url: '/main-warehouse/branches/inventory',
          },
          { titleKey: 'Tovar sotish', url: '/main-warehouse/branches/orders' },
          {
            titleKey: "Tovar o'tkazish",
            url: '/main-warehouse/branches/transfers',
          },
          { titleKey: "Fillial to'lovi", url: '/main-warehouse/branches/payments' },
        ],
      },
      {
        titleKey: "Onlayn Do'kon",
        url: '/online-shop/orders',
        icon: <CartIcon size={20} />,
        items: [
          { titleKey: 'Buyurtmalar', url: '/online-shop/orders' },
          { titleKey: 'Foydalanuvchilar', url: '/online-shop/users' },
          { titleKey: 'Kolleksiyalar', url: '/main-warehouse/collections' },
          { titleKey: "Qo'shimcha so'rovlar", url: '/online-shop/extra-requests' },
          { titleKey: "Qaytarish so'rovlari", url: '/online-shop/refunds' },
          { titleKey: 'Sharhlar', url: '/online-shop/comments' },
          { titleKey: 'Chegirmalar', url: '/online-shop/discounts' },
          { titleKey: 'Promokodlar', url: '/online-shop/coupons' },
          { titleKey: 'Sozlamalar', url: '/online-shop/settings' },
        ],
      },
      {
        titleKey: 'Taminotchilar',
        url: '/suppliers',
        icon: <UsersIcon size={20} />,
        items: [
          {
            titleKey: 'Taminotchilar',
            url: '/suppliers',
            activeExcludePrefixes: [
              '/suppliers/incoming',
              '/suppliers/discounts',
              '/suppliers/returns',
              '/suppliers/akt-sverka',
              '/suppliers/payments',
              '/suppliers/payments-in',
              '/suppliers/payments-out',
            ],
          },
          { titleKey: 'Kirimlar', url: '/suppliers/incoming' },
          {
            titleKey: 'Taminotchidan chegirma olish',
            url: '/suppliers/discounts',
          },
          {
            titleKey: 'Taminotchiga tovar qaytarish',
            url: '/suppliers/returns',
          },
          { titleKey: "Taminotchi to'lovi", url: '/suppliers/payments-in' },
          { titleKey: "Taminotchiga to'lov", url: '/suppliers/payments-out' },
        ],
      },
      {
        titleKey: 'Xaridorlar',
        url: '/clients/clients',
        icon: <UsersIcon size={20} />,
        items: [
          { titleKey: 'Xaridorlar', url: '/clients/clients' },
          {
            titleKey: "Xaridor qo'shimcha qarzi",
            url: '/clients/customer-refunds',
          },
          {
            titleKey: "Xaridor to'lovi (+)",
            url: '/clients/customer-payments',
          },
        ],
      },
      {
        titleKey: 'Tekshiruv',
        url: '/main-warehouse/inspection/inventory',
        icon: <ReportIcon size={20} />,
        items: [
          {
            titleKey: 'Inventarizatsiya',
            url: '/main-warehouse/inspection/inventory',
          },
          {
            titleKey: 'Kassa kirim-chiqim',
            url: '/main-warehouse/inspection/payments/cash-flow',
          },
        ],
      },
      {
        titleKey: 'Xisobotlar',
        url: '/clients/customer-akt-sverka',
        icon: <ReportIcon size={20} />,
        items: [
          {
            titleKey: 'Xaridor akt-sverkasi',
            url: '/clients/customer-akt-sverka',
          },
          { titleKey: 'Taminotchi akt-sverkasi', url: '/suppliers/akt-sverka' },
          {
            titleKey: 'Fillial akt-sverkasi',
            url: '/main-warehouse/reports/branch-akt-sverka',
          },
          {
            titleKey: 'Mahsulot akt-sverkasi',
            url: '/main-warehouse/product-akt-sverka',
          },
          {
            titleKey: 'Hodim akt-sverkasi',
            url: '/main-warehouse/reports/worker-akt-sverka',
          },
          {
            titleKey: 'Mahsulotlar aylanmasi',
            url: '/main-warehouse/product-turnover',
          },
          {
            titleKey: "Mahsulot qoldig'i",
            url: '/main-warehouse/reports/inventory',
          },
          {
            titleKey: "Mahsulotlar ro'yhati",
            url: '/main-warehouse/reports/products-list',
          },
          {
            titleKey: "Ta'minotchi tovar aylanmasi",
            url: '/main-warehouse/reports/supplier-product-turnover',
          },
          {
            titleKey: 'Xaridor oboroti',
            url: '/clients/customer-turnover',
          },
          {
            titleKey: "O'tkazma foydasi",
            url: '/main-warehouse/reports/transfer-profit',
          },
          {
            titleKey: 'Sof foyda',
            url: '/main-warehouse/reports/net-profit',
          },
          {
            titleKey: 'Savdo reestir',
            url: '/main-warehouse/reports/sales-register',
          },
          {
            titleKey: 'Kassa kitobi',
            url: '/main-warehouse/reports/cashbook',
          },
          {
            titleKey: 'Kassa kirim-chiqim',
            url: '/main-warehouse/reports/cash-flow',
          },
        ],
      },
      {
        titleKey: 'Hodimlar',
        url: '/workers/users',
        icon: <UsersIcon size={20} />,
        items: [
          { titleKey: 'Hodimlar', url: '/workers/users' },
          { titleKey: "Hodimga to'lov", url: '/workers/advance-payment' },
          { titleKey: 'Hodim rollari', url: '/workers/roles' },
        ],
      },
      {
        titleKey: 'Umumiy',
        url: '/core-settings/exchange-rates',
        icon: <DashboardIcon size={20} />,
        items: [
          { titleKey: 'Valyuta kursi', url: '/core-settings/exchange-rates' },
          { titleKey: 'Chek shabloni', url: '/core-settings/check-template' },
        ],
      },
    ],
  },
];
export const warehouseMenuGroupConfig = menuGroupConfig;
export const branchMenuGroupConfig = [
  {
    labelKey: 'Menu',
    items: [
      {
        titleKey: 'Dashboard',
        url: '/branch',
        icon: <HomeIcon size={20} />,
      },
      {
        titleKey: 'Inventar',
        url: '/branch/inventory',
        icon: <BoxIcon size={20} />,
      },
      {
        titleKey: 'POS',
        url: '/branch/pos',
        icon: <CartIcon size={20} />,
        items: [
          {
            titleKey: 'Savdo oynasi',
            url: '/branch/pos/sales-window',
          },
          { titleKey: 'Savdolar tarixi', url: '/branch/pos/sales-history' },
          {
            titleKey: 'Qaytarilgan savdolar tarixi',
            url: '/branch/pos/customer-returns',
          },
        ],
      },
      {
        titleKey: "O'tkazmalar",
        url: '/branch/requests',
        icon: <DashboardIcon size={20} />,
        items: [
          {
            titleKey: "So'rovlar",
            url: '/branch/requests',
          },
        ],
      },
      {
        titleKey: 'Tekshiruv',
        url: '/branch/inspection/inventory',
        icon: <ReportIcon size={20} />,
        items: [
          {
            titleKey: 'Inventarizatsiya',
            url: '/branch/inspection/inventory',
          },
        ],
      },
    ],
  },
];

export const pagePermissions: Record<
  string,
  { method: string; path: string } | null
> = {
  '/': { method: 'GET', path: '/app/access' },
  '/dashboard': { method: 'GET', path: '/app/access' },
  '/main-warehouse': { method: 'GET', path: '/app/access' },
  '/layout-demo': { method: 'GET', path: '/app/access' },
};
export const LogoIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {' '}
    <path d="M3 10l9-5 9 5v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />{' '}
    <path d="M9 22V12h6v10" /> <path d="M3 10h18" />{' '}
  </svg>
);
