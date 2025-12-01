import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgNotifications = ({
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
      d="M14 25.375a3.19 3.19 0 0 1-2.774-1.6.876.876 0 0 1 1.512-.883c.535.919 1.989.919 2.524 0a.876.876 0 0 1 1.512.882A3.19 3.19 0 0 1 14 25.375m10.12-3.996a.88.88 0 0 0-.103-.925c-.022-.027-2.148-2.733-2.148-5.87v-4.09c0-4.339-3.53-7.869-7.869-7.869s-7.87 3.53-7.87 7.87v4.088c0 3.138-2.125 5.844-2.147 5.871a.876.876 0 0 0 .684 1.421h18.666a.88.88 0 0 0 .788-.496M7.88 14.583v-4.089A6.126 6.126 0 0 1 14 4.375a6.126 6.126 0 0 1 6.12 6.12v4.088c0 2.259.874 4.268 1.595 5.542H6.284c.722-1.274 1.597-3.283 1.597-5.542"
    />
  </svg>
);
export default SvgNotifications;
