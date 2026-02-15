import { ModalWrapper } from "@/features/fund/components/ModalWrapper";
import { useId, type ChangeEventHandler } from "react";
import { BudgetAmountAndCategoryFields } from "./BudgetAmountAndCategoryFields";
import { BudgetColorAndIconFields } from "./BudgetColorAndIconFields";
import { BudgetDateRangeFields } from "./BudgetDateRangeFields";
import { BudgetNameField } from "./BudgetNameField";
import { ModalFooterButtons } from "./ModalFooterButtons";
import { ModalTitle } from "./ModalTitle";

interface CreateBudgetModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export const CreateBudgetModal = ({
  isOpen,
  onOpenChange,
}: CreateBudgetModalProps) => {
  const formId = useId();

  const handleSubmit: ChangeEventHandler = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget as HTMLFormElement);
    const data = {
      name: formData.get("name"),
      limitAmount: formData.get("limitAmount"),
      category: formData.get("category"),
      startDate: formData.get("startDate"),
      endDate: formData.get("endDate"),
      color: formData.get("color"),
      icon: formData.get("icon"),
    };
    console.log("Nuevo Presupuesto:", data);
  };

  return (
    <ModalWrapper
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      title={<ModalTitle />}
      endContent={(onClose) => (
        <ModalFooterButtons onClose={onClose} formId={formId} />
      )}
    >
      <form onSubmit={handleSubmit} id={formId} className="space-y-4">
        <BudgetNameField />
        <BudgetAmountAndCategoryFields />
        <BudgetDateRangeFields />
        <BudgetColorAndIconFields />
      </form>
    </ModalWrapper>
  );
};
