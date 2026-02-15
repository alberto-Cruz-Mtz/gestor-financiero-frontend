import Icon from "@/components/Icon";

export const ModalTitle = () => {
  return (
    <div className="flex items-center gap-2">
      <div className="p-2 bg-primary-50 text-primary-700 rounded-xl">
        <Icon id="icon-question" size="sm" />
      </div>
      <span className="text-lg font-semibold">Nuevo Presupuesto</span>
    </div>
  );
};
