import type { Color } from "@/types";
import type { FundIcon } from "./constants";

export interface FundCardProps {
  color: Color;
  amount: number;
  currency: string;
  name: string;
  icon?: FundIcon;
}

export const fundMock: FundCardProps[] = [
  {
    color: "primary",
    name: "Ahorro Vivienda",
    amount: 45000.0,
    currency: "MXN",
    icon: "icon-shop",
  },
  {
    color: "secondary",
    name: "Fondo Emergencia",
    amount: 28750.5,
    currency: "MXN",
    icon: "icon-fire",
  },
  {
    color: "warning",
    name: "Inversión Cripto",
    amount: 15300.75,
    currency: "MXN",
    icon: "icon-gem-stone",
  },
  {
    color: "success",
    name: "Vacaciones 2025",
    amount: 8900.0,
    currency: "MXN",
    icon: "icon-aeroplane",
  },
  {
    color: "danger",
    name: "Fondo Médico",
    amount: 12500.25,
    currency: "MXN",
    icon: "icon-credit-card",
  },
  {
    color: "default",
    name: "Gastos Varios",
    amount: 5200.0,
    currency: "MXN",
    icon: "icon-shopping-cart",
  },
  {
    color: "robins-egg",
    name: "Educación Hijos",
    amount: 62300.0,
    currency: "MXN",
    icon: "icon-light-bulb",
  },
  {
    color: "chinese-black",
    name: "Auto Nuevo",
    amount: 38450.75,
    currency: "MXN",
    icon: "icon-delivery-truck",
  },
  {
    color: "flamingo",
    name: "Fondo Retiro",
    amount: 125000.0,
    currency: "MXN",
    icon: "icon-trophy",
  },
];
