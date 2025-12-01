import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgUserFilled = ({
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
      d="M8.009 6.5c0-2.206 1.794-4 4-4s4 1.794 4 4-1.794 4-4 4-4-1.794-4-4m5.991 6h-4c-4.06 0-5.5 2.973-5.5 5.519 0 2.277 1.211 3.481 3.503 3.481h7.994c2.292 0 3.503-1.204 3.503-3.481 0-2.546-1.44-5.519-5.5-5.519"
    />
  </svg>
);
export default SvgUserFilled;
