import * as React from "react";
import type { SVGProps } from "react";
interface SVGRProps {
  title?: string;
  titleId?: string;
}
const SvgStageReadyLogo = ({
  title,
  titleId,
  ...props
}: SVGProps<SVGSVGElement> & SVGRProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 29 28"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <g filter="url(#stage-ready-logo_svg__a)">
      <path
        fill="#5455A9"
        d="M12.993 21.502c0 3.589-2.797 6.498-6.247 6.498S.5 25.09.5 21.502c0-3.59 2.797-6.498 6.246-6.498s6.247 2.909 6.247 6.498M28.5 21.502C28.5 25.09 25.703 28 22.254 28s-6.247-2.91-6.247-6.498c0-3.59 2.797-6.498 6.247-6.498s6.246 2.909 6.246 6.498"
      />
      <path
        fill="#00027F"
        d="M10.51.391c3.17-1.21 6.716.481 7.921 3.777l.006-.002c1.167 3.187.193 5.752-1.898 10.006a1.367 1.367 0 0 1-1.732.679c-4.279-1.703-6.663-2.947-7.78-6.119q-.037-.09-.071-.181C5.751 5.255 7.343 1.6 10.511.39"
      />
    </g>
    <defs>
      <filter
        id="stage-ready-logo_svg__a"
        width={28}
        height={32}
        x={0.5}
        y={-4}
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse"
      >
        <feFlood floodOpacity={0} result="BackgroundImageFix" />
        <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        />
        <feOffset dy={-4} />
        <feGaussianBlur stdDeviation={2} />
        <feComposite in2="hardAlpha" k2={-1} k3={1} operator="arithmetic" />
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0" />
        <feBlend in2="shape" result="effect1_innerShadow_3335_664" />
      </filter>
    </defs>
  </svg>
);
export default SvgStageReadyLogo;
