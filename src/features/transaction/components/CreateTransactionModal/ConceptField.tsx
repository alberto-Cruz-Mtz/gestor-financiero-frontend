import { Input } from "@heroui/input";

export const ConceptField = () => {
  return (
    <Input
      name="concept"
      label="Concepto"
      labelPlacement="outside-top"
      placeholder="Escribe el concepto de la transacción"
      variant="bordered"
      defaultValue="Sin concepto"
      description="El concepto es una breve descripción de la transacción, como 'Salario', 'Compra en supermercado', etc."
      isClearable
    />
  );
};
