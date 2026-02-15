import type { Column } from "@/features/dashboard/components/RecentTransactionTable/types";
import type { Color } from "@/types";

export type FundIcon =
  | "icon-payments"
  | "icon-delivery-truck"
  | "icon-shopping-cart"
  | "icon-credit-card"
  | "icon-shop"
  | "icon-start-moving"
  | "icon-light-bulb"
  | "icon-fire"
  | "icon-gem-stone"
  | "icon-trophy"
  | "icon-cup-hot"
  | "icon-compass"
  | "icon-aeroplane"
  | "icon-rocket"
  | "icon-gift"
  | "icon-coin-b"
  | "icon-question";

export const ICONS_FUND_TYPE: Column<FundIcon>[] = [
  { key: "icon-payments", label: "payments" },
  { key: "icon-delivery-truck", label: "delivery truck" },
  { key: "icon-shopping-cart", label: "shopping cart" },
  { key: "icon-credit-card", label: "credit card" },
  { key: "icon-shop", label: "shop" },
  { key: "icon-start-moving", label: "start moving" },
  { key: "icon-light-bulb", label: "light bulb" },
  { key: "icon-fire", label: "fire" },
  { key: "icon-gem-stone", label: "gem stone" },
  { key: "icon-trophy", label: "trophy" },
  { key: "icon-cup-hot", label: "cup hot" },
  { key: "icon-compass", label: "compass" },
  { key: "icon-aeroplane", label: "aeroplane" },
  { key: "icon-rocket", label: "rocket" },
  { key: "icon-gift", label: "gift" },
  { key: "icon-coin-b", label: "coin" },
] as const satisfies Column<FundIcon>[];

export const COLORS_FUND_TYPE: Column<Color>[] = [
  {
    key: "primary",
    label: "primary",
  },
  {
    key: "secondary",
    label: "secondary",
  },
  {
    key: "success",
    label: "success",
  },
  {
    key: "danger",
    label: "danger",
  },
  {
    key: "warning",
    label: "warning",
  },
  {
    key: "flamingo",
    label: "flamingo",
  },
  { key: "robins-egg", label: "robins-egg" },
  { key: "chinese-black", label: "chinese black" },
  { key: "default", label: "default" },
] as const satisfies Column<Color>[];
