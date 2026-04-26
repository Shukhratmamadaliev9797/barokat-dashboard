import { useEffect, useMemo, useState } from 'react';
import {
  DateRangePicker,
  FilterContainer,
  PageHeader,
  SearchSelectInput,
  Typography,
} from '@frontend-nx2/ui';

type SupplierProductTurnoverApiRow = {
  stockLotId: number;
  bookVariantId: number;
  product: string;
  code: string | null;
  batch: string | null;
  supplierName: string | null;
  incomingPrice: string;
  openingQty: string;
  openingSum: string;
  inQty: string;
  inSum: string;
  outQty: string;
  outSum: string;
  closingQty: string;
  closingSum: string;
};

type SupplierProductTurnoverApiTotals = {
  openingQty: string;
  openingSum: string;
  inQty: string;
  inSum: string;
  outQty: string;
  outSum: string;
  closingQty: string;
  closingSum: string;
};

type SupplierProductTurnoverApiResponse = {
  rows?: SupplierProductTurnoverApiRow[];
  totals?: SupplierProductTurnoverApiTotals;
};

type SupplierProductTurnoverRow = {
  id: number;
  product: string;
  batch: string | null;
  incomingPrice: number;
  openingQty: number;
  openingSum: number;
  inQty: number;
  inSum: number;
  outQty: number;
  outSum: number;
  closingQty: number;
  closingSum: number;
};

type SupplierProductTurnoverTotals = {
  openingQty: number;
  openingSum: number;
  inQty: number;
  inSum: number;
  outQty: number;
  outSum: number;
  closingQty: number;
  closingSum: number;
};

const EMPTY_TOTALS: SupplierProductTurnoverTotals = {
  openingQty: 0,
  openingSum: 0,
  inQty: 0,
  inSum: 0,
  outQty: 0,
  outSum: 0,
  closingQty: 0,
  closingSum: 0,
};

const EMPTY_FETCH_RESULT = {
  rows: [] as SupplierProductTurnoverRow[],
  totals: { ...EMPTY_TOTALS },
};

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

function parseNumber(value: string | number | null | undefined): number {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatQty(value: number) {
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  }).format(Number.isFinite(value) ? value : 0);
}

function formatMoney(value: number) {
  return new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(Number.isFinite(value) ? value : 0));
}

function normalizeResponseRow(row: SupplierProductTurnoverApiRow): SupplierProductTurnoverRow {
  return {
    id: Number(row.stockLotId ?? 0) || Number(row.bookVariantId ?? 0),
    product: String(row.product ?? '').trim() || `Variant #${Number(row.bookVariantId ?? 0)}`,
    batch: row.batch ? String(row.batch).trim() : null,
    incomingPrice: parseNumber(row.incomingPrice),
    openingQty: parseNumber(row.openingQty),
    openingSum: parseNumber(row.openingSum),
    inQty: parseNumber(row.inQty),
    inSum: parseNumber(row.inSum),
    outQty: parseNumber(row.outQty),
    outSum: parseNumber(row.outSum),
    closingQty: parseNumber(row.closingQty),
    closingSum: parseNumber(row.closingSum),
  };
}

function normalizeResponseTotals(
  totals?: SupplierProductTurnoverApiTotals,
): SupplierProductTurnoverTotals {
  if (!totals) return EMPTY_TOTALS;
  return {
    openingQty: parseNumber(totals.openingQty),
    openingSum: parseNumber(totals.openingSum),
    inQty: parseNumber(totals.inQty),
    inSum: parseNumber(totals.inSum),
    outQty: parseNumber(totals.outQty),
    outSum: parseNumber(totals.outSum),
    closingQty: parseNumber(totals.closingQty),
    closingSum: parseNumber(totals.closingSum),
  };
}

function sumRows(rows: SupplierProductTurnoverRow[]): SupplierProductTurnoverTotals {
  return rows.reduce(
    (acc, row) => ({
      openingQty: acc.openingQty + row.openingQty,
      openingSum: acc.openingSum + row.openingSum,
      inQty: acc.inQty + row.inQty,
      inSum: acc.inSum + row.inSum,
      outQty: acc.outQty + row.outQty,
      outSum: acc.outSum + row.outSum,
      closingQty: acc.closingQty + row.closingQty,
      closingSum: acc.closingSum + row.closingSum,
    }),
    { ...EMPTY_TOTALS },
  );
}

function resolveTotals(input: {
  rows: SupplierProductTurnoverRow[];
  apiTotals: SupplierProductTurnoverTotals;
}): SupplierProductTurnoverTotals {
  const hasApiTotals =
    input.apiTotals.openingQty !== 0 ||
    input.apiTotals.openingSum !== 0 ||
    input.apiTotals.inQty !== 0 ||
    input.apiTotals.inSum !== 0 ||
    input.apiTotals.outQty !== 0 ||
    input.apiTotals.outSum !== 0 ||
    input.apiTotals.closingQty !== 0 ||
    input.apiTotals.closingSum !== 0;
  return hasApiTotals ? input.apiTotals : sumRows(input.rows);
}

