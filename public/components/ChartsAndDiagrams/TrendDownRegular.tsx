import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgTrendDownRegular = ({
  title,
  titleId,
  ...props
}: SVGProps<SVGSVGElement> & SVGRProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 24 24"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <path
      fill="currentColor"
      d="M21.75 17a.75.75 0 0 1-.75.751h-4.154a.75.75 0 0 1 0-1.5h2.343l-6.013-6.013a.25.25 0 0 0-.354 0l-2.586 2.586a1.75 1.75 0 0 1-2.475 0L2.468 7.531A.75.75 0 0 1 3.529 6.47l5.293 5.293a.25.25 0 0 0 .354 0l2.586-2.586a1.75 1.75 0 0 1 2.475 0l6.013 6.013v-2.343a.75.75 0 0 1 1.5 0z"
    />
  </svg>
);
export default SvgTrendDownRegular;
