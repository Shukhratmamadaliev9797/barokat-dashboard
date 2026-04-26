import { useNavigate } from 'react-router-dom';
import { PageHeader, Typography } from '@frontend-nx2/ui';
import { CustomerTurnoverFilters } from './components/customer-turnover-filters';
import { useCustomerTurnoverPage } from './hooks/use-customer-turnover-page';
import { formatCustomerTurnoverMoney } from './utils/customer-turnover.utils';

export function CustomerTurnoverPage() {
  const navigate = useNavigate();
  const page = useCustomerTurnoverPage();

  return (
    <section className="space-y-4">
      <PageHeader
        title="Xaridor oboroti"
        description="Xaridorlar bo'yicha umumiy oborot summasini ko'ring."
        icon={
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M4 12h16M4 6h16M4 18h10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
        breadcrumbItems={[
          { label: 'Asosiy ombor', onClick: () => navigate('/main-warehouse') },
          { label: 'Xisobotlar', onClick: () => navigate('/main-warehouse/reports') },
          { label: 'Xaridor oboroti' },
        ]}
      />

      <CustomerTurnoverFilters
        query={page.query}
        dateFrom={page.dateFrom}
        dateTo={page.dateTo}
        onQueryChange={page.setQuery}
        onDateFromChange={page.setDateFrom}
        onDateToChange={page.setDateTo}
      />

      {page.error ? (
        <Typography variant="caption" tone="warning">
          {page.error}
        </Typography>
      ) : null}

      <div
        className="overflow-x-auto rounded-lg border"
        style={{ borderColor: 'var(--color-slate-border)' }}
      >
        <table className="min-w-[760px] w-full border-collapse text-sm">
          <thead style={{ backgroundColor: 'var(--color-panel)' }}>
            <tr>
              <th
                className="border px-3 py-2 text-right text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)', width: 72 }}
              >
                #
              </th>
              <th
                className="border px-3 py-2 text-left text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)' }}
              >
                Ism
              </th>
              <th
                className="border px-3 py-2 text-left text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)', width: 220 }}
              >
                Telefon
              </th>
              <th
                className="border px-3 py-2 text-right text-base font-semibold"
                style={{ borderColor: 'var(--color-slate-border)', width: 260 }}
              >
                Umumiy oborot summasi
              </th>
            </tr>
          </thead>

          <tbody style={{ backgroundColor: 'var(--color-panel-strong)' }}>
            {page.rows.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="border px-3 py-8 text-center"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {page.loading ? 'Yuklanmoqda...' : 'Xaridorlar topilmadi'}
                </td>
              </tr>
            ) : (
              page.rows.map((row, index) => (
                <tr key={row.id} className="hover:bg-[var(--color-panel)]">
                  <td
                    className="border px-3 py-2 text-right"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    {index + 1}
                  </td>
                  <td
                    className="border px-3 py-2"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    {row.fullName}
                  </td>
                  <td
                    className="border px-3 py-2"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    {row.phone}
                  </td>
                  <td
                    className="border px-3 py-2 text-right"
                    style={{ borderColor: 'var(--color-slate-border)' }}
                  >
                    {formatCustomerTurnoverMoney(row.totalTurnover)}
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
