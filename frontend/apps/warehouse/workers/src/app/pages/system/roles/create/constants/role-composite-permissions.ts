export type CompositePermissionEndpoint = {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  path: string;
};

export type CompositePermissionItem = {
  label: string;
  endpoints: CompositePermissionEndpoint[];
};

export type CompositePermissionSection = {
  title: string;
  permissions: CompositePermissionItem[];
};

export const compositePermissionSections: CompositePermissionSection[] = [
  {
    title: '/, /dashboard, /main-warehouse',
    permissions: [
      {
        label: "Ilovaga kirish (Core read)",
        endpoints: [
          {
            method: 'GET',
            path: '/api/app/access',
          },
        ],
      },
    ],
  },
  {
    "title": "/main-warehouse/inventory, /main-warehouse/inventory/add-book, /main-warehouse/products, /main-warehouse/products/create, /main-warehouse/products/:id/edit, /main-warehouse/products/:id",
    "permissions": [
      {
        "label": "Kitoblar va Tovarlar ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/book-variants"
          },
          {
            "method": "GET",
            "path": "/api/books"
          },
          {
            "method": "GET",
            "path": "/api/categories"
          },
          {
            "method": "GET",
            "path": "/api/inventory-batches"
          },
          {
            "method": "GET",
            "path": "/api/authors"
          },
          {
            "method": "GET",
            "path": "/api/publishers"
          },
          {
            "method": "GET",
            "path": "/api/categories"
          },
          {
            "method": "GET",
            "path": "/api/publishers"
          }
        ]
      },
      {
        "label": "Kitoblar va Tovarlarni tahrirlash",
        "endpoints": [
          {
            "method": "PATCH",
            "path": "/api/book-variants/:id"
          },
          {
            "method": "PATCH",
            "path": "/api/books/:id"
          },
          {
            "method": "GET",
            "path": "/api/book-variants/:id"
          },
          {
            "method": "GET",
            "path": "/api/books/:id"
          }
        ]
      },
      {
        "label": "Kitoblar va Tovarlarda Web/Ilovadan yashirishni yoqish/o'chirish",
        "endpoints": [
          {
            "method": "PATCH",
            "path": "/api/book-variants/:id"
          }
        ]
      },
      {
        "label": "Kitoblar va Tovarlarni hard delete qilish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/book-variants/:id/hard-delete-check"
          },
          {
            "method": "DELETE",
            "path": "/api/book-variants/:id/hard-delete"
          }
        ]
      },
      {
        "label": "Yangi Kitob va Tovar qo'shish (variant qo'shish bilan birga)",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/authors"
          },
          {
            "method": "POST",
            "path": "/api/authors"
          },
          {
            "method": "POST",
            "path": "/api/authors/upload-image"
          },
          {
            "method": "GET",
            "path": "/api/publishers"
          },
          {
            "method": "POST",
            "path": "/api/publishers"
          },
          {
            "method": "GET",
            "path": "/api/languages"
          },
          {
            "method": "POST",
            "path": "/api/languages"
          },
          {
            "method": "GET",
            "path": "/api/categories"
          },
          {
            "method": "POST",
            "path": "/api/categories"
          },
          {
            "method": "GET",
            "path": "/api/books"
          },
          {
            "method": "POST",
            "path": "/api/books"
          },
          {
            "method": "GET",
            "path": "/api/book-variants"
          },
          {
            "method": "POST",
            "path": "/api/book-variants"
          },
          {
            "method": "POST",
            "path": "/api/book-variants/upload-image"
          },
          {
            "method": "GET",
            "path": "/api/book-variants/:id"
          },
          {
            "method": "GET",
            "path": "/api/books/:id"
          },
          {
            "method": "GET",
            "path": "/api/authors/:id"
          },
          {
            "method": "GET",
            "path": "/api/categories/:id"
          }
        ]
      }
    ]
  },
  {
    "title": "/main-warehouse/branches/info",
    "permissions": [
      {
        "label": "Filliallar ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/branches"
          }
        ]
      },
      {
        "label": "Yangi fillial qo'shish",
        "endpoints": [
          {
            "method": "POST",
            "path": "/api/branches"
          }
        ]
      },
      {
        "label": "Fillial ma'lumotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/branches/:id"
          }
        ]
      },
      {
        "label": "Fillialni tahrirlash",
        "endpoints": [
          {
            "method": "PATCH",
            "path": "/api/branches/:id"
          },
          {
            "method": "GET",
            "path": "/api/branches/:id"
          }
        ]
      },
      {
        "label": "Fillialni hard delete qilish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/branches/:id/hard-delete-check"
          },
          {
            "method": "DELETE",
            "path": "/api/branches/:id/hard-delete"
          }
        ]
      }
    ]
  },
  {
    "title": "/main-warehouse/branches/inventory va /main-warehouse/branches/inventory/:id",
    "permissions": [
      {
        "label": "Fillial inventarini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/branches"
          },
          {
            "method": "GET",
            "path": "/api/branches/:id"
          },
          {
            "method": "GET",
            "path": "/api/branches/:id/inventory"
          }
        ]
      },
      {
        "label": "Fillial inventarida sotish narxlarini tahrirlash",
        "endpoints": [
          {
            "method": "PATCH",
            "path": "/api/branches/:branchId/inventory-line/:lineId"
          }
        ]
      }
    ]
  },
  {
    "title": "/main-warehouse/branches/orders, /main-warehouse/branches/orders/new, /main-warehouse/branches/orders/:orderId, /main-warehouse/branches/orders/:orderId/edit",
    "permissions": [
      {
        "label": "Fillial buyurtmalarini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/branches"
          },
          {
            "method": "GET",
            "path": "/api/branches/:branchId/replenishment-requests"
          }
        ]
      },
      {
        "label": "Fillial buyurtmasi tafsilotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/replenishment-requests/:id"
          },
          {
            "method": "GET",
            "path": "/api/branches/:id"
          },
          {
            "method": "GET",
            "path": "/api/users/:id"
          },
          {
            "method": "GET",
            "path": "/api/book-variants/:id"
          },
          {
            "method": "GET",
            "path": "/api/book-variants/search"
          },
          {
            "method": "GET",
            "path": "/api/books/:id"
          },
          {
            "method": "GET",
            "path": "/api/auth/me"
          }
        ]
      },
      {
        "label": "Yangi fillial buyurtmasi yaratish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/branches"
          },
          {
            "method": "GET",
            "path": "/api/book-variants/search"
          },
          {
            "method": "POST",
            "path": "/api/branches/:branchId/replenishment-requests"
          },
          {
            "method": "POST",
            "path": "/api/replenishment-requests/:id/approve"
          },
          {
            "method": "GET",
            "path": "/api/auth/me"
          }
        ]
      },
      {
        "label": "Fillial buyurtmasini tahrirlash",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/replenishment-requests/:id"
          },
          {
            "method": "GET",
            "path": "/api/branches/:id"
          },
          {
            "method": "GET",
            "path": "/api/book-variants/search"
          },
          {
            "method": "GET",
            "path": "/api/book-variants/:id"
          },
          {
            "method": "GET",
            "path": "/api/books/:id"
          },
          {
            "method": "GET",
            "path": "/api/users/:id"
          },
          {
            "method": "PATCH",
            "path": "/api/replenishment-requests/:id"
          }
        ]
      },
      {
        "label": "Fillial buyurtmasi statusini boshqarish",
        "endpoints": [
          {
            "method": "POST",
            "path": "/api/replenishment-requests/:id/approve"
          },
          {
            "method": "POST",
            "path": "/api/replenishment-requests/:id/reject"
          },
          {
            "method": "POST",
            "path": "/api/replenishment-requests/:id/cancel"
          },
          {
            "method": "POST",
            "path": "/api/replenishment-requests/:id/submit"
          },
          {
            "method": "POST",
            "path": "/api/replenishment-requests/:id/delivered"
          }
        ]
      },
      {
        "label": "Fillial buyurtmasini arxivlash",
        "endpoints": [
          {
            "method": "DELETE",
            "path": "/api/replenishment-requests/:id"
          }
        ]
      }
    ]
  },
  {
    "title": "/main-warehouse/branches/transfers, /main-warehouse/branches/transfers/new, /main-warehouse/branches/transfers/:transferId, /main-warehouse/branches/transfers/:transferId/edit",
    "permissions": [
      {
        "label": "Fillial o'tkazmalarini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/branches"
          },
          {
            "method": "GET",
            "path": "/api/branches/:branchId/warehouse-transfers"
          }
        ]
      },
      {
        "label": "Fillial o'tkazmasi tafsilotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/warehouse-transfers/:id"
          },
          {
            "method": "GET",
            "path": "/api/branches/:branchId/warehouse-transfers"
          }
        ]
      },
      {
        "label": "Yangi fillial o'tkazmasi yaratish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/branches"
          },
          {
            "method": "GET",
            "path": "/api/auth/me"
          },
          {
            "method": "GET",
            "path": "/api/book-variants/search"
          },
          {
            "method": "POST",
            "path": "/api/branches/:branchId/warehouse-transfers"
          }
        ]
      },
      {
        "label": "Fillial o'tkazmasini tahrirlash",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/warehouse-transfers/:id"
          },
          {
            "method": "GET",
            "path": "/api/auth/me"
          },
          {
            "method": "GET",
            "path": "/api/book-variants/search"
          },
          {
            "method": "PATCH",
            "path": "/api/warehouse-transfers/:id"
          }
        ]
      },
      {
        "label": "Fillial o'tkazmasini bekor qilish",
        "endpoints": [
          {
            "method": "POST",
            "path": "/api/warehouse-transfers/:id/cancel"
          }
        ]
      },
      {
        "label": "Fillial o'tkazmasini arxivlash",
        "endpoints": [
          {
            "method": "DELETE",
            "path": "/api/warehouse-transfers/:id"
          }
        ]
      }
    ]
  },
  {
    "title": "/main-warehouse/branches/payments",
    "permissions": [
      {
        "label": "Fillial to'lovlarini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/branches"
          },
          {
            "method": "GET",
            "path": "/api/branches/payments/list"
          },
          {
            "method": "GET",
            "path": "/api/branches/payments"
          }
        ]
      },
      {
        "label": "Fillial to'lovi tafsiloti va balansini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/branches/:id/balance"
          },
          {
            "method": "GET",
            "path": "/api/auth/me"
          },
          {
            "method": "GET",
            "path": "/api/exchange-rates/current"
          }
        ]
      },
      {
        "label": "Yangi fillial to'lovi qo'shish",
        "endpoints": [
          {
            "method": "POST",
            "path": "/api/branches/payments"
          }
        ]
      },
      {
        "label": "Fillial to'lovini tahrirlash",
        "endpoints": [
          {
            "method": "PATCH",
            "path": "/api/branches/payments/:id"
          }
        ]
      },
      {
        "label": "Fillial to'lovini o'chirish",
        "endpoints": [
          {
            "method": "DELETE",
            "path": "/api/branches/payments/:id"
          }
        ]
      }
    ]
  },
  {
    "title": "/main-warehouse/branches/workers, /main-warehouse/branches/workers/create, /main-warehouse/branches/workers/:workerId/edit",
    "permissions": [
      {
        "label": "Fillial hodimlarini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/branches"
          },
          {
            "method": "GET",
            "path": "/api/users"
          },
          {
            "method": "GET",
            "path": "/api/users/:id"
          }
        ]
      },
      {
        "label": "Yangi fillial hodimi yaratish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/branches"
          },
          {
            "method": "GET",
            "path": "/api/permissions"
          },
          {
            "method": "GET",
            "path": "/api/roles"
          },
          {
            "method": "POST",
            "path": "/api/roles"
          },
          {
            "method": "PATCH",
            "path": "/api/roles/:id"
          },
          {
            "method": "POST",
            "path": "/api/users"
          },
          {
            "method": "PUT",
            "path": "/api/users/:id/branches"
          }
        ]
      },
      {
        "label": "Fillial hodimini tahrirlash",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/users/:id"
          },
          {
            "method": "PATCH",
            "path": "/api/users/:id"
          },
          {
            "method": "PUT",
            "path": "/api/users/:id/branches"
          }
        ]
      },
      {
        "label": "Fillial hodimini ishdan bo'shatish",
        "endpoints": [
          {
            "method": "PATCH",
            "path": "/api/users/:id"
          }
        ]
      },
      {
        "label": "Fillial hodimini o'chirish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/users/:id/hard-delete-check"
          },
          {
            "method": "DELETE",
            "path": "/api/users/:id"
          }
        ]
      }
    ]
  },
  {
    "title": "/online-shop/orders, /online-shop/orders/:orderId, /main-warehouse/online-shop/orders, /main-warehouse/online-shop/orders/:orderId",
    "permissions": [
      {
        "label": "Onlayn buyurtmalarni ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/online-orders"
          }
        ]
      },
      {
        "label": "Onlayn buyurtma tafsilotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/online-orders/:id"
          }
        ]
      },
      {
        "label": "Onlayn buyurtma statusini boshqarish",
        "endpoints": [
          {
            "method": "POST",
            "path": "/api/online-orders/public/:id/confirm-payment"
          },
          {
            "method": "POST",
            "path": "/api/online-orders/:id/deliver"
          },
          {
            "method": "POST",
            "path": "/api/online-orders/public/:id/cancel"
          }
        ]
      },
      {
        "label": "Onlayn buyurtmani arxivlash",
        "endpoints": [
          {
            "method": "POST",
            "path": "/api/online-orders/:id/archive"
          }
        ]
      },
      {
        "label": "Onlayn buyurtma qaytarish so'rovini boshqarish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/online-orders/:orderId/refunds"
          },
          {
            "method": "POST",
            "path": "/api/online-orders/:orderId/refunds/:refundId/process"
          }
        ]
      }
    ]
  },
  {
    "title": "/online-shop/users, /main-warehouse/online-shop/users",
    "permissions": [
      {
        "label": "Onlayn foydalanuvchilarni ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/online-clients"
          }
        ]
      },
      {
        "label": "Yangi onlayn foydalanuvchi qo'shish",
        "endpoints": [
          {
            "method": "POST",
            "path": "/api/online-clients"
          }
        ]
      },
      {
        "label": "Onlayn foydalanuvchini doimiy foydalanuvchiga o'tkazish",
        "endpoints": [
          {
            "method": "PATCH",
            "path": "/api/online-clients/:id"
          }
        ]
      }
    ]
  },
  {
    "title": "/online-shop/extra-requests, /main-warehouse/online-shop/extra-requests",
    "permissions": [
      {
        "label": "Qo'shimcha so'rovlarni ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/online-contact-messages"
          }
        ]
      },
      {
        "label": "Qo'shimcha so'rov statusini yangilash",
        "endpoints": [
          {
            "method": "POST",
            "path": "/api/online-contact-messages/:id/status"
          }
        ]
      }
    ]
  },
  {
    "title": "/online-shop/refunds, /main-warehouse/online-shop/refunds, /online-shop/refunds/:refundId/orders/:orderId",
    "permissions": [
      {
        "label": "Onlayn qaytarish so'rovlarini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/online-orders"
          },
          {
            "method": "GET",
            "path": "/api/online-orders/:orderId/refunds"
          }
        ]
      },
      {
        "label": "Onlayn qaytarish so'rovini boshqarish",
        "endpoints": [
          {
            "method": "POST",
            "path": "/api/online-orders/:orderId/refunds/:refundId/process"
          }
        ]
      }
    ]
  },
  {
    "title": "/online-shop/comments, /main-warehouse/online-shop/comments",
    "permissions": [
      {
        "label": "Onlayn sharhlarni ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/online-book-comments"
          }
        ]
      },
      {
        "label": "Onlayn sharh statusini boshqarish",
        "endpoints": [
          {
            "method": "POST",
            "path": "/api/online-book-comments/:id/status"
          }
        ]
      },
      {
        "label": "Onlayn sharhni arxivlash",
        "endpoints": [
          {
            "method": "POST",
            "path": "/api/online-book-comments/:id/archive"
          }
        ]
      }
    ]
  },
  {
    "title": "/suppliers, /suppliers/new, /suppliers/:id, /suppliers/:id/edit, /main-warehouse/suppliers, /main-warehouse/suppliers/new, /main-warehouse/suppliers/:id, /main-warehouse/suppliers/:id/edit",
    "permissions": [
      {
        "label": "Ta'minotchilar ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/suppliers"
          }
        ]
      },
      {
        "label": "Ta'minotchi tafsiloti va balansini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/suppliers/:id"
          },
          {
            "method": "GET",
            "path": "/api/suppliers/:id/read"
          },
          {
            "method": "GET",
            "path": "/api/suppliers/:id/balance"
          },
          {
            "method": "GET",
            "path": "/api/suppliers/:id/reconciliation"
          }
        ]
      },
      {
        "label": "Yangi ta'minotchi qo'shish",
        "endpoints": [
          {
            "method": "POST",
            "path": "/api/suppliers"
          }
        ]
      },
      {
        "label": "Ta'minotchini tahrirlash",
        "endpoints": [
          {
            "method": "PATCH",
            "path": "/api/suppliers/:id"
          }
        ]
      },
      {
        "label": "Ta'minotchini hard delete qilish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/suppliers/:id/hard-delete-check"
          },
          {
            "method": "DELETE",
            "path": "/api/suppliers/:id/hard-delete"
          }
        ]
      },
      {
        "label": "Ta'minotchi sahifasidan tezkor to'lov qo'shish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/exchange-rates/current"
          },
          {
            "method": "POST",
            "path": "/api/suppliers/:id/payments"
          }
        ]
      }
    ]
  },
  {
    "title": "/suppliers/incoming, /suppliers/incoming/yangi, /suppliers/incoming/:id, /suppliers/incoming/:id/edit, /main-warehouse/suppliers/incoming, /main-warehouse/suppliers/incoming/yangi, /main-warehouse/suppliers/incoming/:id, /main-warehouse/suppliers/incoming/:id/edit",
    "permissions": [
      {
        "label": "Ta'minotchi kirimlari ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/purchase-receipts"
          },
          {
            "method": "GET",
            "path": "/api/suppliers"
          }
        ]
      },
      {
        "label": "Ta'minotchi kirimi tafsilotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/purchase-receipts/:id"
          },
          {
            "method": "GET",
            "path": "/api/suppliers/:id"
          },
          {
            "method": "GET",
            "path": "/api/book-variants"
          },
          {
            "method": "GET",
            "path": "/api/books"
          },
          {
            "method": "GET",
            "path": "/api/users/:id"
          }
        ]
      },
      {
        "label": "Yangi ta'minotchi kirimi qo'shish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/suppliers"
          },
          {
            "method": "POST",
            "path": "/api/suppliers"
          },
          {
            "method": "GET",
            "path": "/api/book-variants/search-incoming"
          },
          {
            "method": "POST",
            "path": "/api/purchase-receipts"
          }
        ]
      },
      {
        "label": "Ta'minotchi kirimini tahrirlash",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/purchase-receipts/:id/edit-check"
          },
          {
            "method": "GET",
            "path": "/api/purchase-receipts/:id"
          },
          {
            "method": "GET",
            "path": "/api/suppliers/:id"
          },
          {
            "method": "GET",
            "path": "/api/book-variants"
          },
          {
            "method": "GET",
            "path": "/api/books"
          },
          {
            "method": "PATCH",
            "path": "/api/purchase-receipts/:id"
          }
        ]
      },
      {
        "label": "Ta'minotchi kirimini o'chirish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/purchase-receipts/:id/delete-check"
          },
          {
            "method": "DELETE",
            "path": "/api/purchase-receipts/:id"
          }
        ]
      }
    ]
  },
  {
    "title": "/suppliers/discounts, /suppliers/discounts/new, /suppliers/discounts/:id, /suppliers/discounts/:id/edit, /main-warehouse/suppliers/discounts, /main-warehouse/suppliers/discounts/new, /main-warehouse/suppliers/discounts/:id, /main-warehouse/suppliers/discounts/:id/edit",
    "permissions": [
      {
        "label": "Ta'minotchi chegirmalari ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/supplier-discounts"
          },
          {
            "method": "GET",
            "path": "/api/suppliers"
          }
        ]
      },
      {
        "label": "Ta'minotchi chegirmasi tafsilotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/supplier-discounts/:id"
          },
          {
            "method": "GET",
            "path": "/api/purchase-receipts/:id"
          },
          {
            "method": "GET",
            "path": "/api/book-variants/:id"
          },
          {
            "method": "GET",
            "path": "/api/books/:id"
          }
        ]
      },
      {
        "label": "Yangi ta'minotchi chegirmasi qo'shish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/suppliers"
          },
          {
            "method": "GET",
            "path": "/api/purchase-receipts"
          },
          {
            "method": "GET",
            "path": "/api/purchase-receipts/:id"
          },
          {
            "method": "GET",
            "path": "/api/book-variants/:id"
          },
          {
            "method": "GET",
            "path": "/api/books/:id"
          },
          {
            "method": "POST",
            "path": "/api/supplier-discounts"
          }
        ]
      },
      {
        "label": "Ta'minotchi chegirmasini tahrirlash",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/supplier-discounts/:id"
          },
          {
            "method": "GET",
            "path": "/api/suppliers"
          },
          {
            "method": "GET",
            "path": "/api/purchase-receipts"
          },
          {
            "method": "GET",
            "path": "/api/purchase-receipts/:id"
          },
          {
            "method": "GET",
            "path": "/api/book-variants/:id"
          },
          {
            "method": "GET",
            "path": "/api/books/:id"
          },
          {
            "method": "PUT",
            "path": "/api/supplier-discounts/:id"
          }
        ]
      },
      {
        "label": "Ta'minotchi chegirmasini o'chirish",
        "endpoints": [
          {
            "method": "DELETE",
            "path": "/api/supplier-discounts/:id"
          }
        ]
      }
    ]
  },
  {
    "title": "/suppliers/returns, /suppliers/returns/new, /suppliers/returns/:id, /suppliers/returns/:id/edit, /main-warehouse/suppliers/returns, /main-warehouse/suppliers/returns/new, /main-warehouse/suppliers/returns/:id, /main-warehouse/suppliers/returns/:id/edit",
    "permissions": [
      {
        "label": "Ta'minotchiga tovar qaytarish ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/supplier-returns"
          },
          {
            "method": "GET",
            "path": "/api/suppliers"
          },
          {
            "method": "GET",
            "path": "/api/supplier-returns/:id"
          }
        ]
      },
      {
        "label": "Ta'minotchiga tovar qaytarish tafsilotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/supplier-returns/:id"
          },
          {
            "method": "GET",
            "path": "/api/suppliers"
          }
        ]
      },
      {
        "label": "Yangi ta'minotchiga tovar qaytarish qo'shish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/suppliers"
          },
          {
            "method": "GET",
            "path": "/api/purchase-receipts"
          },
          {
            "method": "GET",
            "path": "/api/purchase-receipts/:id"
          },
          {
            "method": "GET",
            "path": "/api/book-variants/search"
          },
          {
            "method": "GET",
            "path": "/api/book-variants/:id"
          },
          {
            "method": "POST",
            "path": "/api/supplier-returns"
          }
        ]
      },
      {
        "label": "Ta'minotchiga tovar qaytarishni tahrirlash",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/supplier-returns/:id"
          },
          {
            "method": "GET",
            "path": "/api/suppliers"
          },
          {
            "method": "GET",
            "path": "/api/purchase-receipts"
          },
          {
            "method": "GET",
            "path": "/api/purchase-receipts/:id"
          },
          {
            "method": "GET",
            "path": "/api/book-variants/search"
          },
          {
            "method": "GET",
            "path": "/api/book-variants/:id"
          },
          {
            "method": "PATCH",
            "path": "/api/supplier-returns/:id"
          }
        ]
      },
      {
        "label": "Ta'minotchiga tovar qaytarishni o'chirish",
        "endpoints": [
          {
            "method": "DELETE",
            "path": "/api/supplier-returns/:id"
          }
        ]
      }
    ]
  },
  {
    "title": "/suppliers/payments-in, /main-warehouse/suppliers/payments-in",
    "permissions": [
      {
        "label": "Ta'minotchidan to'lovlar ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/suppliers"
          },
          {
            "method": "GET",
            "path": "/api/suppliers/ledger/payments"
          }
        ]
      },
      {
        "label": "Ta'minotchidan to'lov qo'shish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/suppliers"
          },
          {
            "method": "GET",
            "path": "/api/exchange-rates/current"
          },
          {
            "method": "POST",
            "path": "/api/suppliers/:supplierId/payments"
          }
        ]
      },
      {
        "label": "Ta'minotchidan to'lovni tahrirlash",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/suppliers"
          },
          {
            "method": "GET",
            "path": "/api/exchange-rates/current"
          },
          {
            "method": "PATCH",
            "path": "/api/suppliers/payments/:id"
          }
        ]
      },
      {
        "label": "Ta'minotchidan to'lovni o'chirish",
        "endpoints": [
          {
            "method": "DELETE",
            "path": "/api/suppliers/payments/:id"
          }
        ]
      }
    ]
  },
  {
    "title": "/suppliers/payments-out, /main-warehouse/suppliers/payments-out",
    "permissions": [
      {
        "label": "Ta'minotchiga to'lovlar ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/suppliers"
          },
          {
            "method": "GET",
            "path": "/api/suppliers/ledger/payments"
          }
        ]
      },
      {
        "label": "Ta'minotchiga to'lov qo'shish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/suppliers"
          },
          {
            "method": "GET",
            "path": "/api/exchange-rates/current"
          },
          {
            "method": "POST",
            "path": "/api/suppliers/:supplierId/payments"
          }
        ]
      },
      {
        "label": "Ta'minotchiga to'lovni tahrirlash",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/suppliers"
          },
          {
            "method": "GET",
            "path": "/api/exchange-rates/current"
          },
          {
            "method": "PATCH",
            "path": "/api/suppliers/payments/:id"
          }
        ]
      },
      {
        "label": "Ta'minotchiga to'lovni o'chirish",
        "endpoints": [
          {
            "method": "DELETE",
            "path": "/api/suppliers/payments/:id"
          }
        ]
      }
    ]
  },
  {
    "title": "/clients/clients, /clients/clients/new, /clients/clients/:id, /clients/clients/:id/edit, /main-warehouse/clients/clients, /main-warehouse/clients/clients/new, /main-warehouse/clients/clients/:id, /main-warehouse/clients/clients/:id/edit",
    "permissions": [
      {
        "label": "Xaridorlar ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/clients"
          },
          {
            "method": "GET",
            "path": "/api/users"
          },
          {
            "method": "GET",
            "path": "/api/users/:id/branches"
          }
        ]
      },
      {
        "label": "Xaridor tafsiloti, balansi va akt-sverkasini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/clients/:id"
          },
          {
            "method": "GET",
            "path": "/api/clients/:id/balance"
          },
          {
            "method": "GET",
            "path": "/api/clients/:id/akt-sverka"
          }
        ]
      },
      {
        "label": "Yangi xaridor qo'shish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/users"
          },
          {
            "method": "GET",
            "path": "/api/users/:id/branches"
          },
          {
            "method": "POST",
            "path": "/api/clients"
          }
        ]
      },
      {
        "label": "Xaridorni tahrirlash",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/clients/:id"
          },
          {
            "method": "GET",
            "path": "/api/users"
          },
          {
            "method": "GET",
            "path": "/api/users/:id/branches"
          },
          {
            "method": "PATCH",
            "path": "/api/clients/:id"
          }
        ]
      },
      {
        "label": "Xaridorga hodim biriktirish/almashtirish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/users"
          },
          {
            "method": "GET",
            "path": "/api/users/:id/branches"
          },
          {
            "method": "PATCH",
            "path": "/api/clients/:id"
          }
        ]
      },
      {
        "label": "Xaridorni hard delete qilish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/clients/:id/hard-delete-check"
          },
          {
            "method": "DELETE",
            "path": "/api/clients/:id/hard-delete"
          }
        ]
      },
      {
        "label": "Xaridor sahifasidan tezkor xaridor to'lovi qo'shish",
        "endpoints": [
          {
            "method": "POST",
            "path": "/api/customer-payments"
          }
        ]
      },
      {
        "label": "Xaridor sahifasidan tezkor qo'shimcha qarz qo'shish",
        "endpoints": [
          {
            "method": "POST",
            "path": "/api/customer-refunds"
          }
        ]
      }
    ]
  },
  {
    "title": "/clients/customer-refunds, /main-warehouse/clients/customer-refunds",
    "permissions": [
      {
        "label": "Xaridor qo'shimcha qarzlari ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/customer-refunds"
          }
        ]
      },
      {
        "label": "Xaridor qo'shimcha qarz qo'shish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/clients"
          },
          {
            "method": "GET",
            "path": "/api/clients/:id"
          },
          {
            "method": "GET",
            "path": "/api/exchange-rates/current"
          },
          {
            "method": "POST",
            "path": "/api/customer-refunds"
          }
        ]
      },
      {
        "label": "Xaridor qo'shimcha qarzni tahrirlash",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/clients"
          },
          {
            "method": "GET",
            "path": "/api/clients/:id"
          },
          {
            "method": "GET",
            "path": "/api/exchange-rates/current"
          },
          {
            "method": "PATCH",
            "path": "/api/customer-refunds/:id"
          }
        ]
      },
      {
        "label": "Xaridor qo'shimcha qarzni o'chirish",
        "endpoints": [
          {
            "method": "DELETE",
            "path": "/api/customer-refunds/:id"
          }
        ]
      }
    ]
  },
  {
    "title": "/clients/customer-payments, /main-warehouse/clients/customer-payments",
    "permissions": [
      {
        "label": "Xaridordan to'lovlar ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/customer-payments"
          }
        ]
      },
      {
        "label": "Xaridordan to'lov qo'shish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/clients"
          },
          {
            "method": "GET",
            "path": "/api/clients/:id"
          },
          {
            "method": "GET",
            "path": "/api/exchange-rates/current"
          },
          {
            "method": "POST",
            "path": "/api/customer-payments"
          }
        ]
      },
      {
        "label": "Xaridordan to'lovni tahrirlash",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/clients"
          },
          {
            "method": "GET",
            "path": "/api/clients/:id"
          },
          {
            "method": "GET",
            "path": "/api/exchange-rates/current"
          },
          {
            "method": "PATCH",
            "path": "/api/customer-payments/:id"
          }
        ]
      },
      {
        "label": "Xaridordan to'lovni o'chirish",
        "endpoints": [
          {
            "method": "DELETE",
            "path": "/api/customer-payments/:id"
          }
        ]
      }
    ]
  },
  {
    "title": "/main-warehouse/inspection/inventory, /main-warehouse/inspection/inventory/yangi, /main-warehouse/inspection/inventory/:id",
    "permissions": [
      {
        "label": "Inventarizatsiya ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/inventory-documents"
          }
        ]
      },
      {
        "label": "Inventarizatsiya tafsilotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/inventory-documents/:id"
          }
        ]
      },
      {
        "label": "Yangi inventarizatsiya qo'shish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/book-variants/search"
          },
          {
            "method": "POST",
            "path": "/api/inventory-documents"
          }
        ]
      }
    ]
  },
  {
    "title": "/main-warehouse/inspection/payments/cash-flow, /main-warehouse/inspection/payments/cash-flow/new, /main-warehouse/inspection/payments/cash-flow/:id/edit",
    "permissions": [
      {
        "label": "Kassa kirim-chiqim ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/cash-flows"
          },
          {
            "method": "GET",
            "path": "/api/cash-flows"
          }
        ]
      },
      {
        "label": "Kassa kirim-chiqim tafsilotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/cash-flows/:id"
          }
        ]
      },
      {
        "label": "Kassa kirim-chiqim hujjati qo'shish",
        "endpoints": [
          {
            "method": "POST",
            "path": "/api/cash-flows"
          }
        ]
      },
      {
        "label": "Kassa kirim-chiqim hujjatini tahrirlash",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/cash-flows/:id"
          },
          {
            "method": "PATCH",
            "path": "/api/cash-flows/:id"
          }
        ]
      },
      {
        "label": "Kassa kirim-chiqim hujjatini o'chirish",
        "endpoints": [
          {
            "method": "DELETE",
            "path": "/api/cash-flows/:id"
          }
        ]
      }
    ]
  },
  {
    "title": "/clients/customer-akt-sverka, /clients/customer-akt-sverka/:id, /main-warehouse/clients/customer-akt-sverka, /main-warehouse/clients/customer-akt-sverka/:id",
    "permissions": [
      {
        "label": "Xaridor akt-sverkasi ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/clients"
          }
        ]
      },
      {
        "label": "Xaridor akt-sverkasi tafsilotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/clients/:id"
          },
          {
            "method": "GET",
            "path": "/api/clients/:id/akt-sverka"
          },
          {
            "method": "GET",
            "path": "/api/financial-transactions"
          }
        ]
      }
    ]
  },
  {
    "title": "/suppliers/akt-sverka, /suppliers/akt-sverka/:id, /main-warehouse/suppliers/akt-sverka, /main-warehouse/suppliers/akt-sverka/:id",
    "permissions": [
      {
        "label": "Ta'minotchi akt-sverkasi ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/suppliers"
          }
        ]
      },
      {
        "label": "Ta'minotchi akt-sverkasi tafsilotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/suppliers/:id"
          },
          {
            "method": "GET",
            "path": "/api/suppliers/:id/reconciliation"
          },
          {
            "method": "GET",
            "path": "/api/financial-transactions"
          }
        ]
      }
    ]
  },
  {
    "title": "/main-warehouse/reports/branch-akt-sverka, /main-warehouse/reports/branch-akt-sverka/:id",
    "permissions": [
      {
        "label": "Fillial akt-sverkasi ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/branches"
          }
        ]
      },
      {
        "label": "Fillial akt-sverkasi tafsilotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/branches"
          },
          {
            "method": "GET",
            "path": "/api/branches/:id"
          },
          {
            "method": "GET",
            "path": "/api/financial-transactions"
          }
        ]
      }
    ]
  },
  {
    "title": "/main-warehouse/product-akt-sverka, /main-warehouse/product-akt-sverka/:id",
    "permissions": [
      {
        "label": "Mahsulot akt-sverkasi ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/book-variants"
          },
          {
            "method": "GET",
            "path": "/api/books"
          },
          {
            "method": "GET",
            "path": "/api/inventory-batches"
          },
          {
            "method": "GET",
            "path": "/api/stock-lots"
          }
        ]
      },
      {
        "label": "Mahsulot akt-sverkasi tafsilotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/book-variants/:id"
          },
          {
            "method": "GET",
            "path": "/api/books/:id"
          },
          {
            "method": "GET",
            "path": "/api/reports/product-akt-sverka"
          }
        ]
      }
    ]
  },
  {
    "title": "/main-warehouse/reports/worker-akt-sverka, /main-warehouse/reports/worker-akt-sverka/:id",
    "permissions": [
      {
        "label": "Hodim akt-sverkasi ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/worker-akt-sverka/workers"
          },
          {
            "method": "GET",
            "path": "/api/worker-akt-sverka/workers"
          }
        ]
      },
      {
        "label": "Hodim akt-sverkasi tafsilotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/worker-akt-sverka/workers"
          },
          {
            "method": "GET",
            "path": "/api/worker-akt-sverka/workers/:id"
          }
        ]
      }
    ]
  },
  {
    "title": "/main-warehouse/product-turnover",
    "permissions": [
      {
        "label": "Mahsulotlar aylanmasi hisobotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/reports/product-turnover"
          }
        ]
      }
    ]
  },
  {
    "title": "/main-warehouse/reports/inventory",
    "permissions": [
      {
        "label": "Mahsulot qoldig'i hisobotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/reports/inventory-balance"
          }
        ]
      }
    ]
  },
  {
    "title": "/main-warehouse/reports/products-list",
    "permissions": [
      {
        "label": "Mahsulotlar ro'yxati hisobotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/book-variants/search"
          },
          {
            "method": "GET",
            "path": "/api/book-variants"
          }
        ]
      }
    ]
  },
  {
    "title": "/main-warehouse/reports/supplier-product-turnover",
    "permissions": [
      {
        "label": "Ta'minotchi tovar aylanmasi hisobotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/reports/supplier-product-turnover"
          }
        ]
      }
    ]
  },
  {
    "title": "/clients/customer-turnover, /main-warehouse/clients/customer-turnover",
    "permissions": [
      {
        "label": "Xaridor oboroti hisobotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/clients"
          },
          {
            "method": "GET",
            "path": "/api/clients/:id/akt-sverka"
          }
        ]
      }
    ]
  },
  {
    "title": "/main-warehouse/reports/transfer-profit",
    "permissions": [
      {
        "label": "O'tkazma foydasi hisobotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/branches"
          },
          {
            "method": "GET",
            "path": "/api/replenishment-requests/transfer-profit-snapshots"
          }
        ]
      }
    ]
  },
  {
    "title": "/main-warehouse/reports/net-profit",
    "permissions": [
      {
        "label": "Sof foyda hisobotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/pos/net-profit"
          }
        ]
      }
    ]
  },
  {
    "title": "/main-warehouse/reports/sales-register",
    "permissions": [
      {
        "label": "Savdo reestir hisobotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/reports/sales-register"
          }
        ]
      }
    ]
  },
  {
    "title": "/main-warehouse/reports/cashbook",
    "permissions": [
      {
        "label": "Kassa kitobi hisobotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/reports/cashbook"
          }
        ]
      }
    ]
  },
  {
    "title": "/main-warehouse/reports/cash-flow",
    "permissions": [
      {
        "label": "Kassa kirim-chiqim hisobotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/cash-flows"
          }
        ]
      }
    ]
  },
  {
    "title": "/workers/users, /workers/users/create, /workers/users/:id, /workers/users/:id/edit",
    "permissions": [
      {
        "label": "Hodimlar ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/users"
          },
          {
            "method": "GET",
            "path": "/api/roles"
          }
        ]
      },
      {
        "label": "Hodim tafsilotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/users/:id"
          },
          {
            "method": "GET",
            "path": "/api/advance-payments/employee/:id/cycles"
          }
        ]
      },
      {
        "label": "Yangi hodim qo'shish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/roles"
          },
          {
            "method": "POST",
            "path": "/api/users"
          }
        ]
      },
      {
        "label": "Hodimni tahrirlash",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/users/:id"
          },
          {
            "method": "GET",
            "path": "/api/roles"
          },
          {
            "method": "PATCH",
            "path": "/api/users/:id"
          }
        ]
      },
      {
        "label": "Hodimni ishdan bo'shatish",
        "endpoints": [
          {
            "method": "PATCH",
            "path": "/api/users/:id"
          }
        ]
      },
      {
        "label": "Hodimni hard delete qilish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/users/:id/hard-delete-check"
          },
          {
            "method": "DELETE",
            "path": "/api/users/:id"
          }
        ]
      }
    ]
  },
  {
    "title": "/workers/advance-payment",
    "permissions": [
      {
        "label": "Hodimga to'lovlar ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/advance-payments"
          }
        ]
      },
      {
        "label": "Hodimga to'lov qo'shish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/auth/me"
          },
          {
            "method": "GET",
            "path": "/api/users"
          },
          {
            "method": "GET",
            "path": "/api/advance-payments/employee/:employeeId/summary"
          },
          {
            "method": "POST",
            "path": "/api/advance-payments"
          }
        ]
      },
      {
        "label": "Hodim to'lovini tahrirlash",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/auth/me"
          },
          {
            "method": "GET",
            "path": "/api/users"
          },
          {
            "method": "GET",
            "path": "/api/advance-payments/employee/:employeeId/summary"
          },
          {
            "method": "PATCH",
            "path": "/api/advance-payments/:id"
          }
        ]
      },
      {
        "label": "Hodim to'lovini o'chirish",
        "endpoints": [
          {
            "method": "DELETE",
            "path": "/api/advance-payments/:id"
          }
        ]
      }
    ]
  },
  {
    "title": "/workers/roles, /workers/roles/create, /workers/roles/:id",
    "permissions": [
      {
        "label": "Rollar ro'yxatini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/roles"
          },
          {
            "method": "GET",
            "path": "/api/users"
          }
        ]
      },
      {
        "label": "Yangi rol qo'shish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/permissions"
          },
          {
            "method": "POST",
            "path": "/api/roles"
          }
        ]
      },
      {
        "label": "Rol tafsilotini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/roles/:id"
          },
          {
            "method": "GET",
            "path": "/api/permissions"
          },
          {
            "method": "GET",
            "path": "/api/users"
          }
        ]
      },
      {
        "label": "Rol permissionlarini tahrirlash",
        "endpoints": [
          {
            "method": "PATCH",
            "path": "/api/roles/:id"
          }
        ]
      },
      {
        "label": "Rolni o'chirish",
        "endpoints": [
          {
            "method": "DELETE",
            "path": "/api/roles/:id"
          }
        ]
      }
    ]
  },
  {
    "title": "/core-settings/exchange-rates",
    "permissions": [
      {
        "label": "Valyuta kurslarini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/exchange-rates/current"
          },
          {
            "method": "GET",
            "path": "/api/exchange-rates/history"
          }
        ]
      },
      {
        "label": "Valyuta kursini yangilash",
        "endpoints": [
          {
            "method": "PATCH",
            "path": "/api/exchange-rates/current"
          }
        ]
      },
      {
        "label": "Valyuta kursi tarixidan yozuvni o'chirish",
        "endpoints": [
          {
            "method": "DELETE",
            "path": "/api/exchange-rates/:id"
          }
        ]
      }
    ]
  },
  {
    "title": "/core-settings/check-template",
    "permissions": [
      {
        "label": "Chek shablonini ko'rish",
        "endpoints": [
          {
            "method": "GET",
            "path": "/api/pos/receipt-template"
          }
        ]
      },
      {
        "label": "Chek shablonini saqlash",
        "endpoints": [
          {
            "method": "PUT",
            "path": "/api/pos/receipt-template"
          }
        ]
      }
    ]
  }
];
