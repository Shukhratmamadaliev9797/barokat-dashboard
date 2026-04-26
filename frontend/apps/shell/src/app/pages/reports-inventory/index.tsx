import { useEffect, useMemo, useState } from 'react';
import {
  DateRangePicker,
  FilterContainer,
  FilterField,
  FilterSelect,
  PageHeader,
  PaymentMethodSwitcher,
  SearchSelectInput,
} from '@frontend-nx2/ui';

type InventoryPriceType = 'incoming' | 'wholesale' | 'retail' | 'price3';
type InventoryCurrency = 'UZS' | 'USD';
type InventoryOwnerType = 'warehouse' | 'branch';
type WarehouseOption = { value: string; label: string };
type PriceTypeOption = { value: InventoryPriceType; label: string };

type InventoryBalanceApiRow = {
  bookVariantId: number;
  title: string;
  code: string | null;
  quantity: string;
  unitPrice: string;
  amount: string;
};

type InventoryBalanceApiTotals = {
  quantity: string;
  amount: string;
};

type InventoryBalanceApiResponse = {
  rows?: InventoryBalanceApiRow[];
  totals?: InventoryBalanceApiTotals;
};

type BranchApiItem = {
  id: number;
  name?: string | null;
  status?: string | null;
};

type InventoryRow = {
  id: number;
  product: string;
  code: string | null;
  quantity: number;
  unitPrice: number;
  amount: number;
};

type InventoryTotals = {
  quantity: number;
  amount: number;
};

const EMPTY_TOTALS: InventoryTotals = { quantity: 0, amount: 0 };
const DEFAULT_OWNER_SELECTION = 'warehouse:1';

function encodeOwnerSelection(ownerType: InventoryOwnerType, ownerId: number): string {
  return `${ownerType}:${ownerId}`;
}

function parseOwnerSelection(rawValue: string): {
  ownerType: InventoryOwnerType;
  ownerId: number;
} {
  const raw = String(rawValue ?? '').trim();
  if (!raw) return { ownerType: 'warehouse', ownerId: 1 };
  const [rawType, rawId] = raw.split(':');
  if (rawId !== undefined) {
    const ownerType: InventoryOwnerType =
      rawType === 'branch' ? 'branch' : 'warehouse';
    const parsed = Number(rawId);
    return {
      ownerType,
      ownerId: Number.isFinite(parsed) && parsed > 0 ? Math.trunc(parsed) : 1,
    };
  }

  const parsed = Number(raw);
  return {
    ownerType: 'warehouse',
    ownerId: Number.isFinite(parsed) && parsed > 0 ? Math.trunc(parsed) : 1,
  };
}

const WAREHOUSE_PRICE_TYPE_OPTIONS: PriceTypeOption[] = [
  { value: 'incoming', label: 'Kirim narx' },
  { value: 'wholesale', label: 'Ulgurji narx' },
  { value: 'retail', label: 'Chakana narx' },
  { value: 'price3', label: 'Narx 3' },
];

const BRANCH_PRICE_TYPE_OPTIONS: PriceTypeOption[] = [
  { value: 'incoming', label: "Ombordan olingan narx" },
  { value: 'wholesale', label: 'Sotuv narxi' },
  { value: 'retail', label: 'Chakana narxi' },
  { value: 'price3', label: '3 narx' },
];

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

function defaultDateRange() {
  const now = new Date();
  const from = new Date(now.getFullYear(), now.getMonth(), 1);
  return {
    from: toYmdLocal(from),
    to: toYmdLocal(now),
  };
}

