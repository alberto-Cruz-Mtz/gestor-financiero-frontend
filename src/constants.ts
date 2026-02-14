import type { Color } from "./types";

export interface ColorVariants {
  background: string;
  backgroundDark: string; // bg-color-900
  accent: string;
  foreground: string;
  foregroundLight: string; // text-color-100
  foregroundAccent: string; // text-color
  fill: string;
  gradient?: string; // bg-gradient-to-r from-color-600 to-color-600
}

export const COLOR_VARIANTS: Record<Color, ColorVariants> = {
  primary: {
    background: "bg-primary-50",
    backgroundDark: "bg-primary-900",
    accent: "bg-primary",
    foregroundAccent: "text-primary",
    foreground: "text-primary-700",
    foregroundLight: "text-primary-100",
    fill: "fill-primary",
    gradient:
      "bg-gradient-to-r from-primary-600 to-primary-200 via-primary-400 ",
  },
  secondary: {
    background: "bg-secondary-50",
    backgroundDark: "bg-secondary-900",
    accent: "bg-secondary",
    foregroundAccent: "text-secondary",
    foreground: "text-secondary-700",
    foregroundLight: "text-secondary-100",
    fill: "fill-secondary",
    gradient: "bg-gradient-to-r from-secondary-600 to-secondary-400",
  },
  success: {
    background: "bg-success-50",
    backgroundDark: "bg-success-900",
    accent: "bg-success",
    foregroundAccent: "text-success",
    foreground: "text-success-700",
    foregroundLight: "text-success-100",
    fill: "fill-success",
    gradient: "bg-gradient-to-r from-success-600 to-success-400",
  },
  warning: {
    background: "bg-warning-50",
    backgroundDark: "bg-warning-900",
    accent: "bg-warning",
    foregroundAccent: "text-warning",
    foreground: "text-warning-700",
    foregroundLight: "text-warning-100",
    fill: "fill-warning",
    gradient: "bg-gradient-to-r from-warning-600 to-warning-400",
  },
  danger: {
    background: "bg-danger-50",
    backgroundDark: "bg-danger-900",
    accent: "bg-danger",
    foregroundAccent: "text-danger",
    foreground: "text-danger-700",
    foregroundLight: "text-danger-100",
    fill: "fill-danger",
    gradient: "bg-gradient-to-r from-danger-600 to-danger-400",
  },
  flamingo: {
    background: "bg-flamingo-50",
    backgroundDark: "bg-flamingo-900",
    accent: "bg-flamingo",
    foregroundAccent: "text-flamingo",
    foreground: "text-flamingo-700",
    foregroundLight: "text-flamingo-100",
    fill: "fill-flamingo",
    gradient: "bg-gradient-to-r from-flamingo-600 to-flamingo-400",
  },
  "robins-egg": {
    background: "bg-robins-egg-50",
    backgroundDark: "bg-robins-egg-900",
    accent: "bg-robins-egg",
    foregroundAccent: "text-robins-egg",
    foreground: "text-robins-egg-700",
    foregroundLight: "text-robins-egg-100",
    fill: "fill-robins-egg",
    gradient: "bg-gradient-to-r from-robins-egg-600 to-robins-egg-400",
  },
  "chinese-black": {
    background: "bg-chinese-black-50",
    backgroundDark: "bg-chinese-black-900",
    accent: "bg-chinese-black",
    foregroundAccent: "text-chinese-black",
    foreground: "text-chinese-black-700",
    foregroundLight: "text-chinese-black-100",
    fill: "fill-chinese-black",
    gradient: "bg-gradient-to-r from-chinese-black-600 to-chinese-black-400",
  },
  default: {
    background: "bg-default-50",
    backgroundDark: "bg-default-900",
    accent: "bg-default",
    foregroundAccent: "text-default",
    foreground: "text-default-700",
    foregroundLight: "text-default-100",
    fill: "fill-default",
    gradient: "bg-gradient-to-r from-default-600 to-default-400",
  },
};
