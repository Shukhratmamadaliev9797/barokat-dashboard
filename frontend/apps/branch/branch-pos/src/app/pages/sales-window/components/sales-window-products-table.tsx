import type { PosRowItem } from '../types';

type Props = {
  rows: PosRowItem[];
  isReturnMode: boolean;
  returnSourceSale: unknown;
  changeQuantity: (variantId: number, delta: number) => void;
  setQuantityFromInput: (variantId: number, rawValue: string) => void;
  removeRow: (variantId: number) => void;
  formatCurrency: (value: number, currency?: 'UZS' | 'USD') => string;
};

export function SalesWindowProductsTable({
  rows,
  isReturnMode,
  returnSourceSale,
  changeQuantity,
  setQuantityFromInput,
  removeRow,
  formatCurrency,
}: Props) {
  return (
    <div className="pos-table-wrap">
      <table className="pos-table">
        <thead>
          <tr>
            <th>T/R</th>
            <th>Code</th>
            <th>PRODUCT NAME</th>
            <th>O'LCHOV BIRLIGI</th>
            {!isReturnMode ? <th>QOLDIQ</th> : null}
            <th>MIQDOR</th>
            <th>NARX</th>
            <th>UMUMIY NARX</th>
            <th>AMAL</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={isReturnMode ? 8 : 9} className="pos-empty-row">
                {returnSourceSale
                  ? "Qaytarish uchun satr tanlanmagan. 'Qaytarish' tugmasidan savdo tanlang."
                  : "Mahsulot qo'shilmagan. Yuqoridagi qidiruvdan tanlang."}
              </td>
            </tr>
          ) : (
            rows.map((item, index) => {
              const remainingStock = item.totalStock - item.quantity;
              const isQtyZero = item.quantity === 0;
              const isRemainingZero = remainingStock === 0;
              return (
                <tr key={item.variantId}>
                  <td>{index + 1}</td>
                  <td>{item.code}</td>
                  <td>{item.productName}</td>
                  <td>{item.unit}</td>
                  {!isReturnMode ? (
                    <td className={remainingStock === 0 ? 'pos-stock-danger' : ''}>
                      {remainingStock}
                    </td>
                  ) : null}
                  <td>
                    <div className="pos-qty-control">
                      <button
                        type="button"
                        className="pos-qty-btn"
                        onClick={() => changeQuantity(item.variantId, -1)}
                        disabled={isQtyZero}
                      >
                        -
                      </button>
                      <input
                        type="text"
                        inputMode="numeric"
                        className={`pos-qty-input ${isQtyZero ? 'is-danger' : ''}`}
                        value={String(item.quantity)}
                        onChange={(event) =>
                          setQuantityFromInput(item.variantId, event.target.value)
                        }
                        aria-label={`Miqdor: ${item.productName}`}
                      />
                      <button
                        type="button"
                        className="pos-qty-btn"
                        onClick={() => changeQuantity(item.variantId, 1)}
                        disabled={isRemainingZero}
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td>{formatCurrency(item.price)}</td>
                  <td>{formatCurrency(item.price * item.quantity)}</td>
                  <td>
                    <button
                      type="button"
                      className="pos-delete-btn"
                      onClick={() => removeRow(item.variantId)}
                      aria-label="O'chirish"
                      title="O'chirish"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 6h18" />
                        <path d="M8 6V4h8v2" />
                        <path d="M19 6l-1 14H6L5 6" />
                        <path d="M10 11v6" />
                        <path d="M14 11v6" />
                      </svg>
                    </button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

