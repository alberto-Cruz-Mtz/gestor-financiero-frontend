import { Progress } from "@heroui/progress";
import type { BudgetCardProgressProps } from "./types";

export const BudgetCardProgress = ({
  spent,
  limit,
  percentage,
  progressColor,
}: BudgetCardProgressProps) => {
  return (
    <div className="mb-2">
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm font-semibold">${spent.toLocaleString()}</span>
        <span className="text-xs text-gray-500">
          de ${limit.toLocaleString()}
        </span>
      </div>
      <Progress
        value={percentage}
        color={progressColor}
        size="sm"
        className="w-full"
      />
    </div>
  );
};
