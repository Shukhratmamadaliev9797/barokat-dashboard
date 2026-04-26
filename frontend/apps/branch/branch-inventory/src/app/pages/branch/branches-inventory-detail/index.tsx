import {
  BackButton,
  ContainerCard,
  GlobalErrorState,
  GlobalLoadingState,
  InfoListTable,
  PageHeader,
  SectionContainer,
  Typography,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';
import { gatewayApiBase } from '../branches-inventory/services';

type VariantResponse = {
  id: number;
  bookId?: number | null;
  code?: string | null;
  barcode?: string | null;
  coverType?: string | null;
  writtenLanguageId?: number | null;
  contentLanguageId?: number | null;
  authorId?: number | null;
  publisherId?: number | null;
  categoryId?: number | null;
  subCategoryId?: number | null;
  imageUrl?: string | null;
  imageUrls?: string[] | null;
  title?: string | null;
  productName?: string | null;
};

type BookResponse = {
  id: number;
  title?: string | null;
  productName?: string | null;
  description?: string | null;
  itemType?: string | null;
  categoryId?: number | null;
};

type InventoryLineResponse = {
  id: number;
  bookVariantId: number;
  onHandQuantity?: number | string | null;
  warehousePurchasePrice?: number | string | null;
  sellingPrice?: number | string | null;
};

type BaseOption = { id: number; name?: string | null };
type VariantSearchMeta = {
  id: number;
  authorName?: string | null;
  publisherName?: string | null;
  categoryName?: string | null;
  subCategoryName?: string | null;
  writtenLanguageName?: string | null;
  contentLanguageName?: string | null;
  imageUrl?: string | null;
};

type DetailState = {
  variant: VariantResponse | null;
  book: BookResponse | null;
  line: InventoryLineResponse | null;
  searchMeta: VariantSearchMeta | null;
  transfers: TransferRow[];
};

type ReplenishmentLine = {
  bookVariantId?: number;
  requestedQuantity?: number | null;
  fulfilledQuantity?: number | null;
  transferUnitPrice?: number | string | null;
};

type ReplenishmentRequest = {
  id: number;
  requestNumber?: string | null;
  status?: string | null;
  requestedAt?: string | null;
  fulfilledAt?: string | null;
  sourceWarehouseId?: number | null;
  lines?: ReplenishmentLine[] | null;
};

type TransferRow = {
  id: string;
  requestNumber: string;
  status: string;
  date: string;
  sourceWarehouse: string;
  quantity: number;
  unitPrice: number;
  total: number;
};

async function readJson<T>(response: Response) {
  return (await response.json().catch(() => null)) as T | null;
}

function extractArrayPayload<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (payload && typeof payload === 'object') {
    const candidate = payload as Record<string, unknown>;
    const nested =
      candidate.items ?? candidate.data ?? candidate.results ?? candidate.rows;
    if (Array.isArray(nested)) return nested as T[];
  }
  return [];
}

function extractObjectPayload<T>(payload: unknown): T | null {
  if (!payload || typeof payload !== 'object') return null;
  if (Array.isArray(payload)) return null;
  const candidate = payload as Record<string, unknown>;
  const nested = candidate.data;
  if (nested && typeof nested === 'object' && !Array.isArray(nested)) {
    return nested as T;
  }
  return candidate as T;
}

function toMoney(value: unknown) {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return '0';
  return new Intl.NumberFormat('uz-UZ').format(num);
}

function toLabel(value: unknown) {
  const text = String(value ?? '').trim();
  return text || '-';
}

const apiBase = gatewayApiBase();
const apiOrigin = apiBase.replace(/\/api\/?$/, '');

