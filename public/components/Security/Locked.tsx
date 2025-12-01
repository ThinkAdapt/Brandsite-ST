import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgLocked = ({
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
      d="M13.958 6.92V5.833A3.963 3.963 0 0 0 10 1.875a3.963 3.963 0 0 0-3.958 3.958V6.92c-1.615.214-2.5 1.285-2.5 3.08v5c0 2.015 1.11 3.125 3.125 3.125h6.666c2.015 0 3.125-1.11 3.125-3.125v-5c0-1.794-.885-2.865-2.5-3.08M10 3.125a2.71 2.71 0 0 1 2.708 2.708v1.042H7.292V5.833A2.71 2.71 0 0 1 10 3.125M15.208 15c0 1.314-.56 1.875-1.875 1.875H6.667c-1.314 0-1.875-.56-1.875-1.875v-5c0-1.314.56-1.875 1.875-1.875h6.666c1.315 0 1.875.56 1.875 1.875zm-4.15-3.333c0 .343-.176.633-.433.822v1.678a.625.625 0 0 1-1.25 0v-1.699a1.02 1.02 0 0 1-.404-.801c0-.575.462-1.042 1.037-1.042h.009c.575 0 1.041.467 1.041 1.042"
    />
  </svg>
);
export default SvgLocked;
