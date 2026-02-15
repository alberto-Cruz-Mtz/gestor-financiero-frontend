import { lazy } from "react";

import { Routes, Route } from "react-router";

const BudgetPage = lazy(() => import("@/features/budget/BudgetPage"));
const DashboardPage = lazy(() => import("@/features/dashboard/DashboardPage"));
const FundPage = lazy(() => import("@/features/fund/FundPage"));
const TransactionPage = lazy(
  () => import("@/features/transaction/TransactionPage"),
);

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/fund" element={<FundPage />} />
      <Route path="/budget" element={<BudgetPage />} />
      <Route path="/transaction" element={<TransactionPage />} />
    </Routes>
  );
}
