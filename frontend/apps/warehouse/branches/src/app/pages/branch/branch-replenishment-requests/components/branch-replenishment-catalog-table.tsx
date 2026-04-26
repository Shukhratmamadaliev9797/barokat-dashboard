import { Button } from '@frontend-nx2/ui';
import type { CSSProperties, MouseEvent } from 'react';
import type { BookVariantSearchItem } from '../types';
import { formatMoney, toNumber } from '../utils';

type Props = {
  inputStyle: CSSProperties;
  isSearching: boolean;
  pagedCatalogItems: Array<BookVariantSearchItem & { authorId?: number | null; publisherId?: number | null; categoryId?: number | null }>;
  catalogPage: number;
  catalogTotalPages: number;
  setCatalogPage: (next: number | ((prev: number) => number)) => void;
  quickAddLine: (item: BookVariantSearchItem) => void;
  openVariantModal: (item: BookVariantSearchItem) => Promise<void>;
};

export function BranchReplenishmentCatalogTable({
  inputStyle,
  isSearching,
  pagedCatalogItems,
  catalogPage,
  catalogTotalPages,
  setCatalogPage,
  quickAddLine,
  openVariantModal,
}: Props) {
  return (
    <div className="space-y-3">
      <div
        className="min-h-[420px] overflow-x-auto rounded-lg border"
        style={{
          borderColor: 'var(--color-slate-border)',
          backgroundColor: 'var(--color-panel-strong)',
        }}
      >
        <table className="min-w-full text-sm">
          <thead style={{ backgroundColor: 'var(--color-panel)' }}>
            <tr>
              <th className="px-3 py-2 text-left">Kitob nomi</th>
              <th className="px-3 py-2 text-right">Qoldiq</th>
              <th className="px-3 py-2 text-right">Narx</th>
              <th className="px-3 py-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {pagedCatalogItems.length === 0 ? (
              <tr>
                <td className="px-3 py-3 text-center text-xs" colSpan={4}>
                  {isSearching ? 'Qidirilmoqda...' : 'Mos mahsulot topilmadi'}
                </td>
              </tr>
            ) : (
              pagedCatalogItems.map((item) => {
                const stock = toNumber(item.currentStock);
                const isOut = stock <= 0;
                return (
                  <tr
                    key={item.id}
                    className="cursor-pointer border-t transition hover:brightness-110"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                    onClick={() => void openVariantModal(item)}
                  >
                    <td className="px-3 py-2">{item.productName?.trim() || item.title}</td>
                    <td className="px-3 py-2 text-right" style={isOut ? { color: 'var(--color-red)' } : undefined}>{stock}</td>
                    <td className="px-3 py-2 text-right">{formatMoney(item.wholesalePrice)}</td>
                    <td className="px-3 py-2 text-right">
                      <Button
                        type="button"
                        label={isOut ? "Qoldiq yo'q" : "Qo'shish"}
                        tone={isOut ? 'neutral' : 'primary'}
                        size="sm"
                        disabled={isOut}
                        onClick={(event: MouseEvent<HTMLButtonElement>) => {
                          event.stopPropagation();
                          quickAddLine(item);
                        }}
                      />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {isSearching && pagedCatalogItems.length > 0 ? (
        <div className="text-xs opacity-70">Qidiruv yangilanmoqda...</div>
      ) : null}

      {catalogTotalPages > 1 ? (
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            className="h-8 rounded-lg border px-3 text-xs"
            style={inputStyle}
            onClick={() => setCatalogPage((prev) => Math.max(prev - 1, 1))}
            disabled={catalogPage <= 1}
          >
            Oldingi
          </button>
          <div className="text-xs opacity-80">{catalogPage} / {catalogTotalPages}</div>
          <button
            type="button"
            className="h-8 rounded-lg border px-3 text-xs"
            style={inputStyle}
            onClick={() => setCatalogPage((prev) => Math.min(prev + 1, catalogTotalPages))}
            disabled={catalogPage >= catalogTotalPages}
          >
            Keyingi
          </button>
        </div>
      ) : null}
    </div>
  );
}
