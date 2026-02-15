import { COLOR_VARIANTS } from "@/constants";
import { getProgressColor } from "./progress-color";
import type { BudgetWarningMessageProps } from "./types";
import Icon from "@/components/Icon";

export const BudgetWarningMessage = ({
  percentage,
  title,
}: BudgetWarningMessageProps) => {
  const progressColor = getProgressColor(percentage);
  const { foreground, background } = COLOR_VARIANTS[progressColor];

  const displayMessage = getAlertMessage(percentage, title);
  const iconId = getIconId(percentage);

  return (
    <div className={`flex items-start gap-2 mt-3 p-2 ${background} rounded-lg`}>
      <span className={`${foreground} text-xs`}>
        <Icon id={iconId} />
      </span>
      <p className={`text-xs ${foreground}`}>{displayMessage}</p>
    </div>
  );
};

const getIconId = (percentage: number) => {
  if (percentage >= 100) return "icon-cancel";
  if (percentage >= 80) return "icon-exclamation-hexagonal";
  if (percentage >= 50) return "icon-exclamation-triangle";
  return "icon-verified-check";
};

const getAlertMessage = (percentage: number, title: string): string => {
  if (percentage >= 100) {
    return `¡Has excedido tu límite de ${title.toLowerCase()}! Considera ajustar tu presupuesto.`;
  }
  if (percentage >= 80) {
    return `¡Cuidado! Estás muy cerca de exceder tu límite de ${title.toLowerCase()}.`;
  }
  if (percentage >= 50) {
    return `ATENCIÓN: Has alcanzado el ${percentage.toFixed(0)}% de tu presupuesto de ${title.toLowerCase()}.`;
  }
  return `Gastos saludables por debajo del 50% en ${title.toLowerCase()}.`;
};
