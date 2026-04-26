# PROJECT_MAP (DEEP)

Generated: 2026-04-06 (Asia/Tashkent)
Purpose: Chuqur, qidiruvga qulay, map-first navigatsiya.

## Map-First Rule (Doimiy qoida)
1. Avval shu fayldan kerakli app/service/module ni topish.
2. Keyin faqat o‘sha scoped papkada `rg` qidiruv ishlatish.
3. Faqat kerak bo‘lsa repo-wide qidiruv.
4. Kod va map farq qilsa, kod source of truth; map yangilanadi.
5. URL bo‘yicha topish uchun: `.codex/ROUTE_MAP.md`.

---

## 1) Root
- `.codex/`
- `backend/`
- `frontend/`
- `ARCHITECTURE.md`
- `FRONTEND_UI_FEEDBACK_STANDARD.md`
- `WORKERS_ROLE_CREATE_PERMISSIONS.txt`
- `WORKERS_TRANSACTIONS.md`
- `uploads/`

---

## 2) Backend Deep Map

### 2.1 Core apps
- `backend/apps/gateway/src/modules/*`
- `backend/apps/src/modules/access-control/*`
- `backend/apps/src/modules/auth/*`
- `backend/apps/src/modules/user/*`

### 2.2 Warehouse microservices

#### `backend/apps/microservices/warehouse/main-warehouse/src/modules`
- `author/{dto,entities,services,transformers}`
- `book/{dto,entities,helpers,services,transformers}`
- `book-variant/{dto,entities,helpers,services,transformers}`
- `category/{dto,entities,helpers,services,transformers}`
- `financial-account/{dto,entities,services}`
- `financial-transaction/{dto,entities,helpers,services,transformers}`
- `language/{dto,entities,services,transformers}`
- `publisher/{dto,entities,services,transformers}`
- `report/{dto,services}`
- `stock-lot/{dto,entities,services,transformers}`

#### `backend/apps/microservices/warehouse/inspection/src/modules`
- `cash-flow/{dto,entities,helpers,services,transformers}`
- `financial-account/{dto,entities,services}`
- `financial-transaction/{dto,entities,helpers,services,transformers}`
- `inventory-document/{dto,entities,services,transformers}`
- `purchase-receipt/{dto,entities,helpers,services,transformers}`
- `stock-lot/{dto,entities,services,transformers}`

#### `backend/apps/microservices/warehouse/clients/src/modules`
- `client/{dto,entities,services,transformers}`
- `customer-payment/{contracts,dto,entities,helpers,services,tests,transformers}`
- `customer-refund/{dto,entities,services,transformers}`
- `financial-account/{dto,entities,services}`
- `financial-transaction/{dto,entities,helpers,services,transformers}`
- `report/{dto,services}`

#### `backend/apps/microservices/warehouse/suppliers/src/modules`
- `supplier/{dto,entities,services,transformers}`
- `purchase-receipt/{dto,entities,helpers,services,transformers}`
- `supplier-discount/{dto,entities,services,transformers}`
- `supplier-return/{dto,entities,services,transformers}`
- `financial-account/{dto,entities,services}`
- `financial-transaction/{dto,entities,helpers,services,transformers}`

#### `backend/apps/microservices/warehouse/workers/src/modules`
- `access-control/{dto,services}`
- `advance-payment/{dto,entities,services}`
- `salary-payment/{dto,entities,services}`
- `user/{dto,services,transformers}`
- `worker-akt-sverka/{dto,services}`

#### `backend/apps/microservices/warehouse/core-settings/src/modules`
- `exchange-rate/{dto,entities,services}`
- `receipt-template/{dto,services}`

#### `backend/apps/microservices/warehouse/pos/src/modules`
- `financial-account/{dto,entities,services}`
- `financial-transaction/{dto,entities,helpers,services,transformers}`
- `pos/{dto,helpers,services}`
- `sale-document/{dto,entities,helpers,services,transformers}`
- `sale-return/{dto,entities,helpers,services,transformers}`
- `workers-client/services`

#### `backend/apps/microservices/warehouse/online-shop/src/modules`
- `online-book-comment/{dto,entities,services,transformers}`
- `online-client/{dto,entities,services,transformers}`
- `online-contact-message/{dto,entities,services,transformers}`
- `online-notification/{dto,entities,services,transformers}`
- `online-order/{dto,entities,services,transformers}`

#### Other warehouse services
- `backend/apps/microservices/warehouse/online-orders/src/modules/*`
- `backend/apps/microservices/warehouse/online-clients/src/modules/*`
- `backend/apps/microservices/warehouse/branch/src/modules/*`

### 2.3 Branch microservices
- `backend/apps/microservices/branch/branch-user/src/modules/*`
- `backend/apps/microservices/branch/branch-inventory/src/modules/*`
- `backend/apps/microservices/branch/branch-movements/src/modules/*`
- `backend/apps/microservices/branch/branch-pos/src/modules/*`

