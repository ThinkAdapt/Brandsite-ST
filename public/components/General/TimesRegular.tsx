import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgTimesRegular = ({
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
      d="M15.442 14.558a.625.625 0 0 1-.884.885L10 10.884 5.44 15.443a.623.623 0 0 1-.883 0 .625.625 0 0 1 0-.885L9.116 10 4.558 5.442a.625.625 0 0 1 .884-.884l4.559 4.558 4.558-4.558a.625.625 0 1 1 .884.884L10.885 10z"
    />
  </svg>
);
export default SvgTimesRegular;
