import { DataSource } from 'typeorm';
import { Permission } from '@access-control/entities/permission.entity';
import { Role } from '@access-control/entities/role.entity';
import { User } from '@common/entities/user.entity';
import { Author } from './apps/microservices/warehouse/main-warehouse/src/modules/author/entities/author.entity';
import { Publisher } from './apps/microservices/warehouse/main-warehouse/src/modules/publisher/entities/publisher.entity';
import { Category } from './apps/microservices/warehouse/main-warehouse/src/modules/category/entities/category.entity';
import { Language } from './apps/microservices/warehouse/main-warehouse/src/modules/language/entities/language.entity';
import { Supplier } from './apps/microservices/warehouse/suppliers/src/modules/supplier/entities/supplier.entity';
import { Client } from './apps/microservices/warehouse/clients/src/modules/client/entities/client.entity';
import { OnlineClient } from './apps/microservices/warehouse/online-clients/src/modules/online-client/entities/online-client.entity';
import { Book } from './apps/microservices/warehouse/main-warehouse/src/modules/book/entities/book.entity';
import { BookVariant } from './apps/microservices/warehouse/main-warehouse/src/modules/book-variant/entities/book-variant.entity';
import { FinancialAccount } from './apps/microservices/warehouse/clients/src/modules/financial-account/entities/financial-account.entity';
import { FinancialTransaction } from './apps/microservices/warehouse/clients/src/modules/financial-transaction/entities/financial-transaction.entity';
import { SaleDocument } from './apps/microservices/warehouse/pos/src/modules/sale-document/entities/sale-document.entity';
import { SaleDocumentLine } from './apps/microservices/warehouse/pos/src/modules/sale-document/entities/sale-document-line.entity';
import { SalePaymentLine } from './apps/microservices/warehouse/pos/src/modules/sale-document/entities/sale-payment-line.entity';
import { SaleReturnDocument } from './apps/microservices/warehouse/pos/src/modules/sale-return/entities/sale-return-document.entity';
import { SaleReturnLine } from './apps/microservices/warehouse/pos/src/modules/sale-return/entities/sale-return-line.entity';
import { PurchaseReceipt } from './apps/microservices/warehouse/suppliers/src/modules/purchase-receipt/entities/purchase-receipt.entity';
import { PurchaseReceiptLine } from './apps/microservices/warehouse/suppliers/src/modules/purchase-receipt/entities/purchase-receipt-line.entity';
import { StockLot } from './apps/microservices/warehouse/main-warehouse/src/modules/stock-lot/entities/stock-lot.entity';
import 'dotenv/config';

const appDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB,
  entities: [
    Permission,
    Role,
    User,
    Author,
    Publisher,
    Category,
    Language,
    Supplier,
    Client,
    OnlineClient,
    Book,
    BookVariant,
    FinancialAccount,
    FinancialTransaction,
    SaleDocument,
    SaleDocumentLine,
    SalePaymentLine,
    SaleReturnDocument,
    SaleReturnLine,
    PurchaseReceipt,
    PurchaseReceiptLine,
    StockLot,
  ],
  migrations: ['migrations/*{.ts,.js}'],
  synchronize: false,
  logging: false,
});

export default appDataSource;
