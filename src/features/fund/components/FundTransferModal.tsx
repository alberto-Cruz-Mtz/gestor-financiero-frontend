import { Progress } from "@heroui/progress";
import { fundMock, type FundCardProps } from "../mock";
import { FundGlassmorphismCard } from "./FundGlassmorphismCard";
import { ModalWrapper } from "./ModalWrapper";
import { NumberInput } from "@heroui/number-input";
import { Select, SelectItem } from "@heroui/select";
import Icon from "@/components/Icon";
import { useState, type ChangeEventHandler } from "react";
import { Button } from "@heroui/button";

export const FundTransferModal = () => {
  const fund1 = fundMock[0];

  const [isTransferring, setIsTransferring] = useState(true);
  const [fundReceiver, setFundReceiver] = useState<FundCardProps>({
    color: "default",
    name: "Fondo destinatario",
    amount: 0.0,
    currency: "MXN",
    icon: "icon-question",
  });

  const funds = fundMock
    .filter((fund) => fund !== fund1)
    .map((fund) => ({
      key: fund.name,
      label: fund.name,
    }));

  const handleSubmit: ChangeEventHandler = (event) => {
    event.preventDefault();

    const formData = new FormData(event.target as HTMLFormElement);

    const selectedFundName = formData.get("fundReceiver") as string;
    // const amount = Number(formData.get("amount")).toFixed(2);

    const fund = fundMock.find((f) => f.name === selectedFundName);
    console.log(fund);

    if (!fund) return;

    setFundReceiver(fund);
    setIsTransferring(false);
  };

  return (
    <ModalWrapper isOpen={true} onOpenChange={(open) => open}>
      <FundGlassmorphismCard hiddenActions {...fund1} />
      <form
        hidden={!isTransferring}
        className="grid gap-3 py-3"
        onSubmit={handleSubmit}
      >
        <Select
          items={funds}
          labelPlacement="outside-top"
          label="Fondo destinatario"
          placeholder="Selecciona un fondo"
          name="fundReceiver"
          isRequired
          onSelectionChange={(keys) => {
            if (!keys) return;

            const fund = fundMock.find((f) => f.name === keys.currentKey);
            setFundReceiver(fund!);
          }}
        >
          {(item) => <SelectItem>{item.label}</SelectItem>}
        </Select>
        <NumberInput
          startContent={<Icon id="icon-coin-b" size="sm" />}
          hideStepper
          labelPlacement="outside-top"
          label="Monto a tranferir"
          placeholder="Ingresa un monto"
          name="amount"
          isRequired
        />
        <Button type="submit" color="primary" variant="shadow">
          Tranferir
        </Button>
      </form>

      <Progress
        hidden={isTransferring}
        isIndeterminate
        color="primary"
        size="sm"
      />

      <FundGlassmorphismCard hiddenActions {...fundReceiver} />
    </ModalWrapper>
  );
};
