import { BudgetCard } from "./BudgetCard/BudgetCard";
import budgetMock from "./../budgetMock.json";
import type { BudgetCardProps } from "./BudgetCard/types";
import { Input } from "@heroui/input";
import Icon from "@/components/Icon";

type BudgetMock = BudgetCardProps & { id: string };

export const BudgetTracker = () => {
  const data = budgetMock as BudgetMock[];

  return (
    <div className="space-y-5">
      <Input
        label="Buscar presupuesto"
        labelPlacement="outside-top"
        placeholder="Ej: Comida, Transporte, etc."
        startContent={<Icon id="icon-search-square" size="sm" />}
      />
      {data.map((budget) => (
        <BudgetCard key={budget.id} {...budget} />
      ))}
    </div>
  );
};
