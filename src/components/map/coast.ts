export type Point = [number, number];

/** Small seeded generator: the server and the browser must draw the same coast. */
function random(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

function roughen(points: Point[], next: () => number, amount: number): Point[] {
  return points.flatMap(([x1, y1], i): Point[] => {
    const [x2, y2] = points[(i + 1) % points.length];
    const shift = (next() - 0.5) * amount;
    return [
      [x1, y1],
      [(x1 + x2) / 2 - (y2 - y1) * shift, (y1 + y2) / 2 + (x2 - x1) * shift],
    ];
  });
}

/** Turns a rough polygon into a closed, hand-drawn-looking coastline. */
export function coastline(outline: Point[], seed: number): string {
  const next = random(seed);
  const points = roughen(roughen(outline, next, 0.45), next, 0.5);
  const at = (i: number) => points[(i + points.length) % points.length];
  const f = (n: number) => n.toFixed(1);

  const curves = points.map((_, i) => {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    return `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (d[0] - b[0]) / 6)} ${f(c[1] - (d[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`;
  });
  return `M${f(points[0][0])} ${f(points[0][1])}${curves.join("")}Z`;
}
