import Icon from "@/components/Icon";
import { COLOR_VARIANTS } from "@/constants";
import type { Color } from "@/types";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { ActionButton } from "./ActionButton";
import type { FundIcon } from "../constants";

interface FundGlassmorphismCardProps {
  icon?: FundIcon;
  color: Color;
  amount: number;
  currency: string;
  name: string;
  disabled?: boolean;
  hiddenActions?: boolean;
}

export const FundGlassmorphismCard = ({
  icon = "icon-coin-b",
  amount,
  currency,
  color,
  name,
  disabled,
  hiddenActions,
}: FundGlassmorphismCardProps) => {
  const { background, foreground, gradient } = COLOR_VARIANTS[color];

  return (
    <Card className="px-10 py-4 bg-white/60 dark:bg-white/5 backdrop-blur-2xl relative overflow-hidden">
      <div
        className={`${gradient} rounded-full absolute -top-1 -left-1 px-6 py-8 blur-2xl`}
      />
      <div
        className={`${gradient} rounded-full absolute -rotate-45 -bottom-1 -right-2 px-6 py-8 blur-2xl`}
      />
      <div
        className={`${gradient} rounded-full absolute top-0 right-0 p-7 blur-3xl`}
      />
      <div
        className={`${gradient} rounded-full absolute bottom-0 left-0 p-7 blur-3xl`}
      />
      <CardHeader className="px-5 gap-4">
        <div className={`${background} ${foreground} p-2 rounded-full`}>
          <Icon id={icon} size="sm" />
        </div>
        <div>
          <span className="font-medium">{name}</span>
          <h6 className="text-xl font-bold">
            ${amount} <span>{currency}</span>
          </h6>
        </div>
      </CardHeader>
      <CardBody
        className={`flex-row items-center justify-between ${hiddenActions ? "hidden" : ""}`}
      >
        <ActionButton disabled={disabled} color={color} label="Depositar">
          <Icon size="sm" id="icon-arrow-down-left" />
        </ActionButton>
        <ActionButton disabled={disabled} color={color} label="Transferir">
          <Icon size="sm" id="icon-arrow-up-right" />
        </ActionButton>
        <ActionButton disabled={disabled} color={color} label="Historial">
          <Icon size="sm" id="icon-clipboard" />
        </ActionButton>
        <ActionButton disabled={disabled} color={color} label="Editar">
          <Icon size="sm" id="icon-edit" />
        </ActionButton>
      </CardBody>
    </Card>
  );
};
