import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgPhoneFilled = ({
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
      d="m17.625 14.174 2.643 1.576c.546.326.828.96.703 1.584-.51 2.56-3.08 4.2-5.598 3.508A17.44 17.44 0 0 1 3.16 8.635c-.692-2.518.946-5.09 3.506-5.602l.017-.003a1.5 1.5 0 0 1 1.587.707l1.563 2.64a2.05 2.05 0 0 1-.629 2.751l-1.66 1.105a11.6 11.6 0 0 0 6.21 6.226l1.115-1.665a2.053 2.053 0 0 1 2.757-.62"
    />
  </svg>
);
export default SvgPhoneFilled;
