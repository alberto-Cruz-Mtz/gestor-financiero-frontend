import type { FundIcon } from "./features/fund/constants";

export type Color =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "warning"
  | "default"
  | "flamingo"
  | "robins-egg"
  | "chinese-black";

export interface Fund {
  id?: string;
  color: Color;
  amount: number;
  currency: string;
  name: string;
  icon?: FundIcon;
}
