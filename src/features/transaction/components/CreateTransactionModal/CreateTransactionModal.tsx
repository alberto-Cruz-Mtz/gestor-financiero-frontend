import { ModalWrapper } from "@/features/fund/components/ModalWrapper";
import { Tab, Tabs } from "@heroui/tabs";
import { useState, type ChangeEventHandler } from "react";
import { TransactionForm } from "./TransactionForm";

interface CreateTransactionModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export default function CreateTransactionModal({
  isOpen,
  onOpenChange,
}: CreateTransactionModalProps) {
  const [selectedTab, setSelectedTab] = useState("income");

  const handleSubmit: ChangeEventHandler = (event) => {
    event.preventDefault();

    const formData = new FormData(event.target as HTMLFormElement);
    const data = Object.fromEntries(formData.entries());
    data.type = selectedTab; // Agregar el tipo de transacción (ingreso o gasto)
    console.log("Form Data:", data);
  };

  return (
    <ModalWrapper
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      title="Crear Transacción"
    >
      <Tabs
        selectedKey={selectedTab}
        onSelectionChange={(key) => setSelectedTab(key as string)}
        classNames={{ tabList: "w-full" }}
      >
        <Tab key="income" title="Ingreso" />
        <Tab key="expensive" title="Gasto" />
      </Tabs>
      <TransactionForm onSubmit={handleSubmit} />
    </ModalWrapper>
  );
}
