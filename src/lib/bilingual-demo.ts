// A short excerpt of the bilingual subtitle project 《被搭讪了》.
export const chineseTrack = { name: '中文', subtitleCount: 65 };

export const dialogueClips = [
  { start: 23.72, end: 26.4, zh: '可要是 Nano', ja: 'なんかもし Nano が', zhStyle: 'zh-base', jaStyle: 'ja-base' },
  { start: 26.4, end: 31.02, zh: '变成个身材壮实的大哥', ja: 'ちょっとガタイのいいお兄さんとかだったら', zhStyle: 'zh-base', jaStyle: 'ja-base' },
  { start: 31.02, end: 33.63, zh: '估计早被举报了吧', ja: '多分通報されてるよね', zhStyle: 'zh-punch', jaStyle: 'ja-punch' },
] as const;

const chinese = { fontFamily: 'Noto Sans SC', fontSize: 52, lineHeight: 1.2, strokeWidth: 4.2, fill: '#FFF8ED', stroke: '#171421', bold: true };
const japanese = { fontFamily: 'Hiragino Sans', fontSize: 42, lineHeight: 1.2, strokeWidth: 3.5, fill: '#EDF3FF', stroke: '#171421', bold: false };

export const dialogueStyles = {
  'zh-base': chinese,
  'zh-punch': { ...chinese, fill: '#FFD777' },
  'ja-base': japanese,
  'ja-punch': { ...japanese, fill: '#FFEAB0' },
};

export const referenceCanvas = { width: 1920, height: 1080, matchWidthOrHeight: 0.5 };
export const punchEffectName = '笑点弹入';
export const libraryPackageName = '被搭讪了.aegilibrary';
