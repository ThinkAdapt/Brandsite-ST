import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgChartPieFilled = ({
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
      d="M20.944 10.819a1.25 1.25 0 0 1-.944.431h-6.008a1.243 1.243 0 0 1-1.242-1.242V4a1.25 1.25 0 0 1 1.412-1.238 8.34 8.34 0 0 1 7.076 7.076c.05.352-.058.71-.294.981m-1.963 2.784a1.2 1.2 0 0 0-.938-.446h-5.95c-.69 0-1.25-.561-1.25-1.25v-5.95a1.21 1.21 0 0 0-.446-.939 1.17 1.17 0 0 0-.972-.245 8.38 8.38 0 0 0-5.303 3.583c-1.23 1.865-1.653 4.123-1.188 6.356.655 3.144 3.208 5.696 6.353 6.352a8.7 8.7 0 0 0 1.777.185 8.27 8.27 0 0 0 4.578-1.37 8.38 8.38 0 0 0 3.583-5.304 1.16 1.16 0 0 0-.244-.972"
    />
  </svg>
);
export default SvgChartPieFilled;
