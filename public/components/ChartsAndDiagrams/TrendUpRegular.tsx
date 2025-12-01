import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgTrendUpRegular = ({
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
      d="M21.75 7v4.154a.75.75 0 0 1-1.5 0V8.811l-6.013 6.013a1.75 1.75 0 0 1-2.475 0l-2.586-2.586a.25.25 0 0 0-.354 0l-5.293 5.293a.75.75 0 0 1-1.06 0 .75.75 0 0 1 0-1.061l5.293-5.293a1.75 1.75 0 0 1 2.475 0l2.586 2.586a.25.25 0 0 0 .354 0L19.19 7.75h-2.343a.75.75 0 0 1 0-1.5H21a.75.75 0 0 1 .75.75"
    />
  </svg>
);
export default SvgTrendUpRegular;
