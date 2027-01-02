import { Suspense } from "react";
import HideOnLogin from "./HideOnLogin";

// Many small steps make the light fade out softly, without a visible edge.
const FADE = [
  [0, 0.3],
  [15, 0.25],
  [30, 0.175],
  [45, 0.105],
  [60, 0.05],
  [75, 0.018],
  [90, 0.003],
  [100, 0],
];

const getLight = (corner: string) =>
  `radial-gradient(ellipse 60% 75% at ${corner}, ${FADE.map(([place, alpha]) => `rgb(255 182 56 / ${alpha}) ${place}%`).join(", ")})`;

const LIGHTS = [getLight("0% 0%"), getLight("100% 100%")].join(", ");

const WIDTH = 2000;
const HEIGHT = 1000;
const LINE_COUNT = 11;

const getPath = (line: number) => {
  const points: string[] = [];

  for (let x = 0; x <= WIDTH; x += 20) {
    const y =
      ((line + 0.5) * HEIGHT) / LINE_COUNT +
      Math.sin(x / 170 + line * 0.38) * 26;
    points.push(`${x} ${y.toFixed(1)}`);
  }

  return `M${points.join("L")}`;
};

const WAVES = Array.from({ length: LINE_COUNT }, (_, line) =>
  getPath(line),
).join("");

const lines = (
  <svg
    viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
    preserveAspectRatio="xMidYMid slice"
    fill="none"
    strokeWidth="1.5"
    className="absolute inset-0 size-full stroke-[#8F5A00] opacity-12 dark:stroke-[#FFB638]">
    <path d={WAVES} />
  </svg>
);

// Sits behind every page and never moves. Set `--app-light` on the root element
// to make the light stronger or weaker.
const AppBackground = () => {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 opacity-75 dark:opacity-100">
      <div
        className="absolute inset-0 opacity-[var(--app-light,0.45)] transition-opacity duration-700"
        style={{ backgroundImage: LIGHTS }}
      />

      {/* The login page draws its own lines, which start at the logo. Pages with
          a dynamic address show the fallback until the address is known. */}
      <Suspense fallback={lines}>
        <HideOnLogin>{lines}</HideOnLogin>
      </Suspense>
    </div>
  );
};

export default AppBackground;
