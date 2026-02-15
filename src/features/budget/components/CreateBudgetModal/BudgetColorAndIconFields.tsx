import { FieldColor } from "@/features/fund/components/CreateFundModal/FieldColor";
import { FieldIcon } from "@/features/fund/components/CreateFundModal/FieldIcon";

export const BudgetColorAndIconFields = () => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <FieldColor />
      <FieldIcon />
    </div>
  );
};
