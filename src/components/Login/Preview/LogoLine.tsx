"use client";

import { useHum, type HumProps } from "./useHum";

// Long enough to reach the edge of a very wide screen. The page clips the rest.
const LINE_LENGTH = 2000;

// Draws one side of the line, starting at the ring and moving outward.
const getPath = (level: number, phase: number) => {
  const height = 7 + level * 11;
  const reach = 70 + level * 190;
  const points: string[] = [];

  for (let x = 0; x <= LINE_LENGTH; x += 3) {
    const fade = height * Math.exp(-x / reach);
    if (fade < 0.05) break;

    const y = -fade * Math.min(1, x / 24) * Math.sin(x / 13 - phase);
    points.push(`${x} ${y.toFixed(2)}`);
  }

  return `M${points.join("L")}L${LINE_LENGTH} 0`;
};

const STILL_PATH = getPath(0, 0);

const draw = (svg: SVGSVGElement, level: number, phase: number) => {
  const path = getPath(level, phase);
  svg
    .querySelectorAll("path")
    .forEach((element) => element.setAttribute("d", path));
};

const LogoLine = (props: HumProps) => {
  const svgRef = useHum(props, draw);

  return (
    <div
      aria-hidden
      className="relative h-20 shrink-0 md:h-28">
      <div className="absolute inset-0 mask-[linear-gradient(to_right,rgb(0_0_0/10%),black,rgb(0_0_0/10%))]">
        <svg
          ref={svgRef}
          width="1"
          height="1"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          className="absolute top-1/2 left-1/2 overflow-visible stroke-foreground/60">
          <path
            d={STILL_PATH}
            className="translate-x-[45px] md:translate-x-[61px]"
          />
          <g transform="rotate(180)">
            <path
              d={STILL_PATH}
              className="translate-x-[45px] md:translate-x-[61px]"
            />
          </g>
        </svg>
      </div>

      <div className="mx-auto size-20 bg-[#8F5A00] mask-[url(/logo/logo-mark.svg)] mask-contain md:size-28 dark:bg-[#FFB638]" />
    </div>
  );
};

export default LogoLine;
