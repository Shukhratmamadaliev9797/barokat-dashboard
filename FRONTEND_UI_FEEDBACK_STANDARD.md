# Frontend UI Feedback Standard

Bu hujjat loyihada UI feedback (toast, loading, error, empty, validation) ishlatish bo'yicha doimiy standart hisoblanadi.

toast notification qoyganda - INFINITE LOOP HATOSINI QILMA

## 1) Toast Notification

`Toast` faqat foydalanuvchi action qilgan holatlarda ishlatiladi:

- `create`
- `update`
- `delete`
- `save`
- `submit`
- `retry`

Qoidalar:

- Action natijasi `success` bo'lsa `toast.success(...)`
- Action natijasi `error` bo'lsa `toast.error(...)`
- Zarurat bo'lsa `toast.warning(...)` (masalan, submitdan oldin asosiy tekshiruvlar)

## 2) Inline Field Message (Form Validation)

Inline message faqat form input validatsiyasi uchun:

- `required`
- `format`
- `min/max`
- shu kabi field-level xatolar

Qoidalar:

- Bu holatda toast ishlatilmaydi
- Xabar field ostida ko'rsatiladi

## 3) Global Loading UI

Global loading faqat page/modul/auth initial yuklanishida ko'rsatiladi.

Qoidalar:

- Data/page birinchi marta yuklanayotganda `GlobalLoadingState`
- Action paytida (masalan `Save`) global loading yoqilmaydi
- Bir xil flowda `route` loading va `page` loadingni birga ishlatmang (ikki karra loading bo'lmasin)
- Agar route darajasida loading bor bo'lsa, shu route ichida qo'shimcha full-page loading qo'ymang

## 4) Global Error UI

Page-level xatoliklar global error UI bilan ko'rsatiladi:

- `404`
- `403`
- `500`
- `network`

Qoidalar:

- `Global404State`, `Global403State`, `Global500State`, `GlobalNetworkErrorState`
- Ixtiyoriy `Retry` tugmasi bo'lishi mumkin

## 5) Empty Holat

Alohida global empty sahifa majburiy emas.

Qoidalar:

- Table/list bo'sh bo'lsa, shu komponentning `emptyLabel` xabari yetarli

## 6) Save/Submit paytidagi loading

`Save`/`Submit` bosilganda:

- Umumiy page loading chiqmaydi
- Faqat action elementida loading chiqadi (`submitting`, `isSaving`)
- Kerak bo'lsa modal/form elementlari disable qilinadi

Qisqa qoida:

- action bo'lsa -> toast
- form field xato bo'lsa -> inline field message
- page yuklanish muammosi bo'lsa -> global loading/error UI
- bo'sh natija bo'lsa -> table `emptyLabel`
