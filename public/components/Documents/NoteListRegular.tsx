import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgNoteListRegular = ({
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
      d="M16.167 3.875H7.833c-2.015 0-3.125 1.11-3.125 3.125v10c0 2.015 1.11 3.125 3.125 3.125h8.334c2.015 0 3.125-1.11 3.125-3.125V7c0-2.015-1.11-3.125-3.125-3.125M18.042 17c0 1.314-.561 1.875-1.875 1.875H7.833c-1.314 0-1.875-.56-1.875-1.875V7c0-1.314.561-1.875 1.875-1.875h8.334c1.314 0 1.875.56 1.875 1.875zm-8.75-8.333a.625.625 0 1 1-1.25 0 .625.625 0 0 1 1.25 0m0 3.333a.625.625 0 1 1-1.25 0 .625.625 0 0 1 1.25 0m0 3.333a.625.625 0 1 1-1.25 0 .625.625 0 0 1 1.25 0m6.666-6.666c0 .345-.28.625-.625.625h-4.166a.625.625 0 0 1 0-1.25h4.166c.345 0 .625.28.625.625m0 3.333c0 .345-.28.625-.625.625h-4.166a.625.625 0 0 1 0-1.25h4.166c.345 0 .625.28.625.625m0 3.333c0 .345-.28.625-.625.625h-4.166a.625.625 0 0 1 0-1.25h4.166c.345 0 .625.28.625.625"
    />
  </svg>
);
export default SvgNoteListRegular;
