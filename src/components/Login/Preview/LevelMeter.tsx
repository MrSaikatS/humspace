"use client";

import { useHum, type HumProps } from "./useHum";

// The point the needle turns around, below the visible part of the meter.
const PIVOT = { x: 152, y: 176 };
const MAX_ANGLE = 46;

const TICKS = Array.from({ length: 11 }, (_, index) => ({
  angle: (index / 5 - 1) * MAX_ANGLE,
  isMajor: index % 5 === 0,
}));

const getTurn = (angle: number) =>
  `rotate(${angle.toFixed(2)} ${PIVOT.x} ${PIVOT.y})`;

const draw = (svg: SVGSVGElement, level: number, phase: number) => {
  const sway = level * (Math.sin(phase * 1.3) * 5 + Math.sin(phase * 2.9) * 3);
  svg
    .querySelector("[data-needle]")
    ?.setAttribute("transform", getTurn(level * 72 - MAX_ANGLE + sway));
  svg
    .querySelector("[data-lamp]")
    ?.setAttribute("opacity", (0.09 + level * 0.34).toFixed(3));
};

const LevelMeter = (props: HumProps) => {
  const svgRef = useHum(props, draw);

  return (
    <div
      aria-hidden
      className="relative mx-auto h-[142px] w-[304px] shrink-0 overflow-clip rounded-xl border md:h-[168px] md:w-[360px]">
      <svg
        ref={svgRef}
        viewBox="0 0 304 142"
        strokeLinecap="round"
        className="size-full stroke-foreground">
        <rect
          data-lamp
          width="304"
          height="142"
          fill="#FFB638"
          stroke="none"
          opacity="0.09"
        />
        {TICKS.map(({ angle, isMajor }) => (
          <line
            key={angle}
            x1={PIVOT.x}
            x2={PIVOT.x}
            y1={isMajor ? 42 : 36}
            y2="28"
            strokeWidth="2"
            opacity={isMajor ? 0.9 : 0.45}
            transform={getTurn(angle)}
          />
        ))}
        <line
          data-needle
          x1={PIVOT.x}
          x2={PIVOT.x}
          y1={PIVOT.y}
          y2="44"
          strokeWidth="2.5"
          transform={getTurn(-MAX_ANGLE)}
        />
      </svg>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-background">
        <div className="size-8 bg-[#8F5A00] mask-[url(/logo/logo-mark.svg)] mask-contain dark:bg-[#FFB638]" />
      </div>
    </div>
  );
};

export default LevelMeter;
