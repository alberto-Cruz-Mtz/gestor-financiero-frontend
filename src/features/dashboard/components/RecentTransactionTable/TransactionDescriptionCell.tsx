import Icon from "@/components/Icon";
import type { Color } from "@/types";
import type { Category } from "./types";
import { COLOR_VARIANTS } from "@/constants";

interface TransactionDescriptionCellProps {
  description: string;
  color?: Color;
  category?: Category;
}

export const TransactionDescriptionCell = ({
  description,
  color = "danger",
  category = "Other",
}: TransactionDescriptionCellProps) => {
  const { foreground, background } = COLOR_VARIANTS[color];

  const iconId = categoryIcon[category];
  return (
    <div className="flex items-center gap-3">
      <div className={`p-2 rounded-full ${background} ${foreground}`}>
        <Icon size="sm" id={iconId} />
      </div>
      <div>
        <span className="block font-bold text-default-900">{description}</span>
      </div>
    </div>
  );
};

const categoryIcon: Record<Category, string> = {
  Health: "icon-hospital-shield",
  Other: "icon-round-sticker",
  Subscription: "icon-screencast",
  Entertainment: "icon-entertainment",
  Food: "icon-shopping-cart",
  Income: "icon-coin-a",
  Transport: "icon-delivery-truck",
};