### 2.4 Backend shared libs
- `backend/libs/common/src/{config,decorators,dtos,entities,enums,filters,interceptors,modules,observability,subscribers,transformers,types,utils}`
- `backend/libs/access-control/src/{constants,decorators,entities,guards,services,strategies,types}`
- `backend/libs/contracts/src/{user,...}`
- `backend/libs/policy/src/{services,types}`

### 2.5 Backend support
- `backend/migrations/`
- `backend/data/` (1C XML -> SQL import helpers, generated import SQL batches)
- `backend/data/tovar-catalog-imports/` (per CatalogObject import SQL files)
- `backend/docs/`
- `backend/scripts/`
- `backend/infra/{database,dr,k8s,multiregion,observability,secrets,waf}`

---

## 3) Frontend Deep Map

### 3.1 Host shell
- `frontend/apps/shell/src/app/*`
- `frontend/apps/shell/src/i18n/*`
- `frontend/apps/shell/src/store/*`

### 3.2 Warehouse remotes

#### `frontend/apps/warehouse/main-warehouse/src/app/pages`
- `authors/{components,constants,hooks,types}`
- `books/{components,hooks,modals,services,utils}`
- `books/add-variant`
- `books/create/{components,hooks,services,types,utils}`
- `books/details/{components,hooks,utils}`
- `books/edit/{components,hooks,utils}`
- `categories/{components,hooks,services,types}`
- `collections`
- `collections/create`
- `product-akt-sverka/{components,hooks,services,utils}`
- `product-akt-sverka/details/{components,hooks,utils}`
- `product-turnover/{components,hooks,utils}`
- `products/{components,hooks,utils}`
- `products/create/{components,constants,hooks,types,utils}`
- `products/details`
- `products/edit/{hooks,types,utils}`

#### `frontend/apps/warehouse/inspection/src/app/pages`
- `cash-flow/{components,hooks,services,types,utils}`
- `cash-flow-create/{components,hooks,types,utils}`
- `cashbook`
- `inventory/{services,types}`
- `inventory/create/{components,hooks,styles,types,utils}`
- `inventory/details/{components,hooks,styles,utils}`
- `inventory-audit/{components,constants,types}`
- `sales-reports/{components,hooks,types,utils}`

#### `frontend/apps/warehouse/clients/src/app/pages`
- `clients/{components,hooks,types,utils}`
- `clients/create/{components,hooks,types,utils}`
- `clients/details/{components,hooks,types}`
- `customer-akt-sverka/{components,hooks,types,utils}`
- `customer-akt-sverka/details/{components,hooks,utils}`
- `customer-payments/{components,hooks,utils}`
- `customer-refunds/{components,types}`
- `customer-refunds/components/{create,details,filters,table}`
- `customer-refunds/hooks/{create,page}`
- `customer-turnover/{components,hooks,types,utils}`

#### `frontend/apps/warehouse/suppliers/src/app/pages`
- `suppliers/{components,hooks,services,utils}`
- `suppliers/create/{components,hooks,types,utils}`
- `suppliers/details/{components,hooks,types,utils}`
- `incoming/{components,hooks,services,types,utils}`
- `incoming/create/{components,hooks,types,utils}`
- `incoming/details/{components,hooks,types,utils}`
- `incoming/edit`
- `supplier-akt-sverka/{components,hooks,types,utils}`
- `supplier-akt-sverka/details/{components,hooks,types,utils}`
- `supplier-discounts/{components,hooks,services,types,utils}`
- `supplier-discounts/create/{components,hooks,types,utils}`
- `supplier-discounts/details/{components,hooks,types,utils}`
- `supplier-payments/{components,hooks,types,utils}`
- `supplier-payments/incoming`
- `supplier-payments/outgoing`
- `supplier-returns/{components,hooks,services,types,utils}`
- `supplier-returns/create/{components,hooks,types,utils}`
- `supplier-returns/details/{components,hooks,types,utils}`
- `supplier-returns/edit/{components}`

#### `frontend/apps/warehouse/workers/src/app/pages`
- `system/services/*`
- `system/shared/*`
- `system/users/{components,hooks,utils}`
- `system/users/create/{components,hooks,utils}`
- `system/users/edit/{components,hooks,utils}`
- `system/users/details/{components,hooks,utils}`
- `system/roles/create/{components,constants,hooks,utils}`
- `system/roles/details/{components,hooks,utils}`
- `system/advance-payment/{components,hooks,utils}`

#### `frontend/apps/warehouse/pos/src/app/pages`
- `sales-window/{components,constants,hooks,modals,services,styles,types,utils}`
- `sales-history/{components,hooks,services,types,utils}`
- `sales-history-details/{components,hooks,services,types,utils}`
- `customer-returns/{components,hooks,services,types,utils}`
- `customer-returns-details/{components,hooks,services,types,utils}`

