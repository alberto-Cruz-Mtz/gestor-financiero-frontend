import Icon from "@/components/Icon";
import { COLOR_VARIANTS } from "@/constants";
import type { Color } from "@/types";
import { Card, CardBody, CardHeader } from "@heroui/card";

type MetricType = "income" | "expense" | "balance";
type ColorType = Color;

interface MetricCardProps {
  color?: ColorType;
  isIncrease?: boolean;
  amount: string;
  type?: MetricType;
}

const mapTypeToIcon: Record<MetricType, string> = {
  balance: "icon-bank",
  expense: "icon-credit-card",
  income: "icon-payments",
};

const mapTypeToLabel: Record<MetricType, string> = {
  balance: "Saldo Total",
  income: "Ingresos",
  expense: "Gastos del Mes",
};

export const MetricCard = ({
  color = "primary",
  isIncrease,
  amount,
  type = "balance",
}: MetricCardProps) => {
  const trendColor = isIncrease ? "success" : "danger";
  const icon = mapTypeToIcon[type];
  const label = mapTypeToLabel[type];

  return (
    <Card className="px-4 py-5 flex-1 w-full max-w-md">
      <CardHeader className="flex items-center justify-between">
        <div
          className={`px-2 py-3 ${COLOR_VARIANTS[color].background} rounded-xl ${COLOR_VARIANTS[color].foreground}`}
        >
          <Icon id={icon} />
        </div>
        <div
          className={`p-1 ${COLOR_VARIANTS[trendColor].background} rounded-xl ${COLOR_VARIANTS[trendColor].foreground}`}
        >
          <Icon id="icon-trending-up" size="sm" />
          <span className="font-bold"> + 5.2%</span>
        </div>
      </CardHeader>
      <CardBody>
        <p className="font-medium text-gray-500">{label}</p>
        <h2 className="mt-2 text-4xl font-bold">${amount}</h2>
      </CardBody>
    </Card>
  );
};
