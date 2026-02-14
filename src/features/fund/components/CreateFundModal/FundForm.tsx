import { type ChangeEventHandler } from "react";
import { FieldAmount } from "./FieldAmount";
import { FieldColor } from "./FieldColor";
import { FieldIcon } from "./FieldIcon";
import { FieldName } from "./FieldName";

interface FundFormProps {
  formId: string;
  onSubmit: ChangeEventHandler<unknown, unknown>;
}

export const FundForm = ({ formId, onSubmit }: FundFormProps) => {
  return (
    <form onSubmit={onSubmit} id={formId} className="space-y-5">
      <FieldName />
      <FieldAmount />
      <div className="flex">
        <FieldIcon />
        <FieldColor />
      </div>
    </form>
  );
};
