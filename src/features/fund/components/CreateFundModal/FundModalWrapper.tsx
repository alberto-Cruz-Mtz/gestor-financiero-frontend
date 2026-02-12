import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/modal";
import type { ReactNode } from "react";

interface FundModalWrapperProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  children: ReactNode;
  endContent?: (onClose: () => void) => ReactNode;
}

export const FundModalWrapper = ({
  isOpen,
  onOpenChange,
  children,
  endContent,
}: FundModalWrapperProps) => {
  return (
    <Modal
      backdrop="blur"
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      size="sm"
      placement="center"
      motionProps={{
        variants: {
          enter: {
            y: 0,
            opacity: 1,
            transition: {
              duration: 0.3,
              ease: "easeOut",
            },
          },
          exit: {
            y: -20,
            opacity: 0,
            transition: {
              duration: 0.2,
              ease: "easeIn",
            },
          },
        },
      }}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              Nuevo Fondo
            </ModalHeader>
            <ModalBody>{children}</ModalBody>
            <ModalFooter>{endContent && endContent(onClose)}</ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};
