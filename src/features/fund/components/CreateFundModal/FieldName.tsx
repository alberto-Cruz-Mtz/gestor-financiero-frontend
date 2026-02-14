import Icon from "@/components/Icon";
import { Input } from "@heroui/input";

export const FieldName = () => {
  return (
    <Input
      name="name"
      label="Nombre"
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
