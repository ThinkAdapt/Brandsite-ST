import React from "react";
import "./typography.css";

export type TextVariant =
  | "title-1"
  | "title-2"
  | "title-3"
  | "body-1"
  | "body-2"
  | "body-3"
  | "label-1"
  | "label-2"
  | "label-3"
  | "label-4"
  | "label-5";

export type TextWeight = "regular" | "medium" | "semibold";

export type PredefinedTextColor =
  | "neutral-100"
  | "neutral-200"
  | "neutral-300"
  | "neutral-400"
  | "neutral-500"
  | "neutral-600"
  | "neutral-700"
  | "neutral-800"
  | "neutral-900"
  | "primary";

export interface TextProps {
  variant?: TextVariant;
  color?: PredefinedTextColor | string;
  weight?: TextWeight;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  as?: React.ElementType;
}

const isPredefinedColor = (color: string): color is PredefinedTextColor => {
  const predefinedColors: PredefinedTextColor[] = [
    "neutral-100",
    "neutral-200",
    "neutral-300",
    "neutral-400",
    "neutral-500",
    "neutral-600",
    "neutral-700",
    "neutral-800",
    "neutral-900",
    "primary",
  ];
  return predefinedColors.includes(color as PredefinedTextColor);
};

export default function Text({
  variant = "body-1",
  color = "neutral-700",
  weight = "regular",
  children,
  className = "",
  style = {},
  as: Component = "p",
}: TextProps) {
  const baseClasses = [
    "typography-text",
    `text-${variant}`,
    `text-weight-${weight}`,
  ];

  const isCustomColor = !isPredefinedColor(color);
  if (!isCustomColor) {
    baseClasses.push(`text-color-${color}`);
  }

  if (className) {
    baseClasses.push(className);
  }

  const classes = baseClasses.join(" ");

  const mergedStyle: React.CSSProperties = {
    ...(isCustomColor && { color }),
    ...style,
  };

  return (
    <Component
      className={classes}
      style={Object.keys(mergedStyle).length > 0 ? mergedStyle : undefined}
    >
      {children}
    </Component>
  );
}
