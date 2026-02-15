import { Button } from "@heroui/button";

interface ModalFooterButtonsProps {
  onClose: () => void;
  formId: string;
}

export const ModalFooterButtons = ({
  onClose,
  formId,
}: ModalFooterButtonsProps) => {
  return (
    <>
      <Button
        type="button"
        variant="light"
        color="danger"
        onPress={onClose}
        className="font-medium"
      >
        Cancelar
      </Button>
      <Button
        type="submit"
        form={formId}
        color="primary"
        className="bg-blue-600 font-medium"
      >
        Crear Presupuesto
      </Button>
    </>
  );
};
