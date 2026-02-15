import Icon from "@/components/Icon";
import { NumberInput } from "@heroui/number-input";

interface CurrencySelectProps {
  defaultCurrency?: "MXN" | "USD" | "EUR" | "BRL" | "CLP" | "COP";
  readonly?: boolean;
}

export const FieldAmount = (props: CurrencySelectProps) => {
  return (
    <NumberInput
      name="amount"
      label="Monto"
      labelPlacement="outside-top"
      placeholder="Monto Inicial"
      description="Ej: $200.00, 1000.00, 12,500.00"
      minValue={0}
      hideStepper
      startContent={<Icon id="icon-dollar" size="sm" />}
      variant="bordered"
      errorMessage="El monto inicial es obligatorio y debe ser un número positivo"
      endContent={<CurrencySelect {...props} />}
      isRequired
    />
  );
};

const CurrencySelect = ({
  defaultCurrency = "MXN",
  readonly,
}: CurrencySelectProps) => {
  return (
    <div className="flex items-center">
      <label className="sr-only" htmlFor="currency">
        Currency
      </label>
      <select
        aria-label="Select currency"
        disabled={readonly}
        className="outline-solid outline-transparent border-0 bg-transparent text-default-400 text-small"
        defaultValue={defaultCurrency}
        id="currency"
        name="currency"
      >
        <option aria-label="Mexico Peso" value="MXN">
          MXN
        </option>
        <option aria-label="US Dollar" value="USD">
          USD
        </option>
        <option aria-label="Argentine Peso" value="ARS">
          ARS
        </option>
        <option aria-label="Euro" value="EUR">
          EUR
        </option>
      </select>
    </div>
  );
};
