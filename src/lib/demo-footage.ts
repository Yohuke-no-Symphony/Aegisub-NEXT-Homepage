// The site excerpt starts at 00:12 in the original project and contains 24 frames per second.
const excerptStart = 12;
const frameTime = 1 / 24;

export function bindDemoFootage(scene: HTMLElement) {
  const video = scene.querySelector<HTMLVideoElement>('video[data-demo-footage]')!;
  const frame = scene.closest<HTMLElement>('[data-feature-demo]')!;
  let requestedTime = 0;
  let advancing = false;
  let started = false;
  let playPending = false;
  let allowPlayback = true;

  function synchronize() {
    if (!started || video.readyState < HTMLMediaElement.HAVE_METADATA || !Number.isFinite(video.duration)) return;
    const target = Math.max(0, Math.min(requestedTime, video.duration - frameTime));
    const tolerance = advancing && allowPlayback ? 0.18 : frameTime / 2;
    if (!video.seeking && Math.abs(video.currentTime - target) > tolerance) {
      video.currentTime = target;
    }
    if (advancing && allowPlayback && video.paused && !playPending && !video.seeking) {
      playPending = true;
      void video.play().catch((error: DOMException) => {
        if (error.name === 'NotAllowedError') allowPlayback = false;
      }).finally(() => { playPending = false; });
    }
  }

  video.addEventListener('loadedmetadata', synchronize);
  video.addEventListener('seeked', synchronize);
  const pause = () => {
    advancing = false;
    if (!video.paused || playPending) video.pause();
  };
  return {
    sync(projectSeconds: number, playing = false, rate = 1) {
      requestedTime = projectSeconds - excerptStart;
      const active = frame.dataset.playback === 'playing';
      if (playing && active) advancing = true;
      else pause();
      if (!started) {
        if (!active) return;
        started = true;
        video.muted = true;
        video.preload = 'auto';
        video.load();
      }
      if (video.playbackRate !== rate) video.playbackRate = rate;
      synchronize();
    },
    pause,
  };
}
