import { extendVariants } from "@heroui/system";
import { Chip as HeroUIChip } from "@heroui/chip";

export const Chip = extendVariants(HeroUIChip, {
  variants: {
    // 1. REGISTRO: Solo declaramos que los colores existen.
    // Dejamos el objeto vacío para no inyectar estilos "globales" que contaminen.
    color: {
      flamingo: {},
      "robins-egg": {},
      "chinese-black": {},
    },
    variant: {},
  },
  defaultVariants: {
    variant: "solid",
    size: "md",
  },
  compoundVariants: [
    {
      color: "flamingo",
      variant: "bordered",
      class: "border-flamingo-500 text-flamingo-700",
    },
    {
      color: "flamingo",
      variant: "solid",
      class: "bg-flamingo-500 text-white",
    },
    {
      color: "robins-egg",
      variant: "solid",
      class: "bg-robins-egg-500 text-white",
    },
    {
      color: "robins-egg",
      variant: "bordered",
      class: "border-robins-egg-500 text-robins-egg-700",
    },
    {
      color: "chinese-black",
      variant: "solid",
      class: "bg-chinese-black-500 text-white",
    },
    {
      color: "chinese-black",
      variant: "bordered",
      class: "border-chinese-black-500 text-chinese-black-700",
    },
  ],
});
