import Icon from "@/components/Icon";
import { Select, SelectItem } from "@heroui/select";
import { COLORS_FUND_TYPE } from "../../constants";
import type { FieldProps } from "../../types";

export const FieldColor = ({ value = "primary" }: FieldProps) => {
  return (
    <Select
      items={COLORS_FUND_TYPE}
      startContent={<Icon id="icon-color-swatch" size="sm" />}
      name="color"
      label="Color de fondo"
      labelPlacement="outside-top"
      variant="bordered"
      placeholder="Selecciona un color"
      defaultSelectedKeys={[value]}
      isRequired
    >
      {(item) => <SelectItem>{item.label}</SelectItem>}
    </Select>
  );
};
