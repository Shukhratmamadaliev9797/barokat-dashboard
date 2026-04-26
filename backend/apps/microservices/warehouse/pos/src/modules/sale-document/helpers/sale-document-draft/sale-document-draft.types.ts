import type {
  CreateSaleDocumentLineDto,
  CreateSalePaymentLineDto,
} from '../../dto/create-sale-document.dto';
import type { SaleDocument } from '../../entities/sale-document.entity';
import type {
  SaleDocumentCurrency,
  SalePaymentChannel,
  SaleReceiptMode,
  SaleWalletCurrency,
} from '../sale-document.enums';

export type DraftTotals = {
  subtotal: number;
  discountTotal: number;
  taxTotal: number;
  grandTotal: number;
  paidTotal: number;
  debtTotal: number;
  changeAmount: number;
};

export type PreparedSaleDocumentDraftPayload = {
  saleType: SaleDocument['saleType'];
  partyType: SaleDocument['partyType'];
  partyId?: number;
  currency: SaleDocumentCurrency;
  exchangeRate: number;
  warehouseId?: number;
  sellerId?: number;
  receiptMode?: SaleReceiptMode;
  paymentChannel?: SalePaymentChannel;
  walletCurrency?: SaleWalletCurrency;
  notes?: string;
  dueDate?: string;
  lines: CreateSaleDocumentLineDto[];
  payments: CreateSalePaymentLineDto[];
  totals: DraftTotals;
};
