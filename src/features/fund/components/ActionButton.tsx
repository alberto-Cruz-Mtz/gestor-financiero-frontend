import type { Color } from "@/types";
import { Button } from "@components/ui/Button";
import type { ReactNode } from "react";

interface ActionButtonProps {
  children: ReactNode;
  label?: string;
  color: Color;
  onPress?: () => void;
}

export const ActionButton = ({
  children,
  label,
  color,
  onPress,
}: ActionButtonProps) => {
  return (
    <div className="flex flex-col items-center gap-3 hover:bg-white/10 transition-all duration-300">
      <Button
        onPress={onPress}
        radius="full"
        variant="flat"
        color={color}
        isIconOnly
      >
        {children}
      </Button>
      <span className="font-medium text-xs">{label}</span>
    </div>
  );
};
