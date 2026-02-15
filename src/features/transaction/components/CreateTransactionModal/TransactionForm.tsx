import { FieldAmount } from "@/features/fund/components/CreateFundModal/FieldAmount";
import { Button } from "@heroui/button";
import { ConceptField } from "./ConceptField";
import { FundAndCategoryField } from "./FundAndCategoryField";
import type { ChangeEventHandler } from "react";
import { DescriptionField } from "./DescriptionField";

interface TransactionFormIncomeProps {
  onSubmit?: ChangeEventHandler;
}

export const TransactionForm = ({ onSubmit }: TransactionFormIncomeProps) => {
  return (
    <form className="space-y-2" onSubmit={onSubmit}>
      <FieldAmount readonly />
      <ConceptField />
      <FundAndCategoryField />
      <DescriptionField />
      <Button type="submit" color="primary" variant="shadow" className="w-full">
        Guardar Transacción
      </Button>
    </form>
  );
};
