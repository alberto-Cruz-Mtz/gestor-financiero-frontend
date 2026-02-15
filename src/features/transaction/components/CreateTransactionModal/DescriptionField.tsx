import { Textarea } from "@heroui/input";

export const DescriptionField = () => {
  return (
    <Textarea
      name="description"
      label="Descripción"
      labelPlacement="outside-top"
      placeholder="Escribe una descripción para la transacción"
      variant="bordered"
      errorMessage="La descripción es requerida"
      classNames={{ input: "py-2" }}
    />
  );
};
