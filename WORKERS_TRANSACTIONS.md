# Hodimlar Transaction Ro'yxati

Ushbu hujjat `sidebar -> Hodimlar` bilan bog'liq moliyaviy (`financial_transaction`) yozuvlarning amaldagi ro'yxatini saqlaydi.

## Hozir mavjud transactionlar

| №   | Manba modul                        | Type         | Direction | Reference Type            | Izoh                  |
| --- | ---------------------------------- | ------------ | --------- | ------------------------- | --------------------- |
| 1   | Hodimga to'lov (`advance-payment`) | `ADJUSTMENT` | `CREDIT`  | `employee_advance`        | Hodimga avans to'lovi |
| 2   | Hodimga to'lov (`advance-payment`) | `ADJUSTMENT` | `CREDIT`  | `employee_salary_payment` | Hodimga oylik to'lovi |

## Muhim eslatma

- `salary-payment` modulida hujjatlar `salary_payment` va `salary_payment_line` jadvallariga yoziladi.
- Hozircha bu moduldan to'g'ridan-to'g'ri `financial_transaction` yaratilmaydi.

## Qo'shish uchun joy (kelajakdagi transactionlar)

Quyidagi formatda yangi qator qo'shib boramiz:

| №   | Manba modul | Type | Direction | Reference Type | Izoh |
| --- | ----------- | ---- | --------- | -------------- | ---- |
| ... | ...         | ...  | ...       | ...            | ...  |

## Kod manbalari

- `backend/apps/microservices/warehouse/workers/src/modules/advance-payment/services/advance-payment-create.helper.ts`
- `backend/apps/microservices/warehouse/workers/src/modules/worker-akt-sverka/services/worker-akt-sverka.transactions.helper.ts`
- `backend/apps/microservices/warehouse/workers/src/modules/salary-payment/services/salary-payment.service.ts`

---

# Xaridorlar Transaction Ro'yxati

Ushbu bo'lim `sidebar -> Xaridorlar` bilan bog'liq moliyaviy (`financial_transaction`) yozuvlarning amaldagi ro'yxatini saqlaydi.

## Hozir mavjud transactionlar

| №   | Manba modul                                            | Type               | Direction | Reference Type     | Izoh                                                 |
| --- | ------------------------------------------------------ | ------------------ | --------- | ------------------ | ---------------------------------------------------- |
| 1   | Xaridor to'lovi (`customer-payment`)                   | `CUSTOMER_PAYMENT` | `CREDIT`  | `customer_payment` | Xaridordan tushgan to'lov                            |
| 2   | Xaridor refund / qo'shimcha to'lov (`customer-refund`) | `CUSTOMER_PAYMENT` | `DEBIT`   | `customer_refund`  | Xaridorga qaytarilgan yoki qayta hisob-kitob to'lovi |

## Muhim eslatma

- `xaridor akt-sverka` mijozning `financial_account`iga bog'langan boshqa yozuvlarni ham ko'rsatishi mumkin (masalan `sale`, `sale_return`), agar ular shu accountga post qilingan bo'lsa.

## Kod manbalari

- `backend/apps/microservices/warehouse/clients/src/modules/customer-payment/services/customer-payment/customer-payment-financial.helper.ts`
- `backend/apps/microservices/warehouse/clients/src/modules/customer-refund/services/customer-refund/customer-refund-financial.helper.ts`
- `backend/apps/microservices/warehouse/clients/src/modules/financial-transaction/helpers/financial-transaction.enums.ts`

---

# Ta'minotchilar Transaction Ro'yxati

Ushbu bo'lim `sidebar -> Ta'minotchilar` bilan bog'liq moliyaviy (`financial_transaction`) yozuvlarning amaldagi ro'yxatini saqlaydi.

## Hozir mavjud transactionlar

| №   | Manba modul                                  | Type                | Direction                             | Reference Type      | Izoh                                                                 |
| --- | -------------------------------------------- | ------------------- | ------------------------------------- | ------------------- | -------------------------------------------------------------------- |
| 1   | Ta'minotchiga to'lov (`supplier payment`)    | `SUPPLIER_PAYMENT`  | `CREDIT` (default), ixtiyoriy `DEBIT` | `supplier_payment`  | Ta'minotchi bilan to'lov amaliyoti (`direction` DTO orqali beriladi) |
| 2   | Kirim hujjati (`purchase-receipt`)           | `KIRIM`             | `DEBIT`                               | `purchase_receipt`  | Tovar kirimi bo'yicha qarz/kirim yozuvi                              |
| 3   | Kirim hujjati (`purchase-receipt`)           | `SUPPLIER_PAYMENT`  | `CREDIT`                              | `purchase_receipt`  | Kirim bo'yicha oldindan/qisman to'lov yozuvi                         |
| 4   | Ta'minotchiga qaytarish (`supplier-return`)  | `SUPPLIER_PAYMENT`  | `CREDIT`                              | `supplier_return`   | Ta'minotchiga tovar qaytarilganda moliyaviy yozuv                    |
| 5   | Ta'minotchi chegirmasi (`supplier-discount`) | `SUPPLIER_DISCOUNT` | `CREDIT`                              | `supplier_discount` | Ta'minotchidan olingan chegirma                                      |

## Muhim eslatma

- Enumlarda `sale` va `sale_return` ham bor; ular umumiy `financial_transaction` jadvali bilan bog'liq oqimlardan kelishi mumkin.

## Kod manbalari

- `backend/apps/microservices/warehouse/suppliers/src/modules/supplier/services/supplier-shared.helper.ts`
- `backend/apps/microservices/warehouse/suppliers/src/modules/purchase-receipt/services/purchase-receipt-confirm-ledger.helper.ts`
- `backend/apps/microservices/warehouse/suppliers/src/modules/supplier-return/services/supplier-return-financial.helper.ts`
- `backend/apps/microservices/warehouse/suppliers/src/modules/supplier-discount/services/supplier-discount-financial.helper.ts`
- `backend/apps/microservices/warehouse/suppliers/src/modules/financial-transaction/helpers/financial-transaction.enums.ts`

---

# Onlayn Do'kon Transaction Ro'yxati

Ushbu bo'lim `sidebar -> Onlayn do'kon` va `Xisobotlar -> Onlayn akt-sverkasi` bilan bog'liq moliyaviy (`financial_transaction`) yozuvlarning amaldagi ro'yxatini saqlaydi.

