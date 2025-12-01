import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgArrowRight = ({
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
      d="M17.243 10.24a.6.6 0 0 1-.135.202l-3.333 3.334a.624.624 0 0 1-.883 0 .625.625 0 0 1 0-.885l2.266-2.266H3.333a.625.625 0 0 1 0-1.25h11.825L12.89 7.108a.625.625 0 1 1 .884-.884l3.333 3.333a.62.62 0 0 1 .135.682"
    />
  </svg>
);
export default SvgArrowRight;
