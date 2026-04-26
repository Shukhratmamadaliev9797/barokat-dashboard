# ROUTE_MAP (URL -> Page -> Linked Pages)

Generated: 2026-04-06 (Asia/Tashkent)  
Purpose: URL berganda tez topish (`route -> component -> bog'liq page`).

## Qoidalar
1. Avval aynan URL ni shu fayldan toping.
2. `Source` faylga kirib real route ni tekshiring.
3. `Linked pages` bo'limidan detail/create/edit o'tishlarni toping.

---

## Shell Host Routes (`frontend/apps/shell/src/app/routing/app-routes.tsx`)

- `/dashboard` -> `DashboardPage`
  - Linked pages: barcha microfrontend route lar
- `/main-warehouse/*` -> `MainWarehouseRemote`
  - Linked pages: `/main-warehouse/inventory`, `/main-warehouse/products`, `/main-warehouse/authors`, `/main-warehouse/categories`
- `/workers/*` -> `WorkersRemote`
  - Linked pages: `/workers/users`, `/workers/roles`, `/workers/advance-payment`
- `/suppliers/*` -> `SuppliersRemote`
  - Linked pages: `/suppliers`, `/suppliers/incoming`, `/suppliers/discounts`, `/suppliers/returns`, `/suppliers/payments-in`, `/suppliers/payments-out`
- `/clients/*` -> `ClientsRemote`
  - Linked pages: `/clients/clients`, `/clients/customer-payments`, `/clients/customer-refunds`, `/clients/customer-akt-sverka`, `/clients/customer-turnover`
- `/pos/*` -> `PosRemote` (branch-pos fallback bilan)
  - Linked pages: `/pos/sales-window`, `/pos/sales-history`, `/pos/customer-returns`
- `/online-shop/*` -> `OnlineShopRemote`
  - Linked pages: `/online-shop/orders`, `/online-shop/users`, `/online-shop/extra-requests`, `/online-shop/refunds`, `/online-shop/comments`
- `/main-warehouse/branches/*` -> `BranchesRemote`
  - Linked pages: `/main-warehouse/branches/info`, `/main-warehouse/branches/orders`, `/main-warehouse/branches/transfers`, `/main-warehouse/branches/payments`, `/main-warehouse/branches/workers`
- `/main-warehouse/inspection/*` -> `InspectionRemote`
  - Linked pages: `/main-warehouse/inspection/inventory`, `/main-warehouse/inspection/payments/cash-flow`
- `/core-settings/*` -> `CoreSettingsRemote/CoreSettingsLocalFallback`
  - Linked pages: `/core-settings/exchange-rates`, `/core-settings/check-template`

### Shell direct report pages
- `/main-warehouse/reports/cashbook` -> `CashbookPage`
- `/main-warehouse/reports/cash-flow` -> `ReportsCashFlowPage`
- `/main-warehouse/reports/cash-flow/new` -> `ReportsCashFlowCreatePage`
- `/main-warehouse/reports/cash-flow/:id/edit` -> `ReportsCashFlowCreatePage`
- `/main-warehouse/reports/inventory` -> `ReportsInventoryPage`
- `/main-warehouse/reports/products-list` -> `ReportsProductsListPage`
- `/main-warehouse/reports/sales-register` -> `ReportsSalesRegisterPage`
- `/main-warehouse/reports/supplier-product-turnover` -> `ReportsSupplierProductTurnoverPage`
- `/main-warehouse/reports/worker-akt-sverka` -> `WorkerAktSverkaPage`
- `/main-warehouse/reports/worker-akt-sverka/:id` -> `WorkerAktSverkaDetailPage`
- `/main-warehouse/reports/branch-akt-sverka` -> `BranchAktSverkaPage`
- `/main-warehouse/reports/branch-akt-sverka/:id` -> `BranchAktSverkaDetailPage`
- `/main-warehouse/reports/transfer-profit` -> `TransferProfitPage`
- `/main-warehouse/reports/net-profit` -> `NetProfitPage`

---

## Main Warehouse Remote (`frontend/apps/warehouse/main-warehouse/src/app/app.tsx`)

- `/main-warehouse/inventory` -> `InventoryPage`
  - Linked pages: `/main-warehouse/inventory/add-book`, `/main-warehouse/inventory/:id`, `/main-warehouse/inventory/:id/edit`, `/main-warehouse/inventory/:id/add-variant`
- `/main-warehouse/inventory/add-book` -> `InventoryAddBookPage`
- `/main-warehouse/inventory/:id` -> `InventoryDetailPage`
- `/main-warehouse/inventory/:id/edit` -> `InventoryEditPage`
- `/main-warehouse/inventory/:id/add-variant` -> `InventoryAddVariantPage`

- `/main-warehouse/products` -> `ProductsPage`
  - Linked pages: `/main-warehouse/products/create`, `/main-warehouse/products/:id`, `/main-warehouse/products/:id/edit`
- `/main-warehouse/products/create` -> `ProductsAddPage`
- `/main-warehouse/products/:id` -> `ProductDetailPage`
- `/main-warehouse/products/:id/edit` -> `ProductsEditPage`

