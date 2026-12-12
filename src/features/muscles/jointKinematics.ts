export type Point = { x: number; y: number };
export function rotatePoint(
  point: Point,
  pivot: Point,
  degrees: number,
): Point {
  const r = (degrees * Math.PI) / 180,
    x = point.x - pivot.x,
    y = point.y - pivot.y;
  return {
    x: pivot.x + x * Math.cos(r) - y * Math.sin(r),
    y: pivot.y + x * Math.sin(r) + y * Math.cos(r),
  };
}
export function distance(a: Point, b: Point) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}
export function clampAngle(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}
export function muscleShape(origin: Point, insertion: Point, width: number) {
  const dx = insertion.x - origin.x,
    dy = insertion.y - origin.y,
    len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * width,
    ny = (dx / len) * width;
  const a = { x: origin.x + dx * 0.2, y: origin.y + dy * 0.2 },
    b = { x: origin.x + dx * 0.8, y: origin.y + dy * 0.8 };
  return `M${a.x} ${a.y} C${a.x + nx} ${a.y + ny} ${b.x + nx} ${b.y + ny} ${b.x} ${b.y} C${b.x - nx} ${b.y - ny} ${a.x - nx} ${a.y - ny} ${a.x} ${a.y}Z`;
}
