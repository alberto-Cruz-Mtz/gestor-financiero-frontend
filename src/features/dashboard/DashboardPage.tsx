import {
  DashboardHeader,
  QuickActions,
  MetricsCarousel,
  BudgetSection,
  TransactionsSection,
} from "./components";

export default function DashboardPage() {
  return (
    <section className="grid gap-3 px-2 py-3">
      <DashboardHeader />
      <QuickActions />
      <MetricsCarousel />
      <BudgetSection />
      <TransactionsSection />
    </section>
  );
}