- `/main-warehouse/authors` -> `AuthorsPage`
- `/main-warehouse/categories` -> `CategoriesPage`
- `/main-warehouse/collections` -> `CollectionsPage`
  - Linked pages: `/main-warehouse/collections/create`, `/main-warehouse/collections/:id`
- `/main-warehouse/collections/create` -> `CollectionsCreatePage`
- `/main-warehouse/collections/:id` -> `CollectionsDetailPage`
- `/main-warehouse/product-akt-sverka` -> `ProductAktSverkaPage`
- `/main-warehouse/product-akt-sverka/:id` -> `ProductAktSverkaDetailPage`
- `/main-warehouse/product-turnover` -> `ProductTurnoverPage`

---

## Inspection Remote (`frontend/apps/warehouse/inspection/src/app/app.tsx`)

- `/main-warehouse/inspection/inventory` -> `InventoryPage`
  - Linked pages: `/main-warehouse/inspection/inventory/yangi`, `/main-warehouse/inspection/inventory/:id`
- `/main-warehouse/inspection/inventory/yangi` -> `InventoryCreatePage`
- `/main-warehouse/inspection/inventory/:id` -> `InventoryDetailsPage`

- `/main-warehouse/inspection/payments/cash-flow` -> `CashFlowPage`
  - Linked pages: `/main-warehouse/inspection/payments/cash-flow/new`, `/main-warehouse/inspection/payments/cash-flow/:id/edit`
- `/main-warehouse/inspection/payments/cash-flow/new` -> `CashFlowCreatePage`
- `/main-warehouse/inspection/payments/cash-flow/:id/edit` -> `CashFlowCreatePage`

- `/main-warehouse/reports/cash-flow` -> `CashFlowPage (mode=reports)`
- `/main-warehouse/reports/cash-flow/new` -> `CashFlowCreatePage (mode=reports)`
- `/main-warehouse/reports/cash-flow/:id/edit` -> `CashFlowCreatePage (mode=reports)`
- `/main-warehouse/reports/cashbook` -> `CashbookPage`

---

## Clients Remote (`frontend/apps/warehouse/clients/src/app/app.tsx`)

- `/clients/clients` -> `ClientsPage`
  - Linked pages: `/clients/clients/new`, `/clients/clients/:id`, `/clients/clients/:id/edit`
- `/clients/clients/new` -> `ClientCreatePage`
- `/clients/clients/:id` -> `ClientDetailPage`
- `/clients/clients/:id/edit` -> `ClientCreatePage`

- `/clients/customer-payments` -> `CustomerPaymentsPage`
- `/clients/customer-refunds` -> `CustomerRefundsPage`
- `/clients/customer-turnover` -> `CustomerTurnoverPage`
- `/clients/customer-akt-sverka` -> `CustomerAktSverkaPage`
- `/clients/customer-akt-sverka/:id` -> `CustomerAktSverkaDetailPage`

---

## Suppliers Remote (`frontend/apps/warehouse/suppliers/src/app/app.tsx`)

- `/suppliers` -> `SuppliersPage`
  - Linked pages: `/suppliers/new`, `/suppliers/:id`, `/suppliers/:id/edit`
- `/suppliers/new` -> `SupplierCreatePage`
- `/suppliers/:id` -> `SupplierDetailPage`
- `/suppliers/:id/edit` -> `SupplierCreatePage`

- `/suppliers/incoming` -> `IncomingPage`
  - Linked pages: `/suppliers/incoming/yangi`, `/suppliers/incoming/:id`, `/suppliers/incoming/:id/edit`
- `/suppliers/incoming/yangi` -> `InventoryIncomingCreatePage`
- `/suppliers/incoming/:id` -> `InventoryIncomingDetailPage`
- `/suppliers/incoming/:id/edit` -> `InventoryIncomingEditPage`

- `/suppliers/discounts` -> `SupplierDiscountsPage`
  - Linked pages: `/suppliers/discounts/new`, `/suppliers/discounts/:id`, `/suppliers/discounts/:id/edit`
- `/suppliers/discounts/new` -> `SupplierDiscountCreatePage`
- `/suppliers/discounts/:id` -> `SupplierDiscountDetailPage`
- `/suppliers/discounts/:id/edit` -> `SupplierDiscountCreatePage`

- `/suppliers/returns` -> `SupplierReturnsPage`
  - Linked pages: `/suppliers/returns/new`, `/suppliers/returns/:id`, `/suppliers/returns/:id/edit`
- `/suppliers/returns/new` -> `SupplierReturnCreatePage`
- `/suppliers/returns/:id` -> `SupplierReturnDetailPage`
- `/suppliers/returns/:id/edit` -> `SupplierReturnEditPage`

- `/suppliers/payments-in` -> `SupplierIncomingPaymentsPage`
- `/suppliers/payments-out` -> `SupplierOutgoingPaymentsPage`
- `/suppliers/akt-sverka` -> `SupplierAktSverkaPage`
- `/suppliers/akt-sverka/:id` -> `SupplierAktSverkaDetailPage`

---

