type IconSize = "xs" | "sm" | "md" | "lg" | "xl";

interface IconProps {
  id: string;
  size?: IconSize;
  className?: string;
  ariaLabel?: string;
}

const sizeMap: Record<IconSize, string> = {
  xs: "w-4 h-4",
  sm: "w-6 h-6",
  md: "w-8 h-8",
  lg: "w-12 h-12",
  xl: "w-16 h-16",
};

/**
 * Componente de ícono reutilizable que utiliza SVG sprites para renderizar íconos.
 *
 * @component
 * @example
 * ```tsx
 * <Icon id="home" size="lg" ariaLabel="Inicio" />
 * ```
 */
export default function Icon({
  id,
  size = "md",
  className = "",
  ariaLabel,
}: IconProps) {
  return (
    <svg
      className={`inline-block ${sizeMap[size]} ${className}`}
      aria-label={ariaLabel}
      role="img"
    >
      <use href={`/sprite.svg#${id}`} />
    </svg>
  );
}
