import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgGridSquareRegular = ({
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
      d="M18.5 10.75h-3c-1.409 0-2.25-.841-2.25-2.25v-3c0-1.409.841-2.25 2.25-2.25h3c1.409 0 2.25.841 2.25 2.25v3c0 1.409-.841 2.25-2.25 2.25m-3-6c-.589 0-.75.161-.75.75v3c0 .589.161.75.75.75h3c.589 0 .75-.161.75-.75v-3c0-.589-.161-.75-.75-.75zm-7 6h-3c-1.409 0-2.25-.841-2.25-2.25v-3c0-1.409.841-2.25 2.25-2.25h3c1.409 0 2.25.841 2.25 2.25v3c0 1.409-.841 2.25-2.25 2.25m-3-6c-.589 0-.75.161-.75.75v3c0 .589.161.75.75.75h3c.589 0 .75-.161.75-.75v-3c0-.589-.161-.75-.75-.75zm13 16h-3c-1.409 0-2.25-.841-2.25-2.25v-3c0-1.409.841-2.25 2.25-2.25h3c1.409 0 2.25.841 2.25 2.25v3c0 1.409-.841 2.25-2.25 2.25m-3-6c-.589 0-.75.161-.75.75v3c0 .589.161.75.75.75h3c.589 0 .75-.161.75-.75v-3c0-.589-.161-.75-.75-.75zm-7 6h-3c-1.409 0-2.25-.841-2.25-2.25v-3c0-1.409.841-2.25 2.25-2.25h3c1.409 0 2.25.841 2.25 2.25v3c0 1.409-.841 2.25-2.25 2.25m-3-6c-.589 0-.75.161-.75.75v3c0 .589.161.75.75.75h3c.589 0 .75-.161.75-.75v-3c0-.589-.161-.75-.75-.75z"
    />
  </svg>
);
export default SvgGridSquareRegular;
