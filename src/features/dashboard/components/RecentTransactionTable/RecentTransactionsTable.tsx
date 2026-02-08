import {
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@heroui/table";
import type { Column, TransactionColumnsKey } from "./types";
import { mockTransactions } from "./mock";
import renderTransactionCell from "./renderTransactionCell";

const TransactionColumns: Column<TransactionColumnsKey>[] = [
  {
    key: "description",
    label: "Transaccion",
  },
  { key: "category", label: "Categoria" },
  { key: "dateTime", label: "Fecha" },
  { key: "amountStatus", label: "Monto" },
];

export const RecentTransactionsTable = () => {
  return (
    <Table removeWrapper aria-label="Recent Transactions Table">
      <TableHeader columns={TransactionColumns}>
        {(column) => <TableColumn key={column.key}>{column.label}</TableColumn>}
      </TableHeader>
      <TableBody items={mockTransactions} emptyContent={"vacio"}>
        {(item) => (
          <TableRow key={item.id}>
            {(columnKey) => (
              <TableCell>
                {renderTransactionCell(
                  item,
                  columnKey as TransactionColumnsKey,
                )}
              </TableCell>
            )}
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};
