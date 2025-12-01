import * as React from "react";
import "./button.css";

export type ButtonProps = {
  label?: React.ReactNode;
  icon?: React.ReactNode;
  variant?: "text-only" | "icon-left" | "icon-right" | "icon-only";
  size?: "small" | "medium" | "large";
  theme?: "primary" | "secondary" | "tertiary";
  color?: "orange" | "navy";
  disabled?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  style?: React.CSSProperties;
  ariaLabel?: string;
};

export function Button({
  label,
  icon,
  variant = "text-only",
  size = "medium",
  theme = "primary",
  color = "orange",
  disabled = false,
  onClick,
  type = "button",
  style,
  ariaLabel,
}: ButtonProps) {
  const [isPressed, setIsPressed] = React.useState(false);

  const handleMouseDown = () => {
    if (!disabled) setIsPressed(true);
  };

  const handleMouseUp = () => {
    if (!disabled) setIsPressed(false);
  };

  const handleMouseLeave = () => {
    if (!disabled) setIsPressed(false);
  };

  const className = `btn ${theme} ${color} ${size} ${variant} ${isPressed ? "pressed" : ""} ${disabled ? "disabled" : ""}`;

  const accessibleName = variant === "icon-only" 
    ? (ariaLabel || (typeof label === 'string' ? label : undefined))
    : undefined;

  return (
    <button
      type={type}
      className={className}
      style={style}
      disabled={disabled}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      onClick={!disabled ? onClick : undefined}
      aria-label={accessibleName}
    >
      {variant === "icon-left" && icon && <span className="icon">{icon}</span>}

      {variant !== "icon-only" && label}

      {variant === "icon-right" && icon && <span className="icon">{icon}</span>}

      {variant === "icon-only" && icon}
    </button>
  );
}
