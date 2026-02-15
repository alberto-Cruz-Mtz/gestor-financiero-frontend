import { DatePicker } from "@heroui/date-picker";

export const BudgetDateRangeFields = () => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <DatePicker
        label="Fecha de Inicio"
        labelPlacement="outside-top"
        variant="bordered"
        name="startDate"
        isRequired
      />
      <DatePicker
        name="endDate"
        isRequired
        label="Fecha de Fin"
        labelPlacement="outside-top"
        variant="bordered"
      />
    </div>
  );
};