function parseNumber(value: string | number | null | undefined): number {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

function normalizeRow(row: InventoryBalanceApiRow): InventoryRow {
  return {
    id: Number(row.bookVariantId ?? 0),
    product: String(row.title ?? '').trim() || `Variant #${Number(row.bookVariantId ?? 0)}`,
    code: row.code ? String(row.code).trim() : null,
    quantity: parseNumber(row.quantity),
    unitPrice: parseNumber(row.unitPrice),
    amount: parseNumber(row.amount),
  };
}

function normalizeTotals(totals?: InventoryBalanceApiTotals): InventoryTotals {
  if (!totals) return EMPTY_TOTALS;
  return {
    quantity: parseNumber(totals.quantity),
    amount: parseNumber(totals.amount),
  };
}

async function fetchInventoryBalance(input: {
  dateFrom: string;
  dateTo: string;
  ownerSelection: string;
  priceType: InventoryPriceType;
  currency: InventoryCurrency;
  productQuery: string;
}): Promise<{ rows: InventoryRow[]; totals: InventoryTotals } | null> {
  const owner = parseOwnerSelection(input.ownerSelection);
  const params = new URLSearchParams({
    page: '1',
    limit: '500',
    dateFrom: input.dateFrom,
    dateTo: input.dateTo,
    warehouseId: String(owner.ownerId),
    ownerType: owner.ownerType,
    priceType: input.priceType,
    currency: input.currency,
  });
  const productQuery = input.productQuery.trim();
  if (productQuery) params.set('productQuery', productQuery);

  const response = await fetch(
    `${gatewayApiBase()}/reports/inventory-balance?${params.toString()}`,
    { credentials: 'include' },
  ).catch(() => null);
  if (!response?.ok) return null;

  const payload = (await response.json().catch(() => null)) as InventoryBalanceApiResponse | null;
  if (!payload) return null;

  return {
    rows: Array.isArray(payload.rows) ? payload.rows.map(normalizeRow) : [],
    totals: normalizeTotals(payload.totals),
  };
}

async function fetchWarehouseOptions(): Promise<WarehouseOption[]> {
  const response = await fetch(`${gatewayApiBase()}/branches`, {
    credentials: 'include',
  }).catch(() => null);

  if (!response?.ok) {
    return [{ value: DEFAULT_OWNER_SELECTION, label: 'Asosiy ombor' }];
  }

  const payload = (await response.json().catch(() => null)) as
    | BranchApiItem[]
    | { data?: BranchApiItem[]; results?: BranchApiItem[] }
    | null;

  const raw = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.data)
      ? payload.data
      : Array.isArray(payload?.results)
        ? payload.results
        : [];

  const branchOptions: WarehouseOption[] = raw
    .filter((item) => Number(item?.id) > 0)
    .filter((item) => String(item?.status ?? 'active').toLowerCase() !== 'archived')
    .map((item) => ({
      value: encodeOwnerSelection('branch', Number(item.id)),
      label: `Fillial: ${String(item.name ?? '').trim() || `#${item.id}`}`,
    }));

  return [
    { value: DEFAULT_OWNER_SELECTION, label: 'Asosiy ombor' },
    ...branchOptions,
  ];
}

function formatQty(value: number): string {
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 3,
  }).format(Number.isFinite(value) ? value : 0);
}

function formatMoney(value: number): string {
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(Number.isFinite(value) ? value : 0));
}

