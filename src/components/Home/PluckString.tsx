"use client";

import { useEffect, useRef } from "react";
import "./PluckString.css";

const WIDTH = 1000;
const HEIGHT = 280;
const PARTS = 140;
// How many parts of the string a wave passes in a second.
const SPEED = 190;
const STEP = 1 / 480;

// At rest, the string has the soft wave of the logo in its middle.
const REST = Array.from({ length: PARTS + 1 }, (_, index) => {
  const x = (index / PARTS - 0.5) * WIDTH;
  return Math.sin(x / 42) * Math.exp(-((x / 120) ** 2)) * 30;
});

const getPath = (offsets: ArrayLike<number>) => {
  const points = REST.map(
    (rest, index) =>
      `${((index / PARTS) * WIDTH).toFixed(1)} ${(HEIGHT / 2 + rest + offsets[index]).toFixed(1)}`,
  );

  return `M${points.join("L")}`;
};

const REST_PATH = getPath(new Float64Array(PARTS + 1));

// A string across the whole screen that the user can pluck with the pointer.
const PluckString = () => {
  const areaRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const area = areaRef.current;
    const path = pathRef.current;
    if (!area || !path) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const offsets = new Float64Array(PARTS + 1);
    const speeds = new Float64Array(PARTS + 1);
    let frame = 0;
    let previous = 0;
    let rest = 0;
    let lastY: number | null = null;

    // Each part is pulled towards the ones next to it. Both ends stay in place.
    const move = () => {
      for (let i = 1; i < PARTS; i++) {
        const pull = offsets[i - 1] + offsets[i + 1] - 2 * offsets[i];
        const drag = speeds[i - 1] + speeds[i + 1] - 2 * speeds[i];
        speeds[i] += pull * SPEED ** 2 * STEP + drag * 0.02;
        speeds[i] *= 1 - 2.6 * STEP;
      }
      for (let i = 1; i < PARTS; i++) offsets[i] += speeds[i] * STEP;
    };

    const animate = (now: number) => {
      rest += Math.min(0.05, Math.max(0, now - previous) / 1000);
      previous = now;
      for (; rest >= STEP; rest -= STEP) move();

      const isSettled =
        offsets.every((offset) => Math.abs(offset) < 0.25) &&
        speeds.every((speed) => Math.abs(speed) < 8);

      if (isSettled) {
        offsets.fill(0);
        speeds.fill(0);
        frame = 0;
      } else {
        frame = requestAnimationFrame(animate);
      }

      path.setAttribute("d", getPath(offsets));
    };

    // The place goes from 0 on the left to 1 on the right.
    const pluck = (place: number, speed: number) => {
      for (let i = 1; i < PARTS; i++) {
        speeds[i] += speed * Math.exp(-(((i - place * PARTS) / 5) ** 2));
      }
      if (frame) return;
      previous = performance.now();
      frame = requestAnimationFrame(animate);
    };

    const getPointer = (event: PointerEvent) => {
      const box = area.getBoundingClientRect();
      return {
        place: (event.clientX - box.left) / box.width,
        y: event.clientY - box.top - box.height / 2,
      };
    };

    const onMove = (event: PointerEvent) => {
      const { place, y } = getPointer(event);
      // The string is plucked when the pointer crosses it. A faster pointer
      // plucks it harder.
      if (lastY !== null && lastY < 0 !== y < 0) {
        const strength = Math.min(2200, 700 + Math.abs(y - lastY) * 40);
        pluck(place, Math.sign(y - lastY) * strength);
      }
      lastY = y;
    };
    const onDown = (event: PointerEvent) =>
      pluck(getPointer(event).place, 1800);
    const onLeave = () => {
      lastY = null;
    };

    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerdown", onDown);
    area.addEventListener("pointerleave", onLeave);
    // One pluck once the string is drawn shows that it moves.
    const timer = setTimeout(() => pluck(0.3, 1600), 900);

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      path.setAttribute("d", REST_PATH);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerdown", onDown);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={areaRef}
      aria-hidden
      className="h-[clamp(8rem,28vh,17.5rem)] touch-pan-y">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        fill="none"
        className="size-full overflow-visible stroke-primary stroke-3 motion-safe:animate-[string-uncover_1s_cubic-bezier(0.65,0,0.35,1)_backwards]">
        <path
          ref={pathRef}
          d={REST_PATH}
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export default PluckString;
