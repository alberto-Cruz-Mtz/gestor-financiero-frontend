import { CategoryColor } from "../../constants";
import { TransactionCategoryCell } from "./TransactionCategoryCell";
import { TransactionDescriptionCell } from "./TransactionDescriptionCell";
import type { Transaction, TransactionColumnsKey } from "./types";

export default function renderTransactionCell(
  transaction: Transaction,
  columnKey: TransactionColumnsKey,
) {
  const color = CategoryColor[transaction.category];
  const prefix = transaction.type === "income" ? "$" : "-$";
  const textColor =
    transaction.type === "income" ? "text-green-500" : undefined;

  switch (columnKey) {
    case "description":
      return (
        <TransactionDescriptionCell
          color={color}
          description={transaction.description}
          category={transaction.category}
        />
      );
    case "category":
      return <TransactionCategoryCell category={transaction.category} />;
    case "dateTime":
      return <span>{`${transaction.date} ${transaction.time}`}</span>;
    case "amountStatus":
      return (
        <span className={`font-bold ${textColor}`}>
          {prefix}
          {transaction.amount}
        </span>
      );
  }
}
