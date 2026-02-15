import { NumberInput } from "@heroui/number-input";
import { Select, SelectItem } from "@heroui/select";

export const BudgetAmountAndCategoryFields = () => {
  const categories = [
    { key: "alimentacion", label: "alimentación" },
    { key: "transporte", label: "transporte" },
    { key: "entretenimiento", label: "entretenimiento" },
    { key: "salud", label: "salud" },
    { key: "educacion", label: "Educación" },
    { key: "otros", label: "Otros" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      <NumberInput
        label="Monto Límite"
        labelPlacement="outside-top"
        name="limitAmount"
        type="number"
        placeholder="0.00"
        variant="bordered"
        isRequired
        startContent={<span className="text-gray-500 text-sm">$</span>}
      />

      <Select
        label="Categoría"
        labelPlacement="outside-top"
        name="category"
        placeholder="Seleccionar..."
        variant="bordered"
        isRequired
      >
        {categories.map((category) => (
          <SelectItem key={category.key}>{category.label}</SelectItem>
        ))}
      </Select>
    </div>
  );
};
