import { dialogueClips } from './bilingual-demo.ts';

export const timelineStart = 12;
export const timelineEnd = 24;
export const timingStill = 18.59;
export const editedTimingClip = { start: 17.14, end: 20.04, zh: '就是忍不住嘛', ja: 'なんか抑えきれなくて' };
export const { start: lineStart, end: lineEnd } = editedTimingClip;
export const timingClips = [
  { start: 10.15, end: 12.57, zh: '就忍不住说「你好可爱啊」', ja: '「可愛いですね」って言っちゃう' },
  { start: 12.57, end: 14.73, zh: '「你好可爱啊」', ja: '「可愛いですね」って' },
  { start: 15.07, end: 17.14, zh: '这话我还挺常说的', ja: '結構言っちゃうんですよね' },
  editedTimingClip,
  { start: 20.04, end: 23.32, zh: '大概是因为我是 Nano 才没事', ja: 'これ多分 Nano だから許されてるけど' },
  dialogueClips[0],
];

export function timelinePercent(seconds: number) {
  return (seconds - timelineStart) / (timelineEnd - timelineStart) * 100;
}

export function demoTimecode(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const wholeSeconds = Math.floor(seconds) % 60;
  return [minutes, wholeSeconds].map((value) => String(value).padStart(2, '0')).join(':');
}
