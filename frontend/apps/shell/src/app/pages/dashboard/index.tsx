import { DashboardHeader, DashboardNetProfitChart } from './components';

export function DashboardPage() {
  return (
    <section className="space-y-5">
      <DashboardHeader />
      <DashboardNetProfitChart />
    </section>
  );
}
