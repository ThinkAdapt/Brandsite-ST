import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgCommentIcon = ({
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
      d="M12 5.333c-4.142 0-7.5 2.5-7.5 6.668 0 1.767.608 3.242 1.625 4.342-.125.8-.575 1.717-1.483 2.45-.275.234-.117.692.241.7 1.184.042 3.009-.116 4.125-1.308a9.2 9.2 0 0 0 2.992.483c4.142 0 7.5-2.5 7.5-6.667 0-4.168-3.358-6.668-7.5-6.668m.625 9.167a.625.625 0 0 1-1.25 0V12a.625.625 0 0 1 1.25 0zm-.608-4.167a.837.837 0 0 1-.838-.833c0-.46.37-.833.83-.833h.008a.833.833 0 1 1 0 1.666"
    />
  </svg>
);
export default SvgCommentIcon;