## Workers Remote (`frontend/apps/warehouse/workers/src/app/app.tsx`)

- `/workers/users` -> `SystemUsersPage`
  - Linked pages: `/workers/users/create`, `/workers/users/:id`, `/workers/users/:id/edit`
- `/workers/users/create` -> `SystemUsersCreatePage`
- `/workers/users/:id` -> `SystemUserDetailsPage`
- `/workers/users/:id/edit` -> `SystemUserEditPage`

- `/workers/roles` -> `SystemRolesPage`
  - Linked pages: `/workers/roles/create`, `/workers/roles/:id`
- `/workers/roles/create` -> `SystemRoleCreatePage`
- `/workers/roles/:id` -> `SystemRoleDetailPage`

- `/workers/advance-payment` -> `SystemAdvancePaymentPage`

---

## POS Remote (`frontend/apps/warehouse/pos/src/app/app.tsx`)

- `/pos/sales-window` -> `SalesWindowPage`
- `/pos/sales-history` -> `SalesHistoryPage`
- `/pos/sales-history/:id` -> `SalesHistoryDetailsPage`
- `/pos/customer-returns` -> `CustomerReturnsPage`
- `/pos/customer-returns/:id` -> `CustomerReturnsDetailsPage`

---

## Online Shop Remote (`frontend/apps/warehouse/online-shop/src/app/app.tsx`)

- `/online-shop/orders` -> `OnlineOrdersPage`
  - Linked pages: `/online-shop/orders/:orderId`
- `/online-shop/orders/:orderId` -> `OnlineOrderDetailsPage`
- `/online-shop/users` -> `OnlineShopUsersPage`
- `/online-shop/extra-requests` -> `ExtraRequestsPage`
- `/online-shop/refunds` -> `OnlineRefundsPage`
- `/online-shop/comments` -> `OnlineCommentsPage`
- `/online-shop/akt-sverka` -> `OnlineAktSverkaPage`
- `/online-shop/akt-sverka/:clientId` -> `OnlineAktSverkaPage`

### Online shop aliases (same pages)
- `/main-warehouse/buyurtmalar*` -> `OnlineOrdersPage/OnlineOrderDetailsPage`
- `/main-warehouse/online-shop/users` -> `OnlineShopUsersPage`
- `/main-warehouse/online-shop/extra-requests` -> `ExtraRequestsPage`
- `/main-warehouse/online-shop/refunds` -> `OnlineRefundsPage`
- `/main-warehouse/online-shop/comments` -> `OnlineCommentsPage`
- `/main-warehouse/reports/online-akt-sverka*` -> `OnlineAktSverkaPage`

---

## Branches Remote (`frontend/apps/warehouse/branches/src/app/app.tsx`)

- `/main-warehouse/branches/info` -> `BranchesInfoPage`
  - Linked pages: `/main-warehouse/branches/create`, `/main-warehouse/branches/info/:id`, `/main-warehouse/branches/edit/:id`
- `/main-warehouse/branches/create` -> `BranchesCreatePage`
- `/main-warehouse/branches/info/:id` -> `BranchesDetailsPage`
- `/main-warehouse/branches/edit/:id` -> `BranchesEditPage`

- `/main-warehouse/branches/inventory` -> `BranchInventoryOverviewPage`
- `/main-warehouse/branches/inventory/:id` -> `BranchInventoryDetailsPage`
- `/main-warehouse/branches/branch-inventory` -> `BranchesInventoryPage`

- `/main-warehouse/branches/orders` -> `BranchesOrdersPage`
  - Linked pages: `/main-warehouse/branches/orders/new`, `/main-warehouse/branches/orders/:orderId`, `/main-warehouse/branches/orders/:orderId/edit`
- `/main-warehouse/branches/orders/new` -> `BranchesOrderCreatePage`
- `/main-warehouse/branches/orders/:orderId` -> `BranchesOrderDetailsPage`
- `/main-warehouse/branches/orders/:orderId/edit` -> `BranchesOrderEditPage`

- `/main-warehouse/branches/transfers` -> `BranchesTransfersPage`
  - Linked pages: `/main-warehouse/branches/transfers/new`, `/main-warehouse/branches/transfers/:transferId`, `/main-warehouse/branches/transfers/:transferId/edit`
- `/main-warehouse/branches/transfers/new` -> `BranchesTransferCreatePage`
- `/main-warehouse/branches/transfers/:transferId` -> `BranchesTransferDetailsPage`
- `/main-warehouse/branches/transfers/:transferId/edit` -> `BranchesTransferCreatePage`

- `/main-warehouse/branches/payments` -> `BranchesPaymentsPage`
- `/main-warehouse/branches/workers` -> `BranchesWorkersPage`
- `/main-warehouse/branches/workers/create` -> `BranchesWorkersCreatePage`
- `/main-warehouse/branches/workers/:workerId/edit` -> `BranchesWorkersEditPage`

---

## Core Settings Remote (`frontend/apps/core-settings/src/app/app.tsx`)

- `/core-settings/exchange-rates` -> `SystemExchangeRatesPage`
- `/core-settings/check-template` -> `CheckTemplatePage`
