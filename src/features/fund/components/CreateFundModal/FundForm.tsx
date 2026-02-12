import Icon from "@/components/Icon";
import { Input } from "@heroui/input";
import { NumberInput } from "@heroui/number-input";
import type { ChangeEventHandler } from "react";

interface FundFormProps {
  formId: string;
  onSubmit: ChangeEventHandler<unknown, unknown>;
}

export const FundForm = ({ formId, onSubmit }: FundFormProps) => {
  return (
    <form onSubmit={onSubmit} id={formId} className="space-y-4">
      <Input
        name="name"
        label="Nombre"
        labelPlacement="outside-top"
        placeholder="Nombre del fondo"
        description="Ej: Beca, Ahorros, Salario, etc."
        startContent={<Icon id="icon-tag" size="sm" />}
        variant="bordered"
        required
      />
      <NumberInput
        name="amount"
        label="Monto"
        labelPlacement="outside-top"
        placeholder="Monto Inicial"
        description="Ej: $200.00, 1000.00, 12,500.00"
        minValue={0}
        startContent={<Icon id="icon-dollar" size="sm" />}
        variant="bordered"
        required
      />
    </form>
  );
};
