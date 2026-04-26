import { ActionsDropdown, Card, Typography } from '@frontend-nx2/ui';
import type { CSSProperties } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  REQUEST_LIST_TABS,
  type ReplenishmentRequestResponse,
  type RequestListTabKey,
} from '../types';
import { formatDateTime, formatMoney, formatRequestStatus } from '../utils';

type ActionsMenuState = { id: number; top: number; left: number } | null;

type Props = {
  activeRequestTab: RequestListTabKey;
  cancellingRequestId: number | null;
  filteredRequests: ReplenishmentRequestResponse[];
  inputStyle: CSSProperties;
  listSearch: string;
  loading: boolean;
  openActionsMenu: ActionsMenuState;
  requests: ReplenishmentRequestResponse[];
  sectionStyle: CSSProperties;
  setActiveRequestTab: (value: RequestListTabKey) => void;
  setListSearch: (value: string) => void;
  setOpenActionsMenu: (value: ActionsMenuState) => void;
  getRequestTotalQuantity: (request: ReplenishmentRequestResponse) => number;
  getRequestTotalAmount: (request: ReplenishmentRequestResponse) => number;
  cancelRequest: (request: ReplenishmentRequestResponse) => Promise<void>;
};

export function BranchReplenishmentRequestsListView(props: Props) {
  const navigate = useNavigate();
  const {
    activeRequestTab,
    cancellingRequestId,
    filteredRequests,
    inputStyle,
    listSearch,
    loading,
    openActionsMenu,
    requests,
    sectionStyle,
    setActiveRequestTab,
    setListSearch,
    setOpenActionsMenu,
    getRequestTotalQuantity,
    getRequestTotalAmount,
    cancelRequest,
  } = props;

  return (
    <>
      <Card className="p-4" style={sectionStyle}>
        <div className="space-y-1">
          <Typography variant="label" tone="muted">Qidiruv</Typography>
          <input
            value={listSearch}
            onChange={(event) => setListSearch(event.target.value)}
            placeholder="Buyurtma raqami, status yoki sana..."
            className="h-10 w-full rounded-xl border px-3 text-sm outline-none"
            style={inputStyle}
          />
        </div>
      </Card>

      <div className="inline-flex max-w-full overflow-hidden rounded-xl border" style={inputStyle}>
        {REQUEST_LIST_TABS.map((tab, index) => {
          const isActive = activeRequestTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveRequestTab(tab.key)}
              className={`px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${index < REQUEST_LIST_TABS.length - 1 ? 'border-r' : ''}`}
              style={{
                borderColor: 'var(--color-slate-border)',
                backgroundColor: isActive ? 'var(--color-blue-primary)' : 'var(--color-panel)',
                color: isActive ? 'var(--color-white)' : 'var(--color-title)',
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <Card className="p-0" style={sectionStyle}>
        <div className="max-h-[560px] overflow-auto rounded-lg">
          <table className="min-w-full text-sm">
            <thead style={{ backgroundColor: 'var(--color-panel)' }}>
              <tr>
                {['Buyurtma raqami', 'Sana', 'Nechta miqdor', 'Umumiy summa', 'Status', 'Actions'].map((header) => (
                  <th key={header} className="px-3 py-2 text-center">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? <StateRow text="Yuklanmoqda..." /> : null}
              {!loading && filteredRequests.length === 0 ? <StateRow text="Buyurtmalar topilmadi" /> : null}
              {!loading
                ? filteredRequests.map((row) => (
                    <tr
                      key={row.id}
                      className="cursor-pointer border-t transition hover:brightness-110"
                      style={{ borderColor: 'var(--color-slate-border)' }}
                      onClick={() => navigate(`/branch/requests/${row.id}?tab=${activeRequestTab}`)}
                    >
                      <td className="px-3 py-2 text-center">{row.requestNumber}</td>
                      <td className="px-3 py-2 text-center">{formatDateTime(row.requestedAt)}</td>
                      <td className="px-3 py-2 text-center">{getRequestTotalQuantity(row)}</td>
                      <td className="px-3 py-2 text-center">{formatMoney(getRequestTotalAmount(row))}</td>
                      <td className="px-3 py-2 text-center">{formatRequestStatus(row.status)}</td>
                      <td className="px-3 py-2 text-center">
                        {row.status === 'submitted' ? (
                          <button
                            type="button"
                            aria-label="Actions"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors hover:brightness-110"
                            style={inputStyle}
                            onClick={(event) => {
                              event.stopPropagation();
                              const rect = event.currentTarget.getBoundingClientRect();
                              setOpenActionsMenu({ id: row.id, top: rect.top + rect.height / 2, left: rect.left - 8 });
                            }}
                          >
                            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                              <path d="M12 5v.01M12 12v.01M12 19v.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </button>
                        ) : <span className="text-xs opacity-65">-</span>}
                      </td>
                    </tr>
                  ))
                : null}
            </tbody>
          </table>
        </div>
      </Card>

      {openActionsMenu ? (
        <ActionsDropdown
          isOpen={true}
          position={{ top: openActionsMenu.top, left: openActionsMenu.left }}
          onClose={() => setOpenActionsMenu(null)}
          verticalAlign="center"
          items={[
            {
              key: 'delete',
              label: cancellingRequestId === openActionsMenu.id ? "O'chirilmoqda..." : "O'chirish",
              tone: 'danger',
              onClick: () => {
                const target = requests.find((item) => item.id === openActionsMenu.id);
                if (target) void cancelRequest(target);
              },
            },
          ]}
        />
      ) : null}
    </>
  );
}

function StateRow({ text }: { text: string }) {
  return (
    <tr>
      <td className="px-3 py-3 text-center text-xs" colSpan={6}>
        {text}
      </td>
    </tr>
  );
}
