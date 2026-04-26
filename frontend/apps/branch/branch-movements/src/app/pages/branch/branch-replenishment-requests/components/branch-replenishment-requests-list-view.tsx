import {
  ActionsDropdown,
  DateRangePicker,
  FilterContainer,
  FilterField,
  FilterResetButton,
  InfoListTable,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import type { CSSProperties } from 'react';
import { useMemo } from 'react';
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
  fromDate: string;
  inputStyle: CSSProperties;
  listSearch: string;
  loading: boolean;
  openActionsMenu: ActionsMenuState;
  requests: ReplenishmentRequestResponse[];
  sectionStyle: CSSProperties;
  setActiveRequestTab: (value: RequestListTabKey) => void;
  setFromDate: (value: string) => void;
  setListSearch: (value: string) => void;
  setOpenActionsMenu: (value: ActionsMenuState) => void;
  setToDate: (value: string) => void;
  toDate: string;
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
    fromDate,
    inputStyle,
    listSearch,
    loading,
    openActionsMenu,
    requests,
    sectionStyle,
    setActiveRequestTab,
    setFromDate,
    setListSearch,
    setOpenActionsMenu,
    setToDate,
    toDate,
    getRequestTotalQuantity,
    getRequestTotalAmount,
    cancelRequest,
  } = props;

  const tabIconColor = (tab: RequestListTabKey) => {
    switch (tab) {
      case 'submitted':
        return 'var(--color-warning, #f59e0b)';
      case 'approved':
        return 'var(--color-success, #22c55e)';
      case 'fulfilled':
        return '#3b82f6';
      case 'cancelled':
        return 'var(--color-danger, #ef4444)';
      default:
        return 'currentColor';
    }
  };

  const activeBackground = (tab: RequestListTabKey) => {
    switch (tab) {
      case 'submitted':
        return 'color-mix(in srgb, var(--color-warning, #f59e0b) 18%, var(--color-panel))';
      case 'approved':
        return 'color-mix(in srgb, var(--color-success, #22c55e) 18%, var(--color-panel))';
      case 'fulfilled':
        return 'color-mix(in srgb, #3b82f6 18%, var(--color-panel))';
      case 'cancelled':
        return 'color-mix(in srgb, var(--color-danger, #ef4444) 18%, var(--color-panel))';
      default:
        return 'var(--color-panel)';
    }
  };

  const renderTabIcon = (tab: RequestListTabKey) => {
    switch (tab) {
      case 'submitted':
        return (
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M12 8v4l2.5 2.5M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'approved':
        return (
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="m5 13 4 4L19 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'fulfilled':
        return (
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M3 7h11v9H3zM14 10h3l4 4v2h-7zM7 19a1 1 0 1 0 0-.01M17 19a1 1 0 1 0 0-.01"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'cancelled':
        return (
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="m15 9-6 6m0-6 6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
          </svg>
        );
      default:
        return null;
    }
  };

  const columns = useMemo<InfoListTableColumn<ReplenishmentRequestResponse>[]>(
    () => [
      {
        key: 'requestNumber',
        header: 'Buyurtma raqami',
        align: 'center',
        renderCell: (row) => row.requestNumber,
      },
      {
        key: 'requestedAt',
        header: 'Sana',
        align: 'center',
        renderCell: (row) => formatDateTime(row.requestedAt),
      },
      {
        key: 'totalQuantity',
        header: 'Nechta miqdor',
        align: 'center',
        renderCell: (row) => getRequestTotalQuantity(row),
      },
      {
        key: 'totalAmount',
        header: 'Umumiy summa',
        align: 'center',
        renderCell: (row) => formatMoney(getRequestTotalAmount(row)),
      },
      {
        key: 'status',
        header: 'Status',
        align: 'center',
        renderCell: (row) => formatRequestStatus(row.status),
      },
      {
        key: 'actions',
        header: 'Actions',
        align: 'center',
        renderCell: (row) =>
          row.status === 'submitted' ? (
            <button
              type="button"
              aria-label="Actions"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors hover:brightness-110"
              style={inputStyle}
              onClick={(event) => {
                event.stopPropagation();
                const rect = event.currentTarget.getBoundingClientRect();
                setOpenActionsMenu({
                  id: row.id,
                  top: rect.top + rect.height / 2,
                  left: rect.left - 8,
                });
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                <path
                  d="M12 5v.01M12 12v.01M12 19v.01"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          ) : (
            <span className="text-xs opacity-65">-</span>
          ),
      },
    ],
    [getRequestTotalAmount, getRequestTotalQuantity, inputStyle, setOpenActionsMenu],
  );

  return (
    <>
      <FilterContainer>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '12px' }}>
          <div style={{ flex: '1 1 320px', minWidth: '240px' }}>
            <FilterField label="Qidiruv">
              <input
                value={listSearch}
                onChange={(event) => setListSearch(event.target.value)}
                placeholder="Buyurtma raqami, status yoki sana..."
                className="h-10 w-full rounded-xl border px-3 text-sm outline-none"
                style={inputStyle}
              />
            </FilterField>
          </div>

          <div style={{ flex: '0 1 280px', minWidth: '220px' }}>
            <DateRangePicker
              from={fromDate}
              to={toDate}
              onFromChange={setFromDate}
              onToChange={setToDate}
              className="min-w-0"
            />
          </div>

          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'flex-end' }}>
            <FilterResetButton
              onClick={() => {
                setListSearch('');
                setFromDate('');
                setToDate('');
              }}
              ariaLabel="reset-branch-requests-filters"
            />
          </div>
        </div>
      </FilterContainer>

      <div
        className="inline-flex max-w-full overflow-x-auto rounded-lg border"
        style={sectionStyle}
      >
        {REQUEST_LIST_TABS.map((tab, index) => {
          const isActive = activeRequestTab === tab.key;
          const iconColor = tabIconColor(tab.key);
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveRequestTab(tab.key)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                index < REQUEST_LIST_TABS.length - 1 ? 'border-r' : ''
              }`}
              style={{
                borderColor: 'var(--color-slate-border)',
                backgroundColor: isActive ? activeBackground(tab.key) : 'var(--color-panel)',
                color: 'var(--color-title)',
                boxShadow: isActive ? `inset 0 -2px 0 ${iconColor}` : 'none',
              }}
            >
              <span style={{ color: iconColor }}>{renderTabIcon(tab.key)}</span>
              {tab.label}
            </button>
          );
        })}
      </div>

      <InfoListTable
        columns={columns}
        rows={filteredRequests}
        rowKey={(row) => row.id}
        isLoading={loading}
        loadingLabel="Yuklanmoqda..."
        emptyLabel="Tanlangan filter bo'yicha buyurtmalar topilmadi."
        onRowClick={(row) => navigate(`/branch/requests/${row.id}?tab=${activeRequestTab}`)}
        usePagination
        pageSize={12}
      />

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
