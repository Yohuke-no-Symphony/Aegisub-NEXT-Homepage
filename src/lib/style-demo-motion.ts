// Local position is measured in project pixels, and time is relative to the subtitle's start.
export const emphasisKeys = [
  { time: 0.34, y: 0, scale: 1 },
  { time: 0.56, y: 5, scale: 0.92 },
  { time: 0.84, y: -45, scale: 1.44 },
  { time: 1.12, y: 2, scale: 0.96 },
  { time: 1.32, y: -13, scale: 1.14 },
  { time: 1.56, y: 0, scale: 1 },
] as const;

export function emphasisAt(time: number) {
  const next = emphasisKeys.findIndex((key) => key.time > time);
  if (next === -1) return emphasisKeys[emphasisKeys.length - 1];
  if (next === 0) return emphasisKeys[0];
  const from = emphasisKeys[next - 1];
  const to = emphasisKeys[next];
  const t = (time - from.time) / (to.time - from.time);
  const eased = t * t * (3 - 2 * t);
  return {
    y: from.y + (to.y - from.y) * eased,
    scale: from.scale + (to.scale - from.scale) * eased,
  };
}
