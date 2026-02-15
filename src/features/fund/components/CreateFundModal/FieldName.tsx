import Icon from "@/components/Icon";
import { Input } from "@heroui/input";
import type { FieldProps } from "../../types";

export const FieldName = ({ value }: FieldProps) => {
  return (
    <Input
      name="name"
      label="Nombre"
      defaultValue={value}
      labelPlacement="outside-top"
      placeholder="Nombre del fondo"
      description="Ej: Beca, Ahorros, Salario, etc."
      startContent={<Icon id="icon-tag" size="sm" />}
      variant="bordered"
      errorMessage="El nombre del fondo es obligatorio"
      required
    />
  );
};
