import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgCalendarSearchRegular = ({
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
      fill="#0F0F0F"
      d="M15 3.125h-1.042V2.5a.625.625 0 0 0-1.25 0v.625H7.292V2.5a.625.625 0 0 0-1.25 0v.625H5c-2.015 0-3.125 1.11-3.125 3.125V15c0 2.015 1.11 3.125 3.125 3.125h10c2.015 0 3.125-1.11 3.125-3.125V6.25c0-2.015-1.11-3.125-3.125-3.125M5 4.375h1.042V5a.625.625 0 0 0 1.25 0v-.625h5.416V5a.625.625 0 0 0 1.25 0v-.625H15c1.314 0 1.875.56 1.875 1.875v.625H3.125V6.25c0-1.314.56-1.875 1.875-1.875m10 12.5H5c-1.314 0-1.875-.56-1.875-1.875V8.125h13.75V15c0 1.314-.56 1.875-1.875 1.875m-2.932-3.192c.315-.48.501-1.053.501-1.67a3.06 3.06 0 0 0-3.055-3.055 3.06 3.06 0 0 0-3.056 3.055 3.06 3.06 0 0 0 3.056 3.056c.617 0 1.19-.187 1.67-.502l1.29 1.29a.623.623 0 0 0 .883 0 .625.625 0 0 0 0-.884zm-4.36-1.669c0-.996.81-1.806 1.806-1.806.995 0 1.805.81 1.805 1.806s-.81 1.806-1.805 1.806c-.996 0-1.806-.81-1.806-1.806"
    />
  </svg>
);
export default SvgCalendarSearchRegular;
