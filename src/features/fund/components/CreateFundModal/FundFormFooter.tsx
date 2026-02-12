import { Button } from "@heroui/button";

interface FormFooterProps {
  onClose: () => void;
  formId: string;
}

export const FundFormFooter = ({ onClose, formId }: FormFooterProps) => (
  <div>
    <Button variant="light" color="danger" onPress={onClose} className="mr-2">
      Cancelar
    </Button>
    <Button type="submit" form={formId} color="primary" variant="shadow">
      Crear Fondo
    </Button>
  </div>
);
