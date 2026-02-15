import Icon from "@/components/Icon";
import { Select, SelectItem } from "@heroui/select";
import { ICONS_FUND_TYPE } from "../../constants";
import type { SharedSelection } from "@heroui/system";
import { useState } from "react";
import type { FieldProps } from "../../types";

export const FieldIcon = ({ value = "icon-payments" }: FieldProps) => {
  const [icon, setIcon] = useState(value);

  const handleSelectionChange = (key: SharedSelection) => {
    if (!key.currentKey) return;
    setIcon(key.currentKey);
  };

  return (
    <Select
      label="Icono de fondo"
      labelPlacement="outside-top"
      placeholder="Selecciona un icono"
      name="icon"
      variant="bordered"
      defaultSelectedKeys={[value]}
      startContent={<Icon id={icon} size="sm" />}
      items={ICONS_FUND_TYPE}
      onSelectionChange={handleSelectionChange}
      isRequired
    >
      {(item) => <SelectItem>{item.label}</SelectItem>}
    </Select>
  );
};