function toYmdLocal(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function ReportsInventoryPage() {
  const range = defaultDateRange();
  const [dateFrom, setDateFrom] = useState(range.from);
  const [dateTo, setDateTo] = useState(range.to);
  const [ownerSelection, setOwnerSelection] = useState(DEFAULT_OWNER_SELECTION);
  const [warehouseOptions, setWarehouseOptions] = useState<WarehouseOption[]>([
    { value: DEFAULT_OWNER_SELECTION, label: 'Asosiy ombor' },
  ]);
  const [priceType, setPriceType] = useState<InventoryPriceType>('incoming');
  const [currency, setCurrency] = useState<InventoryCurrency>('UZS');
  const [productQuery, setProductQuery] = useState('');
  const [debouncedProductQuery, setDebouncedProductQuery] = useState('');
  const [rows, setRows] = useState<InventoryRow[]>([]);
  const [apiTotals, setApiTotals] = useState<InventoryTotals>(EMPTY_TOTALS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const ownerType = useMemo(
    () => parseOwnerSelection(ownerSelection).ownerType,
    [ownerSelection],
  );
  const priceTypeOptions = useMemo<PriceTypeOption[]>(
    () =>
      ownerType === 'branch'
        ? BRANCH_PRICE_TYPE_OPTIONS
        : WAREHOUSE_PRICE_TYPE_OPTIONS,
    [ownerType],
  );

  useEffect(() => {
    let cancelled = false;
    const loadWarehouses = async () => {
      const options = await fetchWarehouseOptions();
      if (cancelled) return;
      setWarehouseOptions(options);
      setOwnerSelection((prev) =>
        options.some((option) => option.value === prev)
          ? prev
          : DEFAULT_OWNER_SELECTION,
      );
    };
    void loadWarehouses();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedProductQuery(productQuery);
    }, 250);
    return () => {
      window.clearTimeout(timer);
    };
  }, [productQuery]);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError('');
      const result = await fetchInventoryBalance({
        dateFrom,
        dateTo,
        ownerSelection,
        priceType,
        currency,
        productQuery: debouncedProductQuery,
      });
      if (cancelled) return;

      if (!result) {
        setRows([]);
        setApiTotals(EMPTY_TOTALS);
        setError("Hisobot ma'lumotini yuklab bo'lmadi");
        setLoading(false);
        return;
      }

      setRows(result.rows);
      setApiTotals(result.totals);
      setLoading(false);
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [currency, dateFrom, dateTo, debouncedProductQuery, ownerSelection, priceType]);

  const totals = useMemo(() => {
    const fallback = rows.reduce(
      (acc, row) => ({
        quantity: acc.quantity + row.quantity,
        amount: acc.amount + row.amount,
      }),
      { ...EMPTY_TOTALS },
    );
    const hasApiTotals = apiTotals.quantity !== 0 || apiTotals.amount !== 0;
    return hasApiTotals ? apiTotals : fallback;
  }, [apiTotals, rows]);

  return (
    <section className="space-y-4">
      <PageHeader
        title="Mahsulot qoldig'i"
        description="Sana kesimida ombordagi mahsulotlar qoldig'i hisoboti."
        icon={
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M4 7h16M4 12h16M4 17h16"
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
          { label: "Mahsulot qoldig'i" },
        ]}
      />

      <FilterContainer>
        <div className="flex flex-wrap items-end gap-3 md:flex-nowrap">
          <div className="min-w-0 w-full md:w-[320px] md:flex-none">
            <DateRangePicker
              from={dateFrom}
              to={dateTo}
              onFromChange={setDateFrom}
              onToChange={setDateTo}
            />
          </div>

          <div className="min-w-0 w-full md:flex-1">
            <FilterField label="Ombor">
              <FilterSelect
                value={ownerSelection}
                onChange={setOwnerSelection}
                options={warehouseOptions}
              />
            </FilterField>
          </div>

          <div className="min-w-0 w-full md:flex-1">
            <FilterField label="Narx turi">
              <FilterSelect
                value={priceType}
                onChange={(value: string) => setPriceType(value as InventoryPriceType)}
                options={priceTypeOptions}
              />
            </FilterField>
          </div>

          <div className="min-w-0 w-full md:flex-1">
            <PaymentMethodSwitcher
              label="Valyuta"
              value={currency}
              onChange={(value: string) => setCurrency(value as InventoryCurrency)}
              allowedOptions={['UZS', 'USD']}
              className="w-full"
            />
          </div>
        </div>

        <div className="mt-3">
          <SearchSelectInput
            label="Tovar"
            value={productQuery}
            onChange={setProductQuery}
            placeholder="Tovar nomi"
          />
        </div>
      </FilterContainer>

      <div
        className="overflow-x-auto rounded-lg border"
        style={{ borderColor: 'var(--color-slate-border)' }}
      >
        <table className="min-w-[920px] w-full border-collapse text-sm">
          <thead style={{ backgroundColor: 'var(--color-panel)' }}>
            <tr>
              <th
                className="border px-3 py-2 text-left text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)' }}
              >
                Mahsulot
              </th>
              <th
                className="border px-3 py-2 text-right text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)', width: 140 }}
              >
                Miqdor
              </th>
              <th
                className="border px-3 py-2 text-right text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)', width: 140 }}
              >
                Narx
              </th>
              <th
                className="border px-3 py-2 text-right text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)', width: 180 }}
              >
                Summasi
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
                className="border px-3 py-2 text-right text-lg font-bold"
                style={{ borderColor: 'var(--color-slate-border)' }}
              >
                {formatQty(totals.quantity)}
              </td>
              <td
                className="border px-3 py-2"
                style={{ borderColor: 'var(--color-slate-border)' }}
              />
              <td
                className="border px-3 py-2 text-right text-lg font-bold"
                style={{ borderColor: 'var(--color-slate-border)' }}
              >
                {formatMoney(totals.amount)}
              </td>
            </tr>

            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="border px-3 py-8 text-center"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {loading
                    ? 'Yuklanmoqda...'
                    : error
                      ? error
                      : "Ma'lumot topilmadi"}
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="hover:bg-[var(--color-panel)]">
                  <td
                    className="border px-3 py-2"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    {row.code ? `${row.product} (${row.code})` : row.product}
                  </td>
                  <td
                    className="border px-3 py-2 text-right"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    {formatQty(row.quantity)}
                  </td>
                  <td
                    className="border px-3 py-2 text-right"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    {formatMoney(row.unitPrice)}
                  </td>
                  <td
                    className="border px-3 py-2 text-right"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    {formatMoney(row.amount)}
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
