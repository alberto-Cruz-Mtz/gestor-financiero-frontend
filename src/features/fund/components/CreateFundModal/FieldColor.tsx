import Icon from "@/components/Icon";
import { Select, SelectItem } from "@heroui/select";
import { COLORS_FUND_TYPE } from "../../constants";

export const FieldColor = () => {
  return (
    <Select
      items={COLORS_FUND_TYPE}
      startContent={<Icon id="icon-color-swatch" size="sm" />}
      className="max-w-37.5 ml-4"
      name="color"
      label="Color de fondo"
      labelPlacement="outside-top"
      variant="bordered"
      placeholder="Selecciona un color"
      defaultSelectedKeys={["primary"]}
      isRequired
    >
      {(item) => <SelectItem>{item.label}</SelectItem>}
    </Select>
  );
};
