import { useEffect, useMemo, useRef, useState } from 'react';
import {
  FilterContainer,
  FilterField,
  FilterResetButton,
  FilterSelect,
  PageHeader,
  SearchSelectInput,
  Typography,
} from '@frontend-nx2/ui';

type ProductListMode = 'new' | 'hidden' | 'best' | 'all';

type BookVariantSearchApiRow = {
  id: number | string;
  code?: string | number | null;
  title?: string | null;
  productName?: string | null;
  authorName?: string | null;
  publisherName?: string | null;
  currentStock?: number | string | null;
};

type BookVariantFlagsApiRow = {
  id: number | string;
  isNewBook?: boolean;
  isBestSeller?: boolean;
  hideFromWebApp?: boolean;
};

type ProductListRow = {
  id: number;
  code: string;
  name: string;
  brand: string;
  publisher: string;
  currentStock: number;
};

type VariantFlags = {
  isNewBook: boolean;
  isBestSeller: boolean;
  hideFromWebApp: boolean;
};

const SEARCH_LIMIT = 50;
const SEARCH_MAX_ROWS = 1000;
const DEFAULT_FILTERS = { query: '', mode: 'all' as ProductListMode };

const MODE_OPTIONS: Array<{ value: ProductListMode; label: string }> = [
  { value: 'new', label: 'Yangi' },
  { value: 'hidden', label: 'Berkitilgan' },
  { value: 'best', label: "Ko'p sotilgan" },
  { value: 'all', label: 'Hammasi' },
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

function normalizeText(value: unknown, fallback = '-'): string {
  const text = String(value ?? '').trim();
  return text.length > 0 ? text : fallback;
}

function parseNumber(value: unknown): number {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

function normalizeSearchRows(rows: BookVariantSearchApiRow[]): ProductListRow[] {
  const deduped = new Map<number, ProductListRow>();
  for (const row of rows) {
    const id = parseNumber(row.id);
    if (id <= 0 || deduped.has(id)) continue;
    deduped.set(id, {
      id,
      code: normalizeText(row.code, '-'),
      name: normalizeText(row.productName ?? row.title, `Variant #${id}`),
      brand: normalizeText(row.authorName, '-'),
      publisher: normalizeText(row.publisherName, '-'),
      currentStock: parseNumber(row.currentStock),
    });
  }
  return [...deduped.values()];
}

async function fetchVariantFlags(): Promise<Map<number, VariantFlags>> {
  const response = await fetch(`${gatewayApiBase()}/book-variants`, {
    credentials: 'include',
  }).catch(() => null);
  if (!response?.ok) return new Map();

  const payload = (await response.json().catch(() => [])) as BookVariantFlagsApiRow[];
  if (!Array.isArray(payload)) return new Map();

  const mapped = new Map<number, VariantFlags>();
  for (const row of payload) {
    const id = parseNumber(row.id);
    if (id <= 0) continue;
    mapped.set(id, {
      isNewBook: Boolean(row.isNewBook),
      isBestSeller: Boolean(row.isBestSeller),
      hideFromWebApp: Boolean(row.hideFromWebApp),
    });
  }
  return mapped;
}

async function fetchBookVariantSearchRows(input: {
  query: string;
}): Promise<ProductListRow[] | null> {
  const normalizedQuery = input.query.trim();
  const rows: BookVariantSearchApiRow[] = [];

  for (let offset = 0; offset < SEARCH_MAX_ROWS; offset += SEARCH_LIMIT) {
    const params = new URLSearchParams({
      limit: String(SEARCH_LIMIT),
      offset: String(offset),
      hasIncoming: 'false',
    });
    if (normalizedQuery) params.set('q', normalizedQuery);

    const response = await fetch(
      `${gatewayApiBase()}/book-variants/search?${params.toString()}`,
      { credentials: 'include' },
    ).catch(() => null);
    if (!response?.ok) return null;

    const payload = (await response.json().catch(() => [])) as BookVariantSearchApiRow[];
    if (!Array.isArray(payload) || payload.length === 0) break;

    rows.push(...payload);
    if (payload.length < SEARCH_LIMIT) break;
  }

  return normalizeSearchRows(rows);
}

function filterByMode(
  rows: ProductListRow[],
  mode: ProductListMode,
  flagsById: Map<number, VariantFlags>,
): ProductListRow[] {
  if (mode === 'all') return rows;
  if (mode === 'hidden') {
    return rows.filter((row) => flagsById.get(row.id)?.hideFromWebApp);
  }
  if (mode === 'new') {
    return rows.filter((row) => flagsById.get(row.id)?.isNewBook);
  }
  return rows.filter((row) => flagsById.get(row.id)?.isBestSeller);
}

export function ReportsProductsListPage() {
  const [queryInput, setQueryInput] = useState('');
  const [selectedMode, setSelectedMode] = useState<ProductListMode>(DEFAULT_FILTERS.mode);
  const [debouncedQuery, setDebouncedQuery] = useState(DEFAULT_FILTERS.query);
  const [rows, setRows] = useState<ProductListRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const flagsRef = useRef<Map<number, VariantFlags> | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(queryInput.trim());
    }, 250);
    return () => {
      window.clearTimeout(timer);
    };
  }, [queryInput]);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError('');

      const flagsById = flagsRef.current ?? (await fetchVariantFlags());
      flagsRef.current = flagsById;

      const fetchedRows = await fetchBookVariantSearchRows({
        query: debouncedQuery,
      });
      if (cancelled) return;

      if (!fetchedRows) {
        setRows([]);
        setError("Mahsulotlar ro'yxatini yuklab bo'lmadi");
        setLoading(false);
        return;
      }

      setRows(filterByMode(fetchedRows, selectedMode, flagsById));
      setLoading(false);
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [debouncedQuery, selectedMode]);

  const hasActiveFilters =
    selectedMode !== DEFAULT_FILTERS.mode || debouncedQuery.length > 0;

  const subtitle = useMemo(() => {
    if (loading) return "Ma'lumotlar yuklanmoqda...";
    if (error) return error;
    return `Jami: ${rows.length} ta mahsulot`;
  }, [error, loading, rows.length]);

  const resetFilters = () => {
    setQueryInput(DEFAULT_FILTERS.query);
    setSelectedMode(DEFAULT_FILTERS.mode);
    setDebouncedQuery(DEFAULT_FILTERS.query);
    setError('');
  };

  return (
    <section className="space-y-4">
      <PageHeader
        title="Mahsulotlar ro'yhati"
        description="Mahsulot va kitob variantlari bo'yicha umumiy ro'yxat."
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
          { label: "Mahsulotlar ro'yhati" },
        ]}
      />

      <FilterContainer>
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-[280px] flex-1">
            <SearchSelectInput
              label="Qidiruv"
              value={queryInput}
              onChange={setQueryInput}
              placeholder="Kod yoki mahsulot nomi"
            />
          </div>

          <div className="min-w-[240px] w-[260px]">
            <FilterField label="Ko'rsatish turi">
              <FilterSelect
                value={selectedMode}
                onChange={(value: string) => setSelectedMode(value as ProductListMode)}
                options={MODE_OPTIONS.map((option) => ({
                  value: option.value,
                  label: option.label,
                }))}
              />
            </FilterField>
          </div>

          <FilterResetButton
            onClick={resetFilters}
            ariaLabel="products-list-reset"
            title="Filtrlarni tozalash"
            className={hasActiveFilters ? '' : 'opacity-60'}
          />
        </div>
      </FilterContainer>

      <div
        className="overflow-x-auto rounded-lg border"
        style={{ borderColor: 'var(--color-slate-border)' }}
      >
        <table className="min-w-[980px] w-full border-collapse text-sm">
          <thead style={{ backgroundColor: 'var(--color-panel)' }}>
            <tr>
              <th
                className="border px-3 py-2 text-right text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)', width: 140 }}
              >
                Kod
              </th>
              <th
                className="border px-3 py-2 text-left text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)' }}
              >
                Nomi
              </th>
              <th
                className="border px-3 py-2 text-left text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)', width: 240 }}
              >
                Muallif
              </th>
              <th
                className="border px-3 py-2 text-left text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)', width: 240 }}
              >
                Nashr
              </th>
            </tr>
          </thead>

          <tbody style={{ backgroundColor: 'var(--color-panel-strong)' }}>
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="border px-3 py-8 text-center"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {loading ? "Yuklanmoqda..." : error || "Ma'lumot topilmadi"}
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="hover:bg-[var(--color-panel)]">
                  <td
                    className="border px-3 py-2 text-right"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    {row.code}
                  </td>
                  <td
                    className="border px-3 py-2"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    {row.name}
                  </td>
                  <td
                    className="border px-3 py-2"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    {row.brand}
                  </td>
                  <td
                    className="border px-3 py-2"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    {row.publisher}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Typography as="p" variant="caption" tone={error ? 'warning' : 'muted'}>
        {subtitle}
      </Typography>
    </section>
  );
}
