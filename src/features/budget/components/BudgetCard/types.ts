import type { FundIcon } from "@/features/fund/constants";
import type { HeroUIColor } from "@/types";

interface BudgetCardProps {
  icon?: FundIcon;
  title: string;
  spent: number;
  subtitle: string;
  limit: number;
  color?: HeroUIColor;
}

interface BudgetCardProgressProps extends Pick<
  BudgetCardProps,
  "spent" | "limit"
> {
  percentage: number;
  progressColor: "success" | "warning" | "danger";
}

interface BudgetWarningMessageProps {
  percentage: number;
  title: string;
}

interface BudgetCardHeaderProps
  extends
    Pick<BudgetCardProps, "title" | "subtitle">,
    Pick<BudgetCardProgressProps, "percentage" | "progressColor"> {
  icon: string;
  background: string;
  foreground: string;
}

export type {
  BudgetCardProps,
  BudgetCardProgressProps,
  BudgetCardHeaderProps,
  BudgetWarningMessageProps,
};
