import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgArrowRightSmallRegular = ({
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
      d="M20.692 12.287a.8.8 0 0 1-.162.244l-4 4a.75.75 0 0 1-1.06 0 .75.75 0 0 1 0-1.061l2.72-2.72H4a.75.75 0 0 1 0-1.5h14.189l-2.72-2.72a.75.75 0 0 1 1.061-1.061l4 4a.75.75 0 0 1 .162.818"
    />
  </svg>
);
export default SvgArrowRightSmallRegular;
