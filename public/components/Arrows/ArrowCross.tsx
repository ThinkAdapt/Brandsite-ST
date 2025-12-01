import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgArrowCross = ({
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
      d="M18.458 6.167V14.5a.625.625 0 0 1-1.25 0V7.676l-9.766 9.766a.623.623 0 0 1-.884 0 .625.625 0 0 1 0-.884l9.767-9.766H9.5a.625.625 0 0 1 0-1.25h8.333a.626.626 0 0 1 .625.625"
    />
  </svg>
);
export default SvgArrowCross;
