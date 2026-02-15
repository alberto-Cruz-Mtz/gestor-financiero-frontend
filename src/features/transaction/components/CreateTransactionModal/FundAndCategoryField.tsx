import { Select, SelectItem } from "@heroui/select";

export const FundAndCategoryField = () => {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Select
        name="category"
        label="Categoria"
        labelPlacement="outside-top"
        placeholder="Selecciona una categoria"
        variant="bordered"
        errorMessage="La categoria es requerida"
        isRequired
      >
        <SelectItem key="default">Default</SelectItem>
      </Select>
      <Select
        name="fund"
        label="Fondo"
        labelPlacement="outside-top"
        placeholder="Selecciona un fondo"
        variant="bordered"
        errorMessage="El fondo es requerido"
        isRequired
      >
        <SelectItem key="default">Default</SelectItem>
      </Select>
    </div>
  );
};
