export function calloutLayout(
  points: { x: number; y: number }[],
  height: number,
) {
  const sides = points.map((point, index) =>
    point.x === 180 ? index % 2 === 0 : point.x < 180,
  );
  return points.map((_, index) => {
    const peers = points
      .map((point, i) => ({ ...point, index: i }))
      .filter((p) => sides[p.index] === sides[index])
      .sort((a, b) => a.y - b.y);
    const rank = peers.findIndex((p) => p.index === index);
    return {
      x: sides[index] ? 23 : 337,
      y: 35 + (rank * (height - 80)) / Math.max(1, peers.length - 1),
    };
  });
}
