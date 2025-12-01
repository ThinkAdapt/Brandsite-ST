import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgArrowShareFilled = ({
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
      d="M13 4.991c0-.895 1.094-1.33 1.709-.679l5.928 6.27a1.327 1.327 0 0 1 0 1.824l-5.928 6.27c-.615.65-1.709.215-1.709-.679v-3.505c-7.563 0-8.064 2.47-8.032 5.037.006.49-.643.652-.885.227C3.467 18.676 3 17.2 3 15.491c0-6.495 7-6.994 10-6.994z"
    />
  </svg>
);
export default SvgArrowShareFilled;
