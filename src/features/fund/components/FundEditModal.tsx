import { useState, type ChangeEventHandler } from "react";
import { fundMock } from "../mock";
import { FieldColor } from "./CreateFundModal/FieldColor";
import { FieldIcon } from "./CreateFundModal/FieldIcon";
import { FieldName } from "./CreateFundModal/FieldName";
import { FundGlassmorphismCard } from "./FundGlassmorphismCard";
import { ModalWrapper } from "./ModalWrapper";
import type { Color } from "@/types";
import type { FundIcon } from "../constants";
import { Button } from "@/components/ui/Button";

// interface FundEditModalProps {
//   isOpen: boolean;
//   onOpenChange: (isOpen: boolean) => void;
// }
//
export const FundEditModal = () => {
  const [customStyles, setCustomStyles] = useState(fundMock[0]);

  const handleSubmit: ChangeEventHandler = (event) => {
    event.preventDefault();

    const formData = new FormData(event.target as HTMLFormElement);

    setCustomStyles((prev) => ({
      ...prev,
      name: (formData.get("name") as string) || prev.name,
      color: (formData.get("color") as Color) || prev.color,
      icon: (formData.get("icon") as FundIcon) || prev.icon,
    }));
  };

  return (
    <ModalWrapper
      isOpen={false}
      onOpenChange={(open) => {
        console.log("Modal open state:", open);
      }}
      title="Editar fondo"
    >
      <FundGlassmorphismCard disabled={true} {...customStyles} />

      <form onSubmit={handleSubmit} className="grid gap-3">
        <FieldName value={customStyles.name} />
        <FieldColor value={customStyles.color} />
        <FieldIcon value={customStyles.icon} />
        <Button type="submit" color="chinese-black">
          Actualizar
        </Button>
      </form>
    </ModalWrapper>
  );
};
