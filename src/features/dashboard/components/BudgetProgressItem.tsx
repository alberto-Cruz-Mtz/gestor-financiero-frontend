import { COLOR_VARIANTS } from "@/constants";
import type { Color } from "@/types";
import { Progress } from "@heroui/progress";

interface BudgetProgressItemProps {
  color?: Exclude<Color, "flamingo" | "robins-egg">;
  name: string;
  asignedAmount: number;
  usedAmount: number;
}

export const BudgetProgressItem = ({
  name,
  color = "primary",
  asignedAmount,
  usedAmount,
}: BudgetProgressItemProps) => {
  const percentageUsed = (usedAmount / asignedAmount) * 100;

  return (
    <article className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <div className="flex gap-2 items-center">
          <div
            className={`w-3 h-3 p rounded-full ${COLOR_VARIANTS[color].accent}`}
          />
          <span className="text-lg text-default-500 font-medium">{name}</span>
        </div>
        <span className="text-lg font-bold">
          ${usedAmount} / ${asignedAmount}
        </span>
      </div>
      <Progress
        color={color}
        aria-label="balance-progress"
        className="w-full"
        value={percentageUsed}
      />
      <span className="text-gray-500 ml-auto">{percentageUsed}% Usado</span>
    </article>
  );
};
