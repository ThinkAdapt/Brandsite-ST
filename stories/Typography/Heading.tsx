import React from "react";
import "./typography.css";

export type HeadingVariant =
  | "display-1"
  | "display-2"
  | "headline-1"
  | "headline-2"
  | "headline-3";

export type HeadingWeight = "regular" | "medium" | "semibold";

export type HeadingTag = "h1" | "h2" | "h3";

export type PredefinedHeadingColor =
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

export interface HeadingProps {
  variant?: HeadingVariant;
  color?: PredefinedHeadingColor | string;
  weight?: HeadingWeight;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  as?: HeadingTag;
}

const isPredefinedColor = (color: string): color is PredefinedHeadingColor => {
  const predefinedColors: PredefinedHeadingColor[] = [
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
  return predefinedColors.includes(color as PredefinedHeadingColor);
};

export default function Heading({
  variant = "headline-1",
  color = "neutral-900",
  weight = "semibold",
  children,
  className = "",
  style = {},
  as = "h2",
}: HeadingProps) {
  const Component = as;

  const baseClasses = [
    "typography-heading",
    `heading-${variant}`,
    `heading-weight-${weight}`,
  ];

  const isCustomColor = !isPredefinedColor(color);
  if (!isCustomColor) {
    baseClasses.push(`heading-color-${color}`);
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
