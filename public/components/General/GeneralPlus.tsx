import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgGeneralPlus = ({
  title,
  titleId,
  ...props
}: SVGProps<SVGSVGElement> & SVGRProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 28 28"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <path
      fill="currentColor"
      d="M23.042 14a.875.875 0 0 1-.875.875h-7.292v7.292a.875.875 0 0 1-1.75 0v-7.292H5.833a.875.875 0 0 1 0-1.75h7.292V5.833a.875.875 0 0 1 1.75 0v7.292h7.292c.483 0 .875.392.875.875"
    />
  </svg>
);
export default SvgGeneralPlus;
