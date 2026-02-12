import { useId } from "react";
import { handleSubmit } from "../../utils/form-helpers";
import { FundForm } from "./FundForm";
import { FundFormFooter } from "./FundFormFooter";
import { FundModalWrapper } from "./FundModalWrapper";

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
    <FundModalWrapper
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      endContent={(onClose) => (
        <FundFormFooter onClose={onClose} formId={formId} />
      )}
    >
      <FundForm formId={formId} onSubmit={handleSubmit} />
    </FundModalWrapper>
  );
};
