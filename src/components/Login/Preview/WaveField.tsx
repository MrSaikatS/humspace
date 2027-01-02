"use client";

import { useHum, type HumProps } from "./useHum";

// Half the width of the drawing. The panel clips what does not fit.
const REACH = 1000;
// Each line's distance from the middle one.
const LINES = [-3, -2, -1, 0, 1, 2, 3];

const getPath = (line: number, level: number, phase: number) => {
  const height = (14 + level * 30) * (1 - Math.abs(line) * 0.1);
  const points: string[] = [];

  for (let x = -REACH; x <= REACH; x += 6) {
    const y =
      line * 18 +
      Math.sin(x / 70 - phase * 0.5 + line * 0.38) * height +
      Math.sin(x / 27 - phase + line) * level * 8;
    points.push(`${x} ${y.toFixed(2)}`);
  }

  return `M${points.join("L")}`;
};

const STILL_PATHS = LINES.map((line) => getPath(line, 0, 0));

const draw = (svg: SVGSVGElement, level: number, phase: number) => {
  svg
    .querySelectorAll("path")
    .forEach((element, index) =>
      element.setAttribute("d", getPath(LINES[index], level, phase)),
    );
};

const WaveField = (props: HumProps) => {
  const svgRef = useHum(props, draw);

  return (
    <div
      aria-hidden
      className="relative h-56 shrink-0 overflow-clip bg-muted/60 md:h-auto md:w-[46%] dark:bg-card/60">
      <svg
        ref={svgRef}
        width="1"
        height="1"
        fill="none"
        strokeWidth="1.5"
        className="absolute top-1/2 left-1/2 scale-70 overflow-visible stroke-foreground md:scale-100">
        {LINES.map((line, index) => (
          <path
            key={line}
            d={STILL_PATHS[index]}
            opacity={0.6 - Math.abs(line) * 0.15}
          />
        ))}
      </svg>

      {/* The disc hides the lines behind the logo. */}
      <div className="absolute top-1/2 left-1/2 -translate-1/2 rounded-full bg-[color-mix(in_oklab,var(--muted)_60%,var(--background))] p-4 dark:bg-[color-mix(in_oklab,var(--card)_60%,var(--background))]">
        <div className="size-20 bg-[#8F5A00] mask-[url(/logo/logo-mark.svg)] mask-contain md:size-28 dark:bg-[#FFB638]" />
      </div>
    </div>
  );
};

export default WaveField;
