import { Button } from "@heroui/button";

interface BudgetPageHeaderProps {
  onCreateBudget: () => void;
}

export const BudgetPageHeader = ({ onCreateBudget }: BudgetPageHeaderProps) => {
  return (
    <header>
      <h1 className="text-xl font-bold">Presupuestos</h1>
      <p className="text-sm text-default-500">
        Gestiona tus limites de gastos mensuales y mantel el control total de
        tus finanzas personales
      </p>
      <Button
        onPress={onCreateBudget}
        color="primary"
        variant="shadow"
        className="w-full mt-3"
      >
        Nuevo Presupuesto
      </Button>
    </header>
  );
};
