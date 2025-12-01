import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgMessageCheckAltFilled = ({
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
      d="M18 3H6Q3 3 3 6v15l3-3h12q3 0 3-3V6q0-3-3-3m-2.447 6.03-4 4a.75.75 0 0 1-1.06 0l-2-2a.75.75 0 1 1 1.061-1.061l1.47 1.47 3.47-3.47a.75.75 0 1 1 1.059 1.061"
    />
  </svg>
);
export default SvgMessageCheckAltFilled;
