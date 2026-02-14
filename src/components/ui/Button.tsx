import { extendVariants } from "@heroui/system";
import { Button as HeroUiButton } from "@heroui/button";

export const Button = extendVariants(HeroUiButton, {
  variants: {
    color: {
      flamingo: "",
      "robins-egg": "",
      "chinese-black": "",
    },
    variant: {},
  },
  defaultVariants: {
    color: "default",
    variant: "solid",
    size: "md",
  },
  compoundVariants: [
    {
      color: "flamingo",
      variant: "solid",
      class: "bg-flamingo-50",
    },
    {
      color: "flamingo",
      variant: "flat",
      class: "bg-flamingo-50 text-flamingo-700",
    },
    {
      color: "robins-egg",
      variant: "solid",
      class: "bg-robins-egg-50",
    },
    {
      color: "robins-egg",
      variant: "flat",
      class: "bg-robins-egg-50 text-robins-egg-700",
    },
    {
      color: "chinese-black",
      variant: "solid",
      class: "bg-chinese-black-50",
    },
    {
      color: "chinese-black",
      variant: "flat",
      class: "bg-chinese-black-50 text-chinese-black-700",
    },
  ],
});
