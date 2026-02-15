import Icon from "@/components/Icon";

interface CreateFundCardProps {
  onPress?: () => void;
}

export const CreateFundCard = ({ onPress }: CreateFundCardProps) => {
  return (
    <article
      onClick={onPress}
      className="flex h-48 w-full cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-gray-400 text-gray-500"
    >
      <div className="flex flex-col items-center justify-center">
        <Icon id="icon-plus" />
        <h2 className="text-xl font-semibold">Crear nuevo fondo</h2>
        <span className="text-sm">
          Inicia un nuevo fondo para tus proyectos
        </span>
      </div>
    </article>
  );
};
