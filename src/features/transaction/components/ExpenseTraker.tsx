import type { Color } from "@/types";
import type { Transaction, TransactionType } from "../types";
import TransactionsMock from "./../transactionMock.json";
import { TransactionList } from "./TransactionList";

export const ExpenseTraker = () => {
  const transactions: Transaction[] = TransactionsMock.map((transaction) => ({
    id: transaction.id,
    title: transaction.title,
    amount: transaction.amount,
    concept: transaction.concept,
    type: transaction.type as TransactionType,
    icon: transaction.icon,
    color: transaction.color as Color,
    createdAt: new Date(transaction.createdAt),
  })).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  return (
    <div className="space-y-3">
      <TransactionList transactions={transactions} />
    </div>
  );
};
