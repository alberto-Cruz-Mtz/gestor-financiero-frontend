import { useDisclosure } from "@heroui/modal";
import { BudgetPageHeader } from "./components/BudgetPageHeader";
import { BudgetTracker } from "./components/BudgetTracker";
import { CreateBudgetModal } from "./components/CreateBudgetModal/CreateBudgetModal";

export default function BudgetPage() {
  const { onOpen, isOpen, onOpenChange } = useDisclosure();

  return (
    <section className="grid gap-6 px-8 py-3">
      <BudgetPageHeader onCreateBudget={onOpen} />
      <BudgetTracker />
      <CreateBudgetModal isOpen={isOpen} onOpenChange={onOpenChange} />
    </section>
  );
}
