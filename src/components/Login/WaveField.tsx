"use client";

import { useId } from "react";
import { useHum, type HumProps } from "./useHum";

// How far the drawing goes to each side of the logo. The page clips the rest.
const LEFT = -800;
const RIGHT = 2680;
// Nothing moves to the right of this place, so that part is drawn only once.
const STILL_FROM = 604;
// Each line's place above or below the middle one.
const LINES = Array.from({ length: 21 }, (_, index) => index - 10);

// Goes from 0 near the logo to 1 on the side of the form.
const getSpread = (x: number) => {
  const part = Math.min(1, Math.max(0, (x - 160) / (STILL_FROM - 160)));
  return part ** 3 * (part * (part * 6 - 15) + 10);
};

const getPath = (
  line: number,
  level: number,
  phase: number,
  from: number,
  to: number,
) => {
  const distance = Math.abs(line);
  // Near the logo, the lines are close together and hum. They get further apart
  // and flatter away from the middle one.
  const nearOffset = line * (24 + distance * 5);
  const flatness = Math.max(0.2, 1 - distance * 0.09);
  const points: string[] = [];

  for (let x = from; x <= to; x += 12) {
    const spread = getSpread(x);
    const near =
      nearOffset +
      (Math.sin(x / 70 - phase * 0.5 + line * 0.38) * (14 + level * 30) +
        Math.sin(x / 27 - phase + line) * level * 8) *
        flatness;
    // Behind the form, they look like the app background and stay still.
    const far = line * 72 + Math.sin(x / 155 + line * 0.38) * 24;
    points.push(`${x} ${(near + (far - near) * spread).toFixed(1)}`);
  }

  return `M${points.join("L")}`;
};

const getMovingPath = (line: number, level: number, phase: number) =>
  getPath(line, level, phase, LEFT, STILL_FROM);

const FIRST_PATHS = LINES.map((line) => getMovingPath(line, 0, 0));
const STILL_PATH = LINES.map((line) =>
  getPath(line, 0, 0, STILL_FROM, RIGHT),
).join("");

const draw = (svg: SVGSVGElement, level: number, phase: number) => {
  svg
    .querySelectorAll("[data-moving]")
    .forEach((element, index) =>
      element.setAttribute("d", getMovingPath(LINES[index], level, phase)),
    );
};

const WaveField = (props: HumProps) => {
  const svgRef = useHum(props, draw);
  const lightId = useId();

  return (
    <div
      aria-hidden
      className="relative h-56 shrink-0 md:h-auto md:w-[46%]">
      <svg
        ref={svgRef}
        width="1"
        height="1"
        fill="none"
        stroke={`url(#${lightId})`}
        strokeWidth="1.5"
        className="absolute top-1/2 left-1/2 -z-10 scale-70 overflow-visible md:scale-100">
        {/* The logo lights the lines near it. Further away they are as faint as
            the app background, and behind the logo they are hidden. */}
        <radialGradient
          id={lightId}
          gradientUnits="userSpaceOnUse"
          cx="0"
          cy="0"
          r="520"
          className="[--line:#8F5A00] dark:[--line:#FFB638]">
          <stop
            offset="0.146"
            stopColor="var(--line)"
            stopOpacity="0"
          />
          <stop
            offset="0.19"
            stopColor="var(--line)"
            stopOpacity="0.75"
          />
          <stop
            offset="0.5"
            stopColor="var(--line)"
            stopOpacity="0.28"
          />
          <stop
            offset="1"
            stopColor="var(--line)"
            stopOpacity="0.12"
          />
        </radialGradient>
        {LINES.map((line, index) => (
          <path
            key={line}
            data-moving
            d={FIRST_PATHS[index]}
          />
        ))}
        <path d={STILL_PATH} />
      </svg>

      <div className="absolute top-1/2 left-1/2 size-20 -translate-1/2 bg-[#8F5A00] mask-[url(/logo/logo-mark.svg)] mask-contain md:size-28 dark:bg-[#FFB638]" />
    </div>
  );
};

export default WaveField;
