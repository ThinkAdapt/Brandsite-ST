import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgArrowSimpleMedium = ({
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
      d="M15 19.75a.74.74 0 0 1-.53-.22l-7-7a.75.75 0 0 1 0-1.061l7-7a.75.75 0 0 1 1.06 1.06L9.06 12l6.47 6.47a.75.75 0 0 1-.53 1.28"
    />
  </svg>
);
export default SvgArrowSimpleMedium;
