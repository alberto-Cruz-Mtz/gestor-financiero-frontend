import { Input } from "@heroui/input";

interface BudgetNameFieldProps {
  defaultValue?: string;
}

export const BudgetNameField = ({ defaultValue }: BudgetNameFieldProps) => {
  return (
    <Input
      label="Nombre del Presupuesto"
      labelPlacement="outside-top"
      name="name"
      placeholder="Ej. Compras del Supermercado"
      variant="bordered"
      defaultValue={defaultValue}
      isRequired
    />
  );
};
