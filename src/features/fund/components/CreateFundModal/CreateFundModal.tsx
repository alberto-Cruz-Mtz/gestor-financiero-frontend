import { useId } from "react";
import { handleSubmit } from "../../utils/form-helpers";
import { ModalWrapper } from "../ModalWrapper";
import { FundForm } from "./FundForm";
import { FundFormFooter } from "./FundFormFooter";

interface CreateFundModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export const CreateFundModal = ({
  isOpen,
  onOpenChange,
}: CreateFundModalProps) => {
  const formId = useId();

  return (
    <ModalWrapper
      title="Nuevo fondo"
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      endContent={(onClose) => (
        <FundFormFooter onClose={onClose} formId={formId} />
      )}
    >
      <FundForm formId={formId} onSubmit={handleSubmit} />
    </ModalWrapper>
  );
};
