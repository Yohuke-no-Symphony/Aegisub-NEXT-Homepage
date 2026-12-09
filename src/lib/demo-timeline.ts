export const timelineStart = 12;
export const timelineEnd = 24;
export const lineStart = 17.14;
export const lineEnd = 20.04;

export function timelinePercent(seconds: number) {
  return (seconds - timelineStart) / (timelineEnd - timelineStart) * 100;
}

export function demoTimecode(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const wholeSeconds = Math.floor(seconds) % 60;
  return [minutes, wholeSeconds].map((value) => String(value).padStart(2, '0')).join(':');
}
