import { COLOR_VARIANTS } from "@/constants";
import { Card, CardBody } from "@heroui/card";
import { BudgetCardHeader } from "./BudgetCardHeader";
import { BudgetCardProgress } from "./BudgetCardProgress";
import { BudgetWarningMessage } from "./BudgetWarningMessage";
import { getProgressColor } from "./progress-color";
import type { BudgetCardProps } from "./types";

export const BudgetCard = ({
  icon = "icon-question",
  title,
  spent,
  subtitle,
  limit,
  color = "primary",
}: BudgetCardProps) => {
  const percentage = (spent / limit) * 100;
  const progressColor = getProgressColor(percentage);
  const { background, foreground } = COLOR_VARIANTS[color];

  return (
    <Card className="w-full mb-4 shadow-sm">
      <CardBody className="p-4">
        <BudgetCardHeader
          icon={icon}
          background={background}
          foreground={foreground}
          title={title}
          subtitle={subtitle}
          percentage={percentage}
          progressColor={progressColor}
        />

        <BudgetCardProgress
          spent={spent}
          limit={limit}
          percentage={percentage}
          progressColor={progressColor}
        />

        <BudgetWarningMessage percentage={percentage} title={title} />
      </CardBody>
    </Card>
  );
};