#### `frontend/apps/warehouse/online-shop/src/app/pages`
- `online-orders/{components,constants,data,hooks,services,styles,types,utils}`
- `online-order-details/{components,constants,hooks,services,types,utils}`
- `online-shop-users/{components,constants,data,hooks,services,types,utils}`
- `online-refunds/{components,constants,hooks,services,types,utils}`
- `online-comments/{components,hooks,utils}`
- `extra-requests/{components,hooks,utils}`
- `online-akt-sverka/{components,hooks,utils}`

#### `frontend/apps/warehouse/branches/src/app/pages`
- `branch/branch-replenishment-requests/{components,hooks,types,utils}`
- `branch/branch-replenishment-request-details/{components,hooks,types,utils}`
- `branch/branches-inventory/{components,hooks,types,utils}`
- `warehouse/branches-info/{components,hooks,types,utils}`
- `warehouse/branches-create/{components,data,hooks,types}`
- `warehouse/branches-edit/{components,hooks,types}`
- `warehouse/branches-details/{components,hooks,types,utils}`
- `warehouse/branches-orders/{components,data,hooks}`
- `warehouse/branches-order-create/{components,hooks,types,utils}`
- `warehouse/branches-order-details/{api,components,constants,hooks,types,utils,view-utils}`
- `warehouse/branches-order-edit`
- `warehouse/branches-transfers/{components,hooks,types,utils}`
- `warehouse/branches-transfer-create/{components,hooks,types,utils}`
- `warehouse/branches-transfer-details/{components,hooks,types,utils}`
- `warehouse/branches-workers/{components,hooks,types,utils}`
- `warehouse/branches-payments/{components,hooks,types,utils}`
- `warehouse/branch-inventory-overview/{components,hooks,types,utils}`
- `warehouse/branch-inventory-overview/details/{components,hooks,types,utils}`
- `warehouse/worker-akt-sverka/{components,hooks,types,utils}`
- `warehouse/worker-akt-sverka/details/{components,hooks,types,utils}`
- `warehouse/branch-akt-sverka/{components,hooks,types,utils}`
- `warehouse/branch-akt-sverka/details/{components,hooks,types,utils}`
- `warehouse/transfer-profit/{components,hooks,types,utils}`
- `warehouse/net-profit/{components,hooks,types,utils}`

### 3.3 Branch remotes
- `frontend/apps/branch/branch-user/src/app/*`
- `frontend/apps/branch/branch-inventory/src/app/pages/*`
- `frontend/apps/branch/branch-movements/src/app/pages/*`
- `frontend/apps/branch/branch-pos/src/app/pages/*`

### 3.4 Frontend shared libs
- `frontend/libs/ui/src/lib/{actions-dropdown,async-state,back-button,button,card,container-card,date-range-picker,form-actions,forms,hook-form,info-list-table,layouts,modal-layout,overlays,page-header,payment-method-switcher,section-container,status-badge,table,textarea,time-input,toast-container,tokens,typography,...}`
- `frontend/libs/store/src/lib/*`
- `frontend/libs/i18n/src/*`
- `frontend/libs/api/src/{auth,book-variant,common,permission,role,user}`
- `frontend/libs/interfaces/src/common/*`
- `frontend/libs/shared/src/lib/*`

---

## 4) Qidiruv uchun scoped shortcutlar

- Workers
  - FE: `frontend/apps/warehouse/workers/src/app/pages/system/**`
  - BE: `backend/apps/microservices/warehouse/workers/src/modules/**`
- Suppliers
  - FE: `frontend/apps/warehouse/suppliers/src/app/pages/**`
  - BE: `backend/apps/microservices/warehouse/suppliers/src/modules/**`
- Clients
  - FE: `frontend/apps/warehouse/clients/src/app/pages/**`
  - BE: `backend/apps/microservices/warehouse/clients/src/modules/**`
- POS
  - FE: `frontend/apps/warehouse/pos/src/app/pages/**`
  - BE: `backend/apps/microservices/warehouse/pos/src/modules/**`
- Inspection
  - FE: `frontend/apps/warehouse/inspection/src/app/pages/**`
  - BE: `backend/apps/microservices/warehouse/inspection/src/modules/**`
- Main warehouse reports
  - FE routes host: `frontend/apps/shell/src/app/pages/reports-*`
  - BE: `backend/apps/microservices/warehouse/main-warehouse/src/modules/report/**`
- Core settings
  - FE: `frontend/apps/core-settings/src/app/pages/**`
  - BE: `backend/apps/microservices/warehouse/core-settings/src/modules/**`
- Online shop
  - FE: `frontend/apps/warehouse/online-shop/src/app/pages/**`
  - BE: `backend/apps/microservices/warehouse/online-shop/src/modules/**`
- Branches
  - FE: `frontend/apps/warehouse/branches/src/app/pages/**`
  - BE: `backend/apps/microservices/warehouse/branch/src/modules/**` + `backend/apps/microservices/branch/**/src/modules/**`

---

## 5) Maintenance
- Har katta refactor/modul ko‘chirishdan keyin bu fayl yangilanadi.
- Qidiruvda usage kamaytirish uchun doim map-first ishlatiladi.
