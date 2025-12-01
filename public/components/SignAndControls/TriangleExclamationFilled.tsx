import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgTriangleExclamationFilled = ({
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
      d="M21.607 17.152 15 4.796c-1.28-2.395-4.719-2.395-6 0L2.393 17.152C1.22 19.348 2.813 22 5.31 22h13.383c2.494 0 4.09-2.653 2.915-4.848M11.25 10a.75.75 0 0 1 1.5 0v4a.75.75 0 0 1-1.5 0zm.77 8a1.005 1.005 0 0 1-1.005-1c0-.552.443-1 .995-1h.01a1 1 0 1 1 0 2"
    />
  </svg>
);
export default SvgTriangleExclamationFilled;
