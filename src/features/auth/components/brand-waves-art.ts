/** Drawing area, in the units of the Globatech banner. The right edge of the name's "h" sits at x = 7, y = 186. */
export const LEFT = -67;
export const WIDTH = 604;
export const TOP = -8;
export const HEIGHT = 293;
const STEPS = 48;

/** Edges of the band from top to bottom, read off the banner at ten evenly spaced points from left to right. */
const EDGES = [
  [116, 121, 123, 102, 69, 51, 50, 47, 29, -4],
  [198, 196, 184, 159, 129, 105, 98, 96, 84, 68],
  [212, 224, 241, 221, 165, 125, 116, 135, 144, 130],
  [246, 264, 274, 241, 184, 150, 146, 164, 172, 160],
];

/**
 * The ribbons between those edges. `bunch` is where the lines crowd into a bright streak at each of the ten points:
 * 0 is the ribbon's top edge and 1 its bottom edge. It wraps around, so -0.2 is the same place as 0.8.
 */
export const RIBBONS = [
  { id: "teal", className: "text-brand-teal", lines: 30, bunch: [1.1, 1, 0.85, 0.7, 0.42, 0.15, -0.02, -0.13, -0.25, -0.6] },
  { id: "blue", className: "text-brand-blue-text", lines: 19, bunch: [0.9, 0.7, 0.35, 0.1, -0.03, -0.08, -0.2, -0.6, -0.85, -1] },
  { id: "ink", className: "text-ink-secondary", lines: 14, bunch: [1.1, 1, 0.8, 0.5, 0.2, 0, -0.15, -0.3, -0.5, -0.75] },
];

/** Soft curve guided by evenly spaced values (cubic B-spline): it has no kinks, and starts and ends on the outer values. */
const curve = (values: number[], u: number) => {
  const position = u * (values.length - 1);
  const i = Math.min(Math.floor(position), values.length - 2);
  const f = position - i;
  const [b, c] = [values[i], values[i + 1]];
  const [a, d] = [values[i - 1] ?? 2 * b - c, values[i + 2] ?? 2 * c - b];
  return ((1 - f) ** 3 * a + (3 * f ** 3 - 6 * f ** 2 + 4) * b + (-3 * f ** 3 + 3 * f ** 2 + 3 * f + 1) * c + f ** 3 * d) / 6;
};

/** SVG path through `y(u)` for u from 0 to 1, in Bézier pieces, so it stays smooth on large screens. */
const smoothPath = (y: (u: number) => number) => {
  const slope = (u: number) => (y(Math.min(u + 0.001, 1)) - y(Math.max(u - 0.001, 0))) / (Math.min(u + 0.001, 1) - Math.max(u - 0.001, 0));
  const point = (u: number, value: number) => `${(LEFT + u * WIDTH).toFixed(2)} ${value.toFixed(2)}`;
  const third = 1 / STEPS / 3;
  let d = `M${point(0, y(0))}`;
  for (let step = 0; step < STEPS; step++) {
    const [from, to] = [step / STEPS, (step + 1) / STEPS];
    d += `C${point(from + third, y(from) + slope(from) * third)} ${point(to - third, y(to) - slope(to) * third)} ${point(to, y(to))}`;
  }
  return d;
};

/** Moves the line at `t` (0 to 1) towards `center`, keeping the lines in order and the two edges in place. */
const crowd = (t: number, center: number) =>
  t - (0.75 / (2 * Math.PI)) * (Math.sin(2 * Math.PI * (t - center)) + Math.sin(2 * Math.PI * center));

const RIBBON_PATHS = RIBBONS.map(({ id, lines, bunch }, ribbon) => ({
  id,
  paths: Array.from({ length: lines }, (_, line) => {
    const t = (line + 0.5) / lines;
    const d = smoothPath((u) => {
      const top = curve(EDGES[ribbon], u);
      const bottom = curve(EDGES[ribbon + 1], u);
      return top + (bottom - top) * crowd(t, curve(bunch, u));
    });
    return { d, opacity: 0.4 + 0.5 * Math.sin(Math.PI * t) };
  }),
}));

/** One group per ribbon. The lines take their colour from the page that shows them, so they follow the theme. */
export const wavesSvg = () => {
  const groups = RIBBON_PATHS.map(({ id, paths }) => {
    const lines = paths.map(
      ({ d, opacity }) => `<path d="${d}" stroke-opacity="${opacity.toFixed(3)}" vector-effect="non-scaling-stroke"/>`
    );
    return `<g id="${id}" fill="none" stroke="currentColor" stroke-width="1.2">${lines.join("")}</g>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LEFT} ${TOP} ${WIDTH} ${HEIGHT}">${groups.join("")}</svg>`;
};
