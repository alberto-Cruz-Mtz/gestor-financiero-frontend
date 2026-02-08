import type { Key } from "react";

export type TransactionType = "income" | "expenditure";
export type Category =
  | "Subscription"
  | "Income"
  | "Food"
  | "Transport"
  | "Entertainment"
  | "Health"
  | "Other";

export interface Transaction {
  id: string;
  description: string; // Ej: "Spotify", "Freelance Work"
  type: TransactionType; // Para decidir el icono y color del monto
  date: string; // Ej: "4 Oct"
  time: string; // Ej: "10:00"
  category: Category; // Ej: "Subscription", "Income"
  amount: number; // Ej: 10.99, 250.00
  status: string; // Ej: "Completed"
}

export type TransactionColumnsKey =
  | "description"
  | "category"
  | "dateTime"
  | "amountStatus";

export interface Column<T extends Key> {
  key: T;
  label: string;
}
