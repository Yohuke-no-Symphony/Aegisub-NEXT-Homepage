export function demoProgress(elapsed: number, start: number, end: number) {
  return Math.min(1, Math.max(0, (elapsed - start) / (end - start)));
}

export function interpolate(from: number, to: number, progress: number) {
  return from + (to - from) * progress;
}

export function mountDemo(scene: HTMLElement, duration: number, render: (elapsed: number) => void, onPause?: () => void) {
  const frame = scene.closest<HTMLElement>('[data-feature-demo]');
  const button = frame?.querySelector<HTMLButtonElement>('[data-demo-control]');
  if (!frame || !button) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = typeof IntersectionObserver !== 'function';
  let elapsed = 0;
  let previousTime = 0;
  let request = 0;

  function advance(now: number) {
    elapsed = (elapsed + Math.min(Math.max(0, now - previousTime), 64)) % duration;
    previousTime = now;
    render(elapsed);
    request = requestAnimationFrame(advance);
  }

  const syncPlayback = () => {
    button.hidden = reducedMotion.matches;
    const playing = visible && !document.hidden && !reducedMotion.matches;
    frame.dataset.playback = playing ? 'playing' : 'idle';
    if (playing) {
      if (request) return;
      render(elapsed);
      previousTime = performance.now();
      request = requestAnimationFrame(advance);
    } else {
      cancelAnimationFrame(request);
      request = 0;
      onPause?.();
      if (reducedMotion.matches) {
        elapsed = 0;
        render(duration);
      }
    }
  };

  if (typeof IntersectionObserver === 'function') {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.15;
      syncPlayback();
    }, { threshold: 0.15 });
    observer.observe(frame);
  }

  button.addEventListener('click', () => {
    elapsed = 0;
    previousTime = performance.now();
    render(0);
  });
  reducedMotion.addEventListener('change', syncPlayback);
  document.addEventListener('visibilitychange', syncPlayback);
  syncPlayback();
}
