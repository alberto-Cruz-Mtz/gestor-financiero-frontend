import { Card, CardBody, CardHeader } from "@heroui/card";
import { BudgetProgressItem } from "./BudgetProgressItem";

export const BudgetOverviewCard = () => {
  return (
    <Card className="px-4 py-5">
      <CardHeader className="justify-between">
        <h3 className="text-2xl font-bold">Presupuesto</h3>
        <p className="text-xl font-medium text-primary-500">Ver todo</p>
      </CardHeader>
      <CardBody className="space-y-6">
        <BudgetProgressItem
          name="Transaporte"
          asignedAmount={600}
          usedAmount={450}
        />
        <BudgetProgressItem
          name="Comida"
          color="secondary"
          asignedAmount={300}
          usedAmount={120}
        />
        <BudgetProgressItem
          color="warning"
          name="Ocio"
          asignedAmount={200}
          usedAmount={180}
        />
      </CardBody>
    </Card>
  );
};
