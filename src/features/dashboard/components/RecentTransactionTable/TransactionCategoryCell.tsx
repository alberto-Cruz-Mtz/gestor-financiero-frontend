import { Chip } from "@/components/ui/Chip";
import type { Category } from "./types";
import { CategoryColor, CategoryName } from "../../constants";

interface TransactionCategoryCellProps {
  category: Category;
}

export const TransactionCategoryCell = ({
  category,
}: TransactionCategoryCellProps) => {
  const color = CategoryColor[category];

  return (
    <Chip radius="sm" color={color}>
      {CategoryName[category]}
    </Chip>
  );
};
