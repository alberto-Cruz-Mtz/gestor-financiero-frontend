import type { Color } from "./types";

interface ColorStyle {
  bg: string;
  dot: string;
  text: string;
}

export const ColorStyles: Record<Color, ColorStyle> = {
  primary: {
    bg: "bg-primary-50",
    dot: "bg-primary",
    text: "text-primary-700",
  },
  secondary: {
    bg: "bg-secondary-50",
    dot: "bg-secondary",
    text: "text-secondary-700",
  },
  success: {
    bg: "bg-success-50",
    dot: "bg-success",
    text: "text-success-700",
  },
  warning: {
    bg: "bg-warning-50",
    dot: "bg-warning",
    text: "text-warning-700",
  },
  danger: {
    bg: "bg-danger-50",
    dot: "bg-danger",
    text: "text-danger-700",
  },
  flamingo: {
    bg: "bg-flamingo-50",
    dot: "bg-flamingo",
    text: "text-flamingo-700",
  },
  "robins-egg": {
    bg: "bg-robins-egg-50",
    dot: "bg-robins-egg",
    text: "text-robins-egg-700",
  },
  default: {
    bg: "bg-default-50",
    dot: "bg-default",
    text: "text-default-700",
  },
};
