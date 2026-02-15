import { Button } from "@heroui/button";
import { ExpenseTraker } from "./components/ExpenseTraker";
import { useDisclosure } from "@heroui/modal";
import CreateTransactionModal from "./components/CreateTransactionModal/CreateTransactionModal";

export default function TransactionPage() {
  const { isOpen, onOpenChange, onOpen } = useDisclosure();

  return (
    <section className="grid gap-3 py-4 px-5">
      <Button onPress={onOpen} color="primary" variant="shadow">
        Nueva Transaccion
      </Button>
      <CreateTransactionModal isOpen={isOpen} onOpenChange={onOpenChange} />
      <ExpenseTraker />
    </section>
  );
}
