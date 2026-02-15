import Icon from "@/components/Icon";
import { Chip } from "@heroui/chip";
import type { BudgetCardHeaderProps } from "./types";

export const BudgetCardHeader = ({
  icon,
  background,
  foreground,
  title,
  subtitle,
  percentage,
  progressColor,
}: BudgetCardHeaderProps) => {
  return (
    <div className="flex items-start justify-between mb-3">
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${background} ${foreground}`}>
          <Icon id={icon} size="sm" />
        </div>
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-xs text-gray-500">{subtitle}</p>
        </div>
      </div>
      <Chip
        size="sm"
        color={progressColor}
        variant="flat"
        className="font-semibold"
      >
        {percentage.toFixed(0)}%
      </Chip>
    </div>
  );
};
