export interface ClothPoint {
  x: number;
  y: number;
  oldX: number;
  oldY: number;
  pinned: boolean;
}

export interface ClothLink {
  a: number;
  b: number;
  rest: number;
  torn: boolean;
}

export function createCloth(cols = 20, rows = 14, spacing = 20): {
  points: ClothPoint[];
  links: ClothLink[];
} {
  const points: ClothPoint[] = [];
  const links: ClothLink[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = 100 + c * spacing;
      const y = 40 + r * spacing;
      points.push({ x, y, oldX: x, oldY: y, pinned: r === 0 && c % 3 === 0 });
      const idx = r * cols + c;
      if (c > 0) links.push({ a: idx - 1, b: idx, rest: spacing, torn: false });
      if (r > 0) links.push({ a: idx - cols, b: idx, rest: spacing, torn: false });
    }
  }
  return { points, links };
}

export function stepCloth(
  points: ClothPoint[],
  links: ClothLink[],
  wind: number,
  gravity: number
): void {
  for (const p of points) {
    if (p.pinned) continue;
    const vx = (p.x - p.oldX) * 0.99;
    const vy = (p.y - p.oldY) * 0.99;
    p.oldX = p.x;
    p.oldY = p.y;
    p.x += vx + wind;
    p.y += vy + gravity;
  }

  for (let iter = 0; iter < 3; iter++) {
    for (const l of links) {
      if (l.torn) continue;
      const pa = points[l.a];
      const pb = points[l.b];
      const dx = pb.x - pa.x;
      const dy = pb.y - pa.y;
      const dist = Math.max(0.001, Math.hypot(dx, dy));
      if (dist > l.rest * 2.8) {
        l.torn = true;
        continue;
      }
      const diff = (l.rest - dist) / dist;
      const ox = dx * diff * 0.5;
      const oy = dy * diff * 0.5;
      if (!pa.pinned) { pa.x -= ox; pa.y -= oy; }
      if (!pb.pinned) { pb.x += ox; pb.y += oy; }
    }
  }
}
