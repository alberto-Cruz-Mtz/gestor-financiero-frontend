import type { Color } from "@/types";
import type { Category } from "./components/RecentTransactionTable/types";

export const CategoryColor: Record<Category, Color> = {
  Subscription: "danger",
  Income: "success",
  Food: "primary",
  Transport: "secondary",
  Entertainment: "flamingo",
  Health: "robins-egg",
  Other: "default",
};

export const CategoryName: Record<Category, string> = {
  Health: "Salud",
  Other: "Otro",
  Subscription: "Suscripción",
  Entertainment: "Entretenimiento",
  Food: "Comida",
  Income: "Ingreso",
  Transport: "Transporte",
};
