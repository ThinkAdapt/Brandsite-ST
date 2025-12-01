import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgCheckFilled = ({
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
      d="M9 18h-.004a1 1 0 0 1-.708-.298l-4-4.062a.999.999 0 1 1 1.425-1.403l3.293 3.344 9.288-9.287a.999.999 0 1 1 1.414 1.414l-10 10A1 1 0 0 1 9 18"
    />
  </svg>
);
export default SvgCheckFilled;