function resolveImageCandidates(url: string): string[] {
  const clean = String(url || '').trim();
  if (!clean) return [];
  if (/^https?:\/\//i.test(clean)) return [clean];
  const normalized = clean.startsWith('/') ? clean : `/${clean}`;
  return [`${apiBase}${normalized}`, `${apiOrigin}${normalized}`, normalized];
}

async function fetchVariantSearchMeta(
  variant: VariantResponse,
): Promise<VariantSearchMeta | null> {
  const q =
    String(variant.code || '').trim() ||
    String(variant.barcode || '').trim() ||
    String(variant.productName || '').trim() ||
    String(variant.title || '').trim();

  if (!q) return null;

  const response = await fetch(
    `${gatewayApiBase()}/book-variants/search?q=${encodeURIComponent(q)}&limit=50`,
    { credentials: 'include' },
  );
  if (!response.ok) return null;

  const payload = await readJson<unknown>(response);
  const rows = extractArrayPayload<VariantSearchMeta>(payload);
  if (rows.length === 0) return null;

  const byId = rows.find((item) => Number(item.id) === Number(variant.id));
  return byId ?? rows[0] ?? null;
}

export function BranchesInventoryDetailPage() {
  const navigate = useNavigate();
  const params = useParams<{ id: string }>();
  const variantId = Number(params.id);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [state, setState] = useState<DetailState>({
    variant: null,
    book: null,
    line: null,
    searchMeta: null,
    transfers: [],
  });

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      if (!Number.isFinite(variantId) || variantId <= 0) {
        setError("Noto'g'ri inventory identifikatori");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError('');

      try {
        const [variantRes, lineRes, transfersRes] = await Promise.all([
          fetch(`${gatewayApiBase()}/book-variants/${variantId}`, {
            credentials: 'include',
          }),
          fetch(`${gatewayApiBase()}/branch/inventory/${variantId}`, {
            credentials: 'include',
          }),
          fetch(`${gatewayApiBase()}/branch/replenishment-requests?status=delivered`, {
            credentials: 'include',
          }),
        ]);

        if (!variantRes.ok) {
          throw new Error("Mahsulot ma'lumoti topilmadi");
        }

        const variantPayload = await readJson<unknown>(variantRes);
        const variant = extractObjectPayload<VariantResponse>(variantPayload);
        if (!variant) {
          throw new Error("Mahsulot ma'lumoti topilmadi");
        }

        const line = lineRes.ok
          ? extractObjectPayload<InventoryLineResponse>(
              await readJson<unknown>(lineRes),
            )
          : null;

        const bookId = Number(variant.bookId);
        const book =
          Number.isFinite(bookId) && bookId > 0
            ? await (async () => {
                const response = await fetch(`${gatewayApiBase()}/books/${bookId}`, {
                  credentials: 'include',
                });
                if (!response.ok) return null;
                const payload = await readJson<unknown>(response);
                return extractObjectPayload<BookResponse>(payload);
              })()
            : null;

        const searchMeta = await fetchVariantSearchMeta(variant);

        const transfersPayload = transfersRes.ok
          ? await readJson<unknown>(transfersRes)
          : null;
        const transferRequests = extractArrayPayload<ReplenishmentRequest>(transfersPayload);
        const transfers = transferRequests
          .filter((req) => {
            const status = String(req.status || '').toLowerCase();
            return status === 'delivered' || status === 'fulfilled';
          })
          .flatMap((req) => {
            const reqDate = String(req.fulfilledAt || req.requestedAt || '').trim();
            const reqNumber = String(req.requestNumber || `BRR-${req.id || ''}`).trim();
            const sourceWarehouse = Number(req.sourceWarehouseId || 0);
            const lines = Array.isArray(req.lines) ? req.lines : [];
            return lines
              .filter((line) => Number(line.bookVariantId) === variantId)
              .map((line, index) => {
                const qtyRaw = Number(line.fulfilledQuantity ?? line.requestedQuantity ?? 0);
                const quantity = Number.isFinite(qtyRaw) && qtyRaw > 0 ? qtyRaw : 0;
                const unitPriceRaw = Number(line.transferUnitPrice ?? 0);
                const unitPrice =
                  Number.isFinite(unitPriceRaw) && unitPriceRaw > 0 ? unitPriceRaw : 0;
                return {
                  id: `${req.id}-${index}-${variantId}`,
                  requestNumber: reqNumber,
                  status: "Yetkazilgan",
                  date: reqDate,
                  sourceWarehouse:
                    sourceWarehouse > 0 ? `Asosiy ombor #${sourceWarehouse}` : 'Asosiy ombor',
                  quantity,
                  unitPrice,
                  total: Number((quantity * unitPrice).toFixed(2)),
                } satisfies TransferRow;
              });
          })
          .sort((a, b) => {
            const left = Date.parse(a.date || '');
            const right = Date.parse(b.date || '');
            return (Number.isFinite(right) ? right : 0) - (Number.isFinite(left) ? left : 0);
          });

        if (!mounted) return;
        setState({
          variant,
          line: line ?? null,
          book: book ?? null,
          searchMeta,
          transfers,
        });
      } catch (e) {
        if (!mounted) return;
        setError(
          e instanceof Error ? e.message : "Sahifa ma'lumotlarini yuklab bo'lmadi",
        );
      } finally {
        if (mounted) setLoading(false);
      }
    };

    void load();
    return () => {
      mounted = false;
    };
  }, [variantId]);

  const imageUrls = useMemo(() => {
    const raw = state.variant?.imageUrls;
    if (Array.isArray(raw) && raw.length > 0) {
      return raw.map((item) => String(item || '').trim()).filter(Boolean);
    }
    const single = String(state.variant?.imageUrl || '').trim();
    if (single) return [single];
    const searchSingle = String(state.searchMeta?.imageUrl || '').trim();
    return searchSingle ? [searchSingle] : [];
  }, [state.searchMeta?.imageUrl, state.variant?.imageUrl, state.variant?.imageUrls]);

  if (loading) return <GlobalLoadingState rows={2} />;
  if (error) {
    return (
      <GlobalErrorState
        description={error}
        retryLabel="Qayta urinish"
        onRetry={() => window.location.reload()}
      />
    );
  }

  const title = toLabel(state.book?.productName || state.book?.title || state.variant?.code);
  const transferColumns: InfoListTableColumn<TransferRow>[] = [
    {
      key: 'date',
      header: 'Sana',
      renderCell: (row) => {
        const value = String(row.date || '').trim();
        if (!value) return '-';
        const parsed = Date.parse(value);
        if (!Number.isFinite(parsed)) return value;
        return new Intl.DateTimeFormat('uz-UZ', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date(parsed));
      },
    },
    {
      key: 'requestNumber',
      header: "O'tkazma raqami",
      renderCell: (row) => row.requestNumber,
    },
    {
      key: 'sourceWarehouse',
      header: 'Manba',
      renderCell: (row) => row.sourceWarehouse,
    },
    {
      key: 'quantity',
      header: 'Miqdor',
      align: 'right',
      renderCell: (row) => toMoney(row.quantity),
    },
    {
      key: 'unitPrice',
      header: "O'tkazma narx",
      align: 'right',
      renderCell: (row) => `${toMoney(row.unitPrice)} UZS`,
    },
    {
      key: 'total',
      header: 'Jami',
      align: 'right',
      renderCell: (row) => `${toMoney(row.total)} UZS`,
    },
  ];

  return (
    <section className="space-y-4">
      <PageHeader
        title={title}
        description="Branch inventaridagi mahsulot tafsilotlari."
        breadcrumbItems={[
          { label: 'Inventar', onClick: () => navigate('/branch/inventory') },
          { label: 'Tafsilot' },
        ]}
        action={<BackButton onClick={() => navigate('/branch/inventory')} />}
      />

      <SectionContainer label="Umumiy ma'lumotlar">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          <Info label="Kod" value={toLabel(state.variant?.code)} />
          <Info label="Shtrix kod" value={toLabel(state.variant?.barcode)} />
          <Info
            label="Turi"
            value={toLabel(state.book?.itemType === 'product' ? 'Tovar' : 'Kitob')}
          />
          <Info
            label="Muallif"
            value={toLabel(state.searchMeta?.authorName)}
          />
          <Info
            label="Nashriyot"
            value={toLabel(state.searchMeta?.publisherName)}
          />
          <Info
            label="Kategoriya"
            value={toLabel(state.searchMeta?.categoryName)}
          />
          <Info
            label="Yozuv tili"
            value={toLabel(state.searchMeta?.writtenLanguageName)}
          />
          <Info
            label="Kontent tili"
            value={toLabel(state.searchMeta?.contentLanguageName)}
          />
        </div>
      </SectionContainer>

      <SectionContainer label="Tavsif">
        <ContainerCard>
          <Typography variant="p" tone="muted">
            {toLabel(state.book?.description)}
          </Typography>
        </ContainerCard>
      </SectionContainer>

      <SectionContainer label="Rasmlar">
        <div className="flex flex-wrap gap-2">
          {imageUrls.length > 0 ? (
            <PhotoProvider>
              {imageUrls.map((url) => {
                const candidates = resolveImageCandidates(url);
                if (candidates.length === 0) return null;
                return (
                  <PhotoView key={url} src={candidates[0]}>
                    <img
                      src={candidates[0]}
                      data-fallbacks={JSON.stringify(candidates.slice(1))}
                      onError={(event) => {
                        const target = event.currentTarget;
                        const fallbacks = JSON.parse(
                          target.dataset.fallbacks || '[]',
                        ) as string[];
                        const next = fallbacks.shift();
                        if (!next) return;
                        target.dataset.fallbacks = JSON.stringify(fallbacks);
                        target.src = next;
                      }}
                      alt={title}
                      className="h-52 w-36 cursor-zoom-in rounded-lg border object-cover"
                      style={{
                        borderColor: 'var(--color-slate-border)',
                        width: '9rem',
                        minWidth: '9rem',
                        maxWidth: '9rem',
                        height: '13rem',
                        minHeight: '13rem',
                        maxHeight: '13rem',
                        objectFit: 'cover',
                        display: 'block',
                        flex: '0 0 auto',
                      }}
                      loading="lazy"
                    />
                  </PhotoView>
                );
              })}
            </PhotoProvider>
          ) : (
            <ContainerCard>
              <Typography variant="p" tone="muted">
                Rasm topilmadi
              </Typography>
            </ContainerCard>
          )}
        </div>
      </SectionContainer>

      <SectionContainer label="Qoldiq va narxlar">
        <div className="grid gap-3 md:grid-cols-3">
          <ContainerCard>
            <Typography variant="caption" tone="muted">
              Qoldiq
            </Typography>
            <Typography variant="label" tone="titleBright" className="mt-1 font-semibold">
              {toMoney(state.line?.onHandQuantity)}
            </Typography>
          </ContainerCard>
          <ContainerCard>
            <Typography variant="caption" tone="muted">
              Ombordan olingan narx
            </Typography>
            <Typography variant="label" tone="titleBright" className="mt-1 font-semibold">
              {toMoney(state.line?.warehousePurchasePrice)} UZS
            </Typography>
          </ContainerCard>
          <ContainerCard>
            <Typography variant="caption" tone="muted">
              Sotish narxi
            </Typography>
            <Typography variant="label" tone="titleBright" className="mt-1 font-semibold">
              {toMoney(state.line?.sellingPrice)} UZS
            </Typography>
          </ContainerCard>
        </div>
      </SectionContainer>

      <div className="space-y-2">
        <Typography variant="label" tone="title">
          O'tkazmalar ro'yxati
        </Typography>
        <InfoListTable
          columns={transferColumns}
          rows={state.transfers}
          rowKey={(row) => row.id}
          emptyLabel="Yetkazilgan o'tkazmalar topilmadi"
          showCodeColumn={false}
          usePagination={false}
        />
      </div>
    </section>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <ContainerCard className="space-y-1.5">
      <Typography variant="caption" tone="muted">
        {label}
      </Typography>
      <Typography variant="label" tone="titleBright" className="mt-1 font-semibold">
        {value}
      </Typography>
    </ContainerCard>
  );
}