## Hozir mavjud transactionlar

| №   | Manba modul                                                 | Type               | Direction | Reference Type         | Izoh                                         |
| --- | ----------------------------------------------------------- | ------------------ | --------- | ---------------------- | -------------------------------------------- |
| 1   | Buyurtma to'landi (`online-order` payment confirm)          | `SALE`             | `DEBIT`   | `online_order_sale`    | Onlayn buyurtma savdosi bo'yicha yozuv       |
| 2   | Buyurtma to'landi (`online-order` payment confirm)          | `CUSTOMER_PAYMENT` | `CREDIT`  | `online_order_payment` | Onlayn mijozdan tushgan to'lov               |
| 3   | Buyurtma bekor qilindi (`online-order` cancel, paid bo'lsa) | `SALE`             | `CREDIT`  | `online_order_cancel`  | Savdo summasini bekor qilish (reverse)       |
| 4   | Buyurtma bekor qilindi (`online-order` cancel, paid bo'lsa) | `CUSTOMER_PAYMENT` | `DEBIT`   | `online_order_cancel`  | To'lov summasini qaytarish (reverse)         |
| 5   | Refund tasdiqlandi (`online-order` refund approve)          | `SALE`             | `CREDIT`  | `online_order_refund`  | Savdo qismini/qaytarishni kamaytirish yozuvi |
| 6   | Refund tasdiqlandi (`online-order` refund approve)          | `CUSTOMER_PAYMENT` | `DEBIT`   | `online_order_refund`  | Mijozga qaytarilgan mablag' yozuvi           |

## Kod manbalari

- `backend/apps/microservices/warehouse/online-orders/src/modules/online-order/services/online-order.service-financial.helper.ts`
- `backend/apps/microservices/warehouse/online-orders/src/modules/online-order/services/online-order.service-workflow.helper.ts`
- `backend/apps/microservices/warehouse/online-orders/src/modules/online-order/services/online-order.service-refund.helper.ts`
- `backend/apps/microservices/warehouse/online-orders/src/modules/online-order/services/online-akt-sverka.service.ts`

---

# Filliallar Transaction Ro'yxati

Ushbu bo'lim `sidebar -> Filliallar` bilan bog'liq moliyaviy (`financial_transaction`) yozuvlarning amaldagi ro'yxatini saqlaydi.

## Hozir mavjud transactionlar

| № | Manba modul | Type | Direction | Reference Type | Izoh |
|---|---|---|---|---|---|
| 1 | Fillial yaratish (`branch create`) | `ADJUSTMENT` | `DEBIT` | `null` | Fillial account ochilish yozuvi (`0.00 UZS`) |
| 2 | Fillial to'lovi (`branch payment`) | `ADJUSTMENT` | `CREDIT` | `branch_payment` | Fillialga to'lov kiritilganda |
| 3 | Fillial to'lovini bekor qilish (`branch payment cancel`) | `ADJUSTMENT` | `DEBIT` | `branch_payment_reversal` | Kiritilgan to'lovni reversal qilish |
| 4 | Fillial buyurtmasi / o'tkazma tasdiqlanishi | `KIRIM` | `DEBIT` | `branch_replenishment` | Ombordan fillialga o'tgan tovar qiymati bo'yicha qarz |
| 5 | Fillial o'tkazmasini bekor qilish | `KIRIM` | `CREDIT` | `branch_replenishment` | Qarz bo'yicha teskari (reversal) yozuv |

## Kod manbalari

- `backend/apps/microservices/warehouse/branch/src/modules/branch/services/branch-create.service.ts`
- `backend/apps/microservices/warehouse/branch/src/modules/branch/services/branch-payment/branch-payment-create.service.ts`
- `backend/apps/microservices/warehouse/branch/src/modules/branch/services/branch-payment/branch-payment-reversal.service.ts`
- `backend/apps/microservices/warehouse/branch/src/modules/branch/services/branch-replenishment-workflow/branch-replenishment-workflow-finance.helper.ts`
- `backend/apps/microservices/warehouse/branch/src/modules/branch/services/branch-warehouse-transfer-create/branch-warehouse-transfer-finance.service.ts`
- `backend/apps/microservices/warehouse/branch/src/modules/branch/services/branch-warehouse-transfer-workflow.helpers.ts`
