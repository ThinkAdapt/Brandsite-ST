import * as React from "react";
import Link from "next/link";
import "./linkButton.css";

export type LinkButtonProps = {
  href: string;
  label?: React.ReactNode;
  icon?: React.ReactNode;
  variant?: "text-only" | "icon-left" | "icon-right" | "icon-only";
  size?: "small" | "medium" | "large";
  color?: "orange" | "navy";
  theme?: "primary" | "secondary" | "tertiary";
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  style?: React.CSSProperties;
  className?: string;
  target?: "_blank" | "_self" | "_parent" | "_top";
  ariaLabel?: string;
};

export function LinkButton({
  href,
  label,
  icon,
  variant = "text-only",
  size = "medium",
  color = "orange",
  theme = "primary",
  disabled = false,
  onClick,
  style,
  className = "",
  target = "_self",
  ariaLabel,
}: LinkButtonProps) {
  const baseClassName = `btn ${color} ${theme} ${size} ${variant} ${disabled ? "disabled pointer-events-none" : ""} ${className}`;

  const accessibleName = variant === "icon-only" 
    ? (ariaLabel || (typeof label === 'string' ? label : undefined))
    : undefined;

  const isExternal = href.startsWith('http://') || href.startsWith('https://');

  if (isExternal) {
    return (
      <a
        href={href}
        className={baseClassName}
        style={style}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        aria-disabled={disabled}
        aria-label={accessibleName}
        onClick={onClick}
      >
        {variant === "icon-left" && icon && <span className="icon">{icon}</span>}

        {variant !== "icon-only" && label}

        {variant === "icon-right" && icon && <span className="icon">{icon}</span>}

        {variant === "icon-only" && icon}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={baseClassName}
      style={style}
      target={target}
      aria-disabled={disabled}
      aria-label={accessibleName}
      onClick={onClick}
    >
      {variant === "icon-left" && icon && <span className="icon">{icon}</span>}

      {variant !== "icon-only" && label}

      {variant === "icon-right" && icon && <span className="icon">{icon}</span>}

      {variant === "icon-only" && icon}
    </Link>
  );
}
