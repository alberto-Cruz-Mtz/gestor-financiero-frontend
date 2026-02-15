import type { Transaction } from "../types";
import { DateHeader } from "./DateHeader";
import { TransactionItem } from "./TransactionItem";

interface TransactionListProps {
  transactions: Transaction[];
}

const DateFormattated: Intl.DateTimeFormatOptions = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
};

export const TransactionList = ({ transactions }: TransactionListProps) => {
  let lastDate = "";

  return transactions.map((transaction) => {
    const currentDate = transaction.createdAt.toLocaleDateString(
      "es-ES",
      DateFormattated,
    );
    const showDateHeader = currentDate !== lastDate;
    lastDate = currentDate;

    const time =
      transaction.createdAt.getHours().toString().padStart(2, "0") +
      ":" +
      transaction.createdAt.getMinutes().toString().padStart(2, "0");

    return (
      <div key={transaction.id}>
        {showDateHeader && <DateHeader date={currentDate} />}
        <TransactionItem {...transaction} time={time} />
      </div>
    );
  });
};
