import Icon from "@/components/Icon";
import { Input } from "@heroui/input";

interface FundSearchBarProps {
  onSearch?: (value: string) => void;
}

export const FundSearchBar = ({ onSearch }: FundSearchBarProps) => {
  return (
    <Input
      startContent={<Icon id="icon-search-square" />}
      variant="faded"
      placeholder="Buscar fondo"
      size="lg"
      onChange={(e) => onSearch?.(e.target.value)}
    />
  );
};
