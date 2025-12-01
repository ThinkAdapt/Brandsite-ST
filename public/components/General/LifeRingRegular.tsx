import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgLifeRingRegular = ({
  title,
  titleId,
  ...props
}: SVGProps<SVGSVGElement> & SVGRProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 20 20"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <path
      fill="currentColor"
      d="M10 1.042C5.06 1.042 1.042 5.06 1.042 10c0 4.94 4.018 8.958 8.958 8.958S18.958 14.94 18.958 10c0-4.94-4.018-8.958-8.958-8.958m5.87 13.943-2.41-2.41c.538-.722.87-1.607.87-2.575 0-.967-.332-1.853-.87-2.575l2.41-2.41A7.67 7.67 0 0 1 17.707 10c0 1.9-.695 3.64-1.839 4.985M6.921 10A3.08 3.08 0 0 1 10 6.922 3.08 3.08 0 0 1 13.078 10 3.08 3.08 0 0 1 10 13.078 3.08 3.08 0 0 1 6.922 10m8.063-5.868-2.41 2.41A4.3 4.3 0 0 0 10 5.672c-.967 0-1.853.331-2.575.87l-2.41-2.41a7.67 7.67 0 0 1 9.97 0m-10.854.883 2.41 2.41A4.3 4.3 0 0 0 5.67 10c0 .967.33 1.853.87 2.575l-2.41 2.41A7.67 7.67 0 0 1 2.29 10c0-1.9.696-3.64 1.84-4.985m.884 10.853 2.41-2.41c.722.54 1.608.87 2.575.87s1.853-.331 2.575-.87l2.41 2.41a7.67 7.67 0 0 1-9.97 0"
    />
  </svg>
);
export default SvgLifeRingRegular;
