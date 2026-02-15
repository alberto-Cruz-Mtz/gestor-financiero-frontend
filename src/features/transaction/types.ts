import type { Color } from "@/types";

export type TransactionType = "expense" | "income";

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  concept: string;
  type: TransactionType;
  icon: string;
  color: Color;
  createdAt: Date;
}
