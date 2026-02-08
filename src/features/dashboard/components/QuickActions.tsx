import Icon from "@/components/Icon";
import { Button } from "@heroui/button";

export function QuickActions() {
  return (
    <div className="w-full mt-4 px-4 grid grid-cols-2 gap-4">
      <Button variant="faded" color="success">
        <Icon id="icon-plus-circle" />
        <span className="text-sm font-medium">Nuevo Ingreso</span>
      </Button>
      <Button variant="solid" color="danger">
        <Icon id="icon-minus-circle" />
        <span className="text-sm font-medium">Registrar Gasto</span>
      </Button>
    </div>
  );
}
