import type { ChangeEventHandler } from "react";

interface Fund {
  name: string;
  amount: number;
}

export const handleSubmit: ChangeEventHandler = (event) => {
  event.preventDefault();

  const formData = new FormData(event.currentTarget as HTMLFormElement);
  const fund = buildFund(formData);
  console.log("Creating fund with data:", fund);
};

function buildFund(fundFormData: FormData): Fund {
  const amountString = fundFormData.get("amount") as string;

  return {
    name: fundFormData.get("name") as string,
    amount: Number(amountString),
  };
}
