import { useEffect, useRef } from "react";

export type HumProps = {
  isHumming: boolean;
  // Goes up with every key press. Each change gives the drawing a small nudge.
  keyCount: number;
};

// The level goes from 0 (still) to 1 (humming).
type Draw = (svg: SVGSVGElement, level: number, phase: number) => void;

// Redraws an SVG while it moves, and stops once it is still again.
// Pass a draw function defined outside the component, so that it never changes.
export const useHum = ({ isHumming, keyCount }: HumProps, draw: Draw) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const motionRef = useRef({ level: 0, phase: 0, target: 0, keyCount });

  useEffect(() => {
    const svg = svgRef.current;
    const motion = motionRef.current;
    if (!svg) return;

    if (isHumming) motion.target = 1;
    else if (motion.keyCount !== keyCount) motion.target = 0.5;
    motion.keyCount = keyCount;

    if (motion.level === 0 && motion.target === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let previous = performance.now();

    const animate = (now: number) => {
      const seconds = Math.min(0.05, Math.max(0, now - previous) / 1000);
      previous = now;

      const speed = motion.target > motion.level ? 9 : 4;
      motion.level +=
        (motion.target - motion.level) * Math.min(1, seconds * speed);
      motion.phase += seconds * 9 * motion.level;
      if (!isHumming) motion.target *= Math.exp(-seconds * 7);

      const isSettled =
        !isHumming && motion.level < 0.004 && motion.target < 0.004;
      if (isSettled) {
        motion.level = 0;
        motion.target = 0;
      }

      draw(svg, motion.level, motion.phase);
      if (!isSettled) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [isHumming, keyCount, draw]);

  return svgRef;
};