function dedupeRows(rows: SupplierProductTurnoverRow[]): SupplierProductTurnoverRow[] {
  const seen = new Set<string>();
  const result: SupplierProductTurnoverRow[] = [];
  for (const row of rows) {
    const key = `${row.id}:${row.product}:${row.batch ?? ''}`;
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(row);
  }
  return result;
}

function defaultDateRange() {
  const now = new Date();
  const from = new Date(now.getFullYear(), now.getMonth(), 1);
  return {
    from: toYmdLocal(from),
    to: toYmdLocal(now),
  };
}

async function fetchSupplierProductTurnover(input: {
  dateFrom: string;
  dateTo: string;
  supplierQuery: string;
  productQuery: string;
}): Promise<{ rows: SupplierProductTurnoverRow[]; totals: SupplierProductTurnoverTotals } | null> {
  const params = new URLSearchParams({
    page: '1',
    limit: '500',
    dateFrom: input.dateFrom,
    dateTo: input.dateTo,
  });
  const supplierQuery = input.supplierQuery.trim();
  if (supplierQuery) params.set('supplierQuery', supplierQuery);
  const productQuery = input.productQuery.trim();
  if (productQuery) params.set('productQuery', productQuery);

  const response = await fetch(
    `${gatewayApiBase()}/reports/supplier-product-turnover?${params.toString()}`,
    { credentials: 'include' },
  ).catch(() => null);
  if (!response?.ok) return null;

  const payload = (await response.json().catch(() => null)) as SupplierProductTurnoverApiResponse | null;
  if (!payload) return null;

  const rows = Array.isArray(payload.rows) ? payload.rows.map(normalizeResponseRow) : [];
  const totals = normalizeResponseTotals(payload.totals);
  return { rows, totals };
}

