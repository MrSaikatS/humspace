"use client";

import { useEffect, useRef } from "react";

// Long enough to reach the edge of a very wide screen. The page clips the rest.
const LINE_LENGTH = 2000;

// Draws one side of the line, starting at the ring and moving outward.
// The level goes from 0 (still) to 1 (humming).
const getWavePath = (level: number, phase: number) => {
  const height = 7 + level * 9;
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

const STILL_PATH = getWavePath(0, 0);

const HummingLogo = ({ isHumming }: { isHumming: boolean }) => {
  const waveRef = useRef<SVGSVGElement>(null);
  const motionRef = useRef({ level: 0, phase: 0 });

  useEffect(() => {
    const paths = waveRef.current?.querySelectorAll("path");
    const motion = motionRef.current;
    const target = isHumming ? 1 : 0;

    if (!paths || motion.level === target) return;
    if (
      isHumming &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let frame = 0;
    let previous = performance.now();

    const animate = (now: number) => {
      const seconds = Math.min(0.05, Math.max(0, now - previous) / 1000);
      previous = now;
      motion.level += (target - motion.level) * Math.min(1, seconds * 5);
      motion.phase += seconds * 9 * motion.level;

      const isSettled = !isHumming && motion.level < 0.005;
      if (isSettled) motion.level = 0;

      const path = getWavePath(motion.level, motion.phase);
      paths.forEach((element) => element.setAttribute("d", path));

      if (!isSettled) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [isHumming]);

  return (
    <div
      aria-hidden
      className="relative h-18 shrink-0 md:h-24">
      <div className="absolute inset-0 mask-[linear-gradient(to_right,rgb(0_0_0/10%),black,rgb(0_0_0/10%))]">
        <svg
          ref={waveRef}
          width="1"
          height="1"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          className="absolute top-1/2 left-1/2 overflow-visible stroke-foreground/60">
          <path
            d={STILL_PATH}
            className="translate-x-[41px] md:translate-x-[53px]"
          />
          <g transform="rotate(180)">
            <path
              d={STILL_PATH}
              className="translate-x-[41px] md:translate-x-[53px]"
            />
          </g>
        </svg>
      </div>

      <div className="mx-auto size-18 bg-[#8F5A00] mask-[url(/logo/logo-mark.svg)] mask-contain md:size-24 dark:bg-[#FFB638]" />
    </div>
  );
};

export default HummingLogo;
