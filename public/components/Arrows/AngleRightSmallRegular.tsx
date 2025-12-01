import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgAngleRightSmallRegular = ({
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
      d="M10 16.75a.75.75 0 0 1-.53-1.281l3.47-3.47-3.47-3.47a.75.75 0 1 1 1.06-1.061l4 4a.75.75 0 0 1 0 1.06l-4 4a.75.75 0 0 1-.53.222"
    />
  </svg>
);
export default SvgAngleRightSmallRegular;
