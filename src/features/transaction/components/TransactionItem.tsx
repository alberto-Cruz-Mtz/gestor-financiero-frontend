import type { Color } from "@/types";
import type { TransactionType } from "../types";
import Icon from "@/components/Icon";
import { COLOR_VARIANTS } from "@/constants";
import { Card, CardBody } from "@heroui/card";

interface ItemTransactionProps {
  icon: string;
  title: string;
  concept: string;
  amount: number;
  type: TransactionType;
  time?: string;
}

const TransactionTypeColor: Record<TransactionType, Color> = {
  expense: "danger",
  income: "success",
};

export const TransactionItem = ({
  amount,
  icon,
  title,
  concept,
  type,
  time,
}: ItemTransactionProps) => {
  const colorVariant = TransactionTypeColor[type];
  const { background, foreground } = COLOR_VARIANTS[colorVariant];

  const formattedAmount =
    type === "expense" ? `-$${amount.toFixed(2)}` : `+$${amount.toFixed(2)}`;

  return (
    <Card>
      <CardBody className="flex-row items-center gap-3">
        <div className={`${background} ${foreground} p-2 rounded-xl`}>
          <Icon id={icon} />
        </div>
        <div>
          <h6 className="font-bold text-sm">{title}</h6>
          <span className="text-xs text-muted-foreground">{concept}</span>
        </div>
        <div className="flex flex-col items-end ml-auto">
          <span className={`font-semibold ${foreground}`}>
            {formattedAmount}
          </span>
          <span className="text-xs text-muted-foreground">{time}</span>
        </div>
      </CardBody>
    </Card>
  );
};