export function ReportsSupplierProductTurnoverPage() {
  const range = defaultDateRange();
  const [dateFrom, setDateFrom] = useState(range.from);
  const [dateTo, setDateTo] = useState(range.to);
  const [supplierQuery, setSupplierQuery] = useState('');
  const [productQuery, setProductQuery] = useState('');
  const [rows, setRows] = useState<SupplierProductTurnoverRow[]>([]);
  const [apiTotals, setApiTotals] = useState<SupplierProductTurnoverTotals>(EMPTY_TOTALS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError('');
      const result =
        (await fetchSupplierProductTurnover({
          dateFrom,
          dateTo,
          supplierQuery,
          productQuery,
        })) ?? EMPTY_FETCH_RESULT;
      if (cancelled) return;

      if (!result || !Array.isArray(result.rows)) {
        setRows([]);
        setApiTotals(EMPTY_TOTALS);
        setError("Hisobot ma'lumotini yuklab bo'lmadi");
        setLoading(false);
        return;
      }

      setRows(dedupeRows(result.rows));
      setApiTotals(result.totals ?? EMPTY_TOTALS);
      setLoading(false);
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [dateFrom, dateTo, supplierQuery, productQuery]);

  const totals = useMemo(
    () => resolveTotals({ rows, apiTotals }),
    [apiTotals, rows],
  );

  return (
    <section className="space-y-4">
      <PageHeader
        title="Ta'minotchi tovar aylanmasi"
        description="Ta'minotchilar bo'yicha tovar aylanmasi hisoboti."
        icon={
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M4 7h16M4 12h16M4 17h10"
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
          { label: "Ta'minotchi tovar aylanmasi" },
        ]}
      />

      <FilterContainer>
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-[300px] flex-1">
            <DateRangePicker
              from={dateFrom}
              to={dateTo}
              onFromChange={setDateFrom}
              onToChange={setDateTo}
            />
          </div>

          <div className="min-w-[240px] flex-1">
            <SearchSelectInput
              label="Ta'minotchi"
              value={supplierQuery}
              onChange={setSupplierQuery}
              placeholder="Ta'minotchi nomi yoki telefoni"
            />
          </div>

          <div className="min-w-[240px] flex-1">
            <SearchSelectInput
              label="Tovar"
              value={productQuery}
              onChange={setProductQuery}
              placeholder="Tovar nomi yoki kodi"
            />
          </div>
        </div>
      </FilterContainer>

      <div
        className="overflow-x-auto rounded-lg border"
        style={{ borderColor: 'var(--color-slate-border)' }}
      >
        <table className="min-w-[1500px] w-full border-collapse text-sm">
          <thead style={{ backgroundColor: 'var(--color-panel)' }}>
            <tr>
              <th rowSpan={2} className="border px-3 py-2 text-left" style={thStyle}>Mahsulot</th>
              <th rowSpan={2} className="border px-3 py-2 text-left" style={thStyle}>Partiya</th>
              <th rowSpan={2} className="border px-3 py-2 text-right" style={thStyle}>Kirim narxi</th>
              <th colSpan={2} className="border px-3 py-2 text-center" style={thStyle}>Boshlang'ich qoldiq</th>
              <th colSpan={2} className="border px-3 py-2 text-center" style={thStyle}>Kirim</th>
              <th colSpan={2} className="border px-3 py-2 text-center" style={thStyle}>Chiqim</th>
              <th colSpan={2} className="border px-3 py-2 text-center" style={thStyle}>Oxirgi qoldiq</th>
            </tr>
            <tr>
              <th className="border px-3 py-2 text-right" style={thStyle}>Miqdor</th>
              <th className="border px-3 py-2 text-right" style={thStyle}>Summasi</th>
              <th className="border px-3 py-2 text-right" style={thStyle}>Miqdor</th>
              <th className="border px-3 py-2 text-right" style={thStyle}>Summasi</th>
              <th className="border px-3 py-2 text-right" style={thStyle}>Miqdor</th>
              <th className="border px-3 py-2 text-right" style={thStyle}>Summasi</th>
              <th className="border px-3 py-2 text-right" style={thStyle}>Miqdor</th>
              <th className="border px-3 py-2 text-right" style={thStyle}>Summasi</th>
            </tr>
          </thead>

          <tbody style={{ backgroundColor: 'var(--color-panel-strong)' }}>
            <tr style={{ backgroundColor: 'var(--color-panel)' }}>
              <td colSpan={3} className="border px-3 py-2 font-semibold text-left" style={tdStyle}>
                Jami
              </td>
              <td className="border px-3 py-2 text-right font-semibold" style={tdStyle}>{formatQty(totals.openingQty)}</td>
              <td className="border px-3 py-2 text-right font-semibold" style={tdStyle}>{formatMoney(totals.openingSum)}</td>
              <td className="border px-3 py-2 text-right font-semibold" style={tdStyle}>{formatQty(totals.inQty)}</td>
              <td className="border px-3 py-2 text-right font-semibold" style={tdStyle}>{formatMoney(totals.inSum)}</td>
              <td className="border px-3 py-2 text-right font-semibold" style={tdStyle}>{formatQty(totals.outQty)}</td>
              <td className="border px-3 py-2 text-right font-semibold" style={tdStyle}>{formatMoney(totals.outSum)}</td>
              <td className="border px-3 py-2 text-right font-semibold" style={tdStyle}>{formatQty(totals.closingQty)}</td>
              <td className="border px-3 py-2 text-right font-semibold" style={tdStyle}>{formatMoney(totals.closingSum)}</td>
            </tr>

            {loading ? (
              <tr>
                <td colSpan={11} className="border px-3 py-8 text-center" style={tdStyle}>
                  Yuklanmoqda...
                </td>
              </tr>
            ) : null}

            {!loading && rows.length === 0 ? (
              <tr>
                <td colSpan={11} className="border px-3 py-8 text-center" style={tdStyle}>
                  Ma'lumot topilmadi
                </td>
              </tr>
            ) : null}

            {!loading && rows.length > 0
              ? rows.map((row) => (
                  <tr key={`${row.id}:${row.product}:${row.batch ?? ''}`} className="hover:bg-[var(--color-panel)]">
                    <td className="border px-3 py-2" style={tdStyle}>{row.product}</td>
                    <td className="border px-3 py-2" style={tdStyle}>{row.batch ?? '-'}</td>
                    <td className="border px-3 py-2 text-right" style={tdStyle}>{formatMoney(row.incomingPrice)}</td>
                    <td className="border px-3 py-2 text-right" style={tdStyle}>{formatQty(row.openingQty)}</td>
                    <td className="border px-3 py-2 text-right" style={tdStyle}>{formatMoney(row.openingSum)}</td>
                    <td className="border px-3 py-2 text-right" style={tdStyle}>{formatQty(row.inQty)}</td>
                    <td className="border px-3 py-2 text-right" style={tdStyle}>{formatMoney(row.inSum)}</td>
                    <td className="border px-3 py-2 text-right" style={tdStyle}>{formatQty(row.outQty)}</td>
                    <td className="border px-3 py-2 text-right" style={tdStyle}>{formatMoney(row.outSum)}</td>
                    <td className="border px-3 py-2 text-right" style={tdStyle}>{formatQty(row.closingQty)}</td>
                    <td className="border px-3 py-2 text-right" style={tdStyle}>{formatMoney(row.closingSum)}</td>
                  </tr>
                ))
              : null}
          </tbody>
        </table>
      </div>

      {error ? (
        <Typography variant="caption" tone="warning">
          {error}
        </Typography>
      ) : null}
    </section>
  );
}

const thStyle = { borderColor: 'var(--color-slate-border)' } as const;
const tdStyle = { borderColor: 'var(--color-slate-border)' } as const;
