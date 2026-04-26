import { useEffect, useMemo, useState } from 'react';
import {
  DateRangePicker,
  FilterContainer,
  FilterField,
  FilterResetButton,
  FilterSelect,
  PageHeader,
  SearchSelectInput,
} from '@frontend-nx2/ui';

type SalesRegisterApiRow = {
  id: number;
  documentNumber: string;
  productName?: string | null;
  status: string;
  saleType: string;
  branchId: number | null;
  currency: string;
  subtotal: string;
  incomingTotal?: string;
  discountTotal: string;
  grandTotal: string;
  saleTotal?: string;
  profitTotal?: string;
  paidTotal: string;
  debtTotal: string;
  itemsCount: number;
  confirmedAt: string | null;
  createdAt: string;
};

type SalesRegisterApiResponse = {
  rows?: SalesRegisterApiRow[];
};

type SalesRegisterRow = {
  id: number;
  date: string;
  product: string;
  batch: string;
  quantity: number;
  incomingPrice: number;
  incomingTotal: number;
  salePrice: number;
  saleTotal: number;
  profit: number;
  remainder: number;
  searchableCustomer: string;
};

type BranchFilterValue = '' | '1' | '2';

function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ??
    import.meta.env.VITE_ROOT_API_URL ??
    'http://localhost:9000/api'
  )
    .toString()
    .trim()
    .replace(/\/$/, '');
}

function toYmdLocal(value: Date): string {
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, '0');
  const day = String(value.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function defaultDateRange() {
  const now = new Date();
  const from = new Date(now.getFullYear(), now.getMonth(), 1);
  return {
    from: toYmdLocal(from),
    to: toYmdLocal(now),
  };
}

function parseMoney(value: string | number | null | undefined): number {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatMoney(value: number): string {
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);
}

function formatQuantity(value: number): string {
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);
}

function formatDateTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleString('ru-RU', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function saleTypeLabel(value: string): string {
  const normalized = String(value ?? '').toLowerCase();
  if (normalized.includes('retail')) return 'Chakana savdo';
  if (normalized.includes('credit')) return 'Qarzga savdo';
  if (normalized.includes('return')) return 'Qaytarish';
  if (normalized.includes('wholesale')) return 'Ulgurji savdo';
  return "Mahsulotlar savdosi";
}

function normalizeRows(rows: SalesRegisterApiRow[]): SalesRegisterRow[] {
  return rows.map((row) => {
    const qty = Number(row.itemsCount ?? 0);
    const incomingTotal = parseMoney(row.incomingTotal);
    const saleTotal = parseMoney(row.saleTotal ?? row.grandTotal);
    const incomingPrice = qty > 0 ? incomingTotal / qty : 0;
    const salePrice = qty > 0 ? saleTotal / qty : 0;
    const profit = parseMoney(row.profitTotal ?? saleTotal - incomingTotal);
    const remainder = parseMoney(row.debtTotal);
    const opDate = row.confirmedAt || row.createdAt;

    return {
      id: row.id,
      date: opDate,
      product:
        String(row.productName ?? '').trim() ||
        `${saleTypeLabel(row.saleType)} · ${row.documentNumber}`,
      batch: formatDateTime(opDate),
      quantity: qty,
      incomingPrice,
      incomingTotal,
      salePrice,
      saleTotal,
      profit,
      remainder,
      searchableCustomer: `${row.documentNumber} ${row.status} ${row.saleType}`.toLowerCase(),
    };
  });
}

async function fetchSalesRegister(input: {
  dateFrom: string;
  dateTo: string;
  branchId: BranchFilterValue;
}): Promise<SalesRegisterRow[] | null> {
  const params = new URLSearchParams({
    page: '1',
    limit: '200',
    dateFrom: input.dateFrom,
    dateTo: input.dateTo,
  });
  if (input.branchId) params.set('branchId', input.branchId);

  const response = await fetch(
    `${gatewayApiBase()}/reports/sales-register?${params.toString()}`,
    { credentials: 'include' },
  ).catch(() => null);
  if (!response?.ok) return null;

  const payload = (await response.json().catch(() => null)) as SalesRegisterApiResponse | null;
  if (!payload || !Array.isArray(payload.rows)) return [];
  return normalizeRows(payload.rows);
}

export function ReportsSalesRegisterPage() {
  const range = defaultDateRange();
  const [dateFrom, setDateFrom] = useState(range.from);
  const [dateTo, setDateTo] = useState(range.to);
  const [productQ, setProductQ] = useState('');
  const [customerQ, setCustomerQ] = useState('');
  const [branchId, setBranchId] = useState<BranchFilterValue>('');
  const [rows, setRows] = useState<SalesRegisterRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [debouncedProductQ, setDebouncedProductQ] = useState('');
  const [debouncedCustomerQ, setDebouncedCustomerQ] = useState('');

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedProductQ(productQ.trim().toLowerCase());
      setDebouncedCustomerQ(customerQ.trim().toLowerCase());
    }, 250);
    return () => {
      window.clearTimeout(timer);
    };
  }, [customerQ, productQ]);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError('');
      const fetched = await fetchSalesRegister({ dateFrom, dateTo, branchId });
      if (cancelled) return;

      if (!fetched) {
        setRows([]);
        setError("Savdo reestir ma'lumotini yuklab bo'lmadi");
        setLoading(false);
        return;
      }

      setRows(fetched);
      setLoading(false);
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [branchId, dateFrom, dateTo]);

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const byProduct =
        !debouncedProductQ || row.product.toLowerCase().includes(debouncedProductQ);
      const byCustomer =
        !debouncedCustomerQ || row.searchableCustomer.includes(debouncedCustomerQ);
      return byProduct && byCustomer;
    });
  }, [debouncedCustomerQ, debouncedProductQ, rows]);

  const totals = useMemo(() => {
    return filteredRows.reduce(
      (acc, row) => ({
        quantity: acc.quantity + row.quantity,
        incomingTotal: acc.incomingTotal + row.incomingTotal,
        saleTotal: acc.saleTotal + row.saleTotal,
        profit: acc.profit + row.profit,
      }),
      { quantity: 0, incomingTotal: 0, saleTotal: 0, profit: 0 },
    );
  }, [filteredRows]);

  const resetFilters = () => {
    const nextRange = defaultDateRange();
    setDateFrom(nextRange.from);
    setDateTo(nextRange.to);
    setProductQ('');
    setCustomerQ('');
    setBranchId('');
    setDebouncedProductQ('');
    setDebouncedCustomerQ('');
    setError('');
  };

  return (
    <section className="space-y-4">
      <PageHeader
        title="Savdo reestir"
        description="Savdo hujjatlari bo'yicha kirim-chiqim va foyda hisobi."
        icon={
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M5 7h14M5 12h14M5 17h10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
        breadcrumbItems={[
          { label: 'Asosiy ombor' },
          { label: 'Hisobotlar' },
          { label: 'Savdo reestir' },
        ]}
      />

      <FilterContainer>
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-[300px] w-[340px]">
            <DateRangePicker
              from={dateFrom}
              to={dateTo}
              onFromChange={setDateFrom}
              onToChange={setDateTo}
            />
          </div>

          <div className="min-w-[220px] flex-1">
            <SearchSelectInput
              label="Tovar"
              value={productQ}
              onChange={setProductQ}
              placeholder="Tovar nomi"
            />
          </div>

          <div className="min-w-[220px] flex-1">
            <SearchSelectInput
              label="Mijoz"
              value={customerQ}
              onChange={setCustomerQ}
              placeholder="Mijoz yoki hujjat"
            />
          </div>

          <div className="min-w-[200px] w-[220px]">
            <FilterField label="Sklad">
              <FilterSelect
                value={branchId}
                onChange={(value: string) => setBranchId(value as BranchFilterValue)}
                options={[
                  { value: '', label: 'Hammasi' },
                  { value: '1', label: 'Asosiy sklad' },
                  { value: '2', label: 'Fillial sklad' },
                ]}
              />
            </FilterField>
          </div>

          <FilterResetButton
            onClick={resetFilters}
            ariaLabel="sales-register-reset"
            title="Filtrlarni tozalash"
          />
        </div>
      </FilterContainer>

      <div
        className="overflow-x-auto rounded-lg border"
        style={{ borderColor: 'var(--color-slate-border)' }}
      >
        <table className="min-w-[1280px] w-full border-collapse text-sm">
          <thead style={{ backgroundColor: 'var(--color-panel)' }}>
            <tr>
              <th
                className="border px-3 py-2 text-left text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)' }}
              >
                Tovar
              </th>
              <th
                className="border px-3 py-2 text-left text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)', width: 190 }}
              >
                Partiya
              </th>
              <th
                className="border px-3 py-2 text-right text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)', width: 110 }}
              >
                Miqdori
              </th>
              <th
                className="border px-3 py-2 text-right text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)', width: 130 }}
              >
                Kirim narxi
              </th>
              <th
                className="border px-3 py-2 text-right text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)', width: 150 }}
              >
                Kirim summasi
              </th>
              <th
                className="border px-3 py-2 text-right text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)', width: 130 }}
              >
                Sotish narxi
              </th>
              <th
                className="border px-3 py-2 text-right text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)', width: 150 }}
              >
                Sotish summasi
              </th>
              <th
                className="border px-3 py-2 text-right text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)', width: 120 }}
              >
                Foyda
              </th>
              <th
                className="border px-3 py-2 text-right text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)', width: 120 }}
              >
                Qoldiq
              </th>
            </tr>
          </thead>

          <tbody style={{ backgroundColor: 'var(--color-panel-strong)' }}>
            <tr style={{ backgroundColor: 'var(--color-panel)' }}>
              <td
                className="border px-3 py-2 font-semibold"
                style={{ borderColor: 'var(--color-slate-border)' }}
              >
                Jami
              </td>
              <td
                className="border px-3 py-2"
                style={{ borderColor: 'var(--color-slate-border)' }}
              />
              <td
                className="border px-3 py-2 text-right font-semibold"
                style={{ borderColor: 'var(--color-slate-border)' }}
              >
                {formatQuantity(totals.quantity)}
              </td>
              <td
                className="border px-3 py-2"
                style={{ borderColor: 'var(--color-slate-border)' }}
              />
              <td
                className="border px-3 py-2 text-right font-semibold"
                style={{ borderColor: 'var(--color-slate-border)' }}
              >
                {formatMoney(totals.incomingTotal)}
              </td>
              <td
                className="border px-3 py-2"
                style={{ borderColor: 'var(--color-slate-border)' }}
              />
              <td
                className="border px-3 py-2 text-right font-semibold"
                style={{ borderColor: 'var(--color-slate-border)' }}
              >
                {formatMoney(totals.saleTotal)}
              </td>
              <td
                className="border px-3 py-2 text-right font-semibold"
                style={{
                  borderColor: 'var(--color-slate-border)',
                  color:
                    totals.profit >= 0
                      ? 'var(--color-green-primary)'
                      : 'var(--color-red)',
                }}
              >
                {formatMoney(totals.profit)}
              </td>
              <td
                className="border px-3 py-2"
                style={{ borderColor: 'var(--color-slate-border)' }}
              />
            </tr>

            {filteredRows.length === 0 ? (
              <tr>
                <td
                  colSpan={9}
                  className="border px-3 py-8 text-center"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {loading
                    ? 'Yuklanmoqda...'
                    : error || "Ma'lumot topilmadi"}
                </td>
              </tr>
            ) : (
              filteredRows.map((row) => (
                <tr key={row.id} className="hover:bg-[var(--color-panel)]">
                  <td
                    className="border px-3 py-2"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    {row.product}
                  </td>
                  <td
                    className="border px-3 py-2"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    {row.batch}
                  </td>
                  <td
                    className="border px-3 py-2 text-right"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    {formatQuantity(row.quantity)}
                  </td>
                  <td
                    className="border px-3 py-2 text-right"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    {formatMoney(row.incomingPrice)}
                  </td>
                  <td
                    className="border px-3 py-2 text-right"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    {formatMoney(row.incomingTotal)}
                  </td>
                  <td
                    className="border px-3 py-2 text-right"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    {formatMoney(row.salePrice)}
                  </td>
                  <td
                    className="border px-3 py-2 text-right"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    {formatMoney(row.saleTotal)}
                  </td>
                  <td
                    className="border px-3 py-2 text-right font-semibold"
                    style={{
                      borderColor: 'var(--color-slate-border)',
                      color:
                        row.profit >= 0
                          ? 'var(--color-green-primary)'
                          : 'var(--color-red)',
                    }}
                  >
                    {formatMoney(row.profit)}
                  </td>
                  <td
                    className="border px-3 py-2 text-right"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    {formatMoney(row.remainder)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
