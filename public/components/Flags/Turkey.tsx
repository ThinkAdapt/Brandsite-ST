import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgTurkey = ({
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
    <g clipPath="url(#turkey_svg__a)">
      <path
        fill="#D80027"
        d="M14 28c7.732 0 14-6.268 14-14S21.732 0 14 0 0 6.268 0 14s6.268 14 14 14"
      />
      <path
        fill="#F0F0F0"
        d="m13.426 11.44 1.149 1.583 1.86-.603L15.285 14l1.148 1.583-1.86-.605-1.15 1.581.001-1.956-1.86-.605 1.86-.603z"
      />
      <path
        fill="#F0F0F0"
        d="M10.29 17.957a3.957 3.957 0 1 1 1.883-7.438 4.87 4.87 0 1 0 0 6.962c-.56.303-1.201.476-1.882.476"
      />
    </g>
    <defs>
      <clipPath id="turkey_svg__a">
        <path fill="#fff" d="M0 0h28v28H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgTurkey;
