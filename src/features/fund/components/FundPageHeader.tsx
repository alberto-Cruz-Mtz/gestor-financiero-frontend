import Icon from "@/components/Icon";
import ThemeButton from "@/components/ThemeButton/ThemeButton";
import { Button } from "@heroui/button";

interface FundPageHeaderProps {
  onCreateFund: () => void;
}

export const FundPageHeader = ({ onCreateFund }: FundPageHeaderProps) => {
  return (
    <header className="flex items-center justify-between px-6">
      <Button color="primary" onPress={onCreateFund}>
        <Icon id="icon-plus-circle" size="sm" />
        Crear nuevo fondo
      </Button>
      <ThemeButton />
    </header>
  );
};
