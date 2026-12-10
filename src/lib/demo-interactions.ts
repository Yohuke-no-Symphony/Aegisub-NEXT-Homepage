export function bindDemoCombo(scene: HTMLElement, name: string) {
  const combo = scene.querySelector<HTMLElement>(`[data-demo-combo="${CSS.escape(name)}"]`)!;
  const value = combo.querySelector<HTMLElement>('[data-combo-value]')!;
  const menu = combo.querySelector<HTMLElement>('[data-combo-menu]')!;
  const options = Array.from(menu.querySelectorAll<HTMLElement>('[data-combo-option]'));
  const clippingParents: HTMLElement[] = [];
  for (let parent = combo.parentElement; parent; parent = parent.parentElement) {
    if (getComputedStyle(parent).overflowY !== 'visible') clippingParents.push(parent);
    if (parent.hasAttribute('data-feature-demo')) break;
  }
  let previousSelection = options.findIndex((option) => option.hasAttribute('data-selected'));
  let previousHighlight = -1;
  return (selected: number, open = false, highlighted = selected) => {
    if (previousSelection !== selected) {
      options[previousSelection]?.removeAttribute('data-selected');
      options[selected].setAttribute('data-selected', '');
      value.textContent = options[selected].textContent;
      previousSelection = selected;
    }
    const opening = menu.hidden && open;
    if (menu.hidden === open) {
      menu.hidden = !open;
      combo.toggleAttribute('data-open', open);
    }
    if (opening && clippingParents.length) {
      const field = combo.getBoundingClientRect();
      const clips = clippingParents.map((parent) => parent.getBoundingClientRect());
      const above = field.top - Math.max(...clips.map((rect) => rect.top));
      const below = Math.min(...clips.map((rect) => rect.bottom)) - field.bottom;
      const upward = below < menu.scrollHeight + 6 && above > below;
      combo.toggleAttribute('data-upward', upward);
      menu.style.maxBlockSize = `${Math.max(0, (upward ? above : below) - 5)}px`;
    }
    if (open && (opening || previousHighlight !== highlighted)) {
      const option = options[highlighted];
      if (option) {
        const top = option.offsetTop;
        if (top < menu.scrollTop) menu.scrollTop = top;
        else if (top + option.offsetHeight > menu.scrollTop + menu.clientHeight) {
          menu.scrollTop = top + option.offsetHeight - menu.clientHeight;
        }
      }
    }
    if (previousHighlight !== highlighted) {
      options[previousHighlight]?.removeAttribute('data-highlighted');
      options[highlighted]?.setAttribute('data-highlighted', '');
      previousHighlight = highlighted;
    }
  };
}

export function createDemoPointer(scene: HTMLElement) {
  const targets = new Map(Array.from(scene.querySelectorAll<HTMLElement>('[data-pointer-target]'),
    (target) => [target.dataset.pointerTarget!, target] as const));
  const cursor = document.createElement('span');
  cursor.className = 'desktop-demo-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.hidden = true;
  scene.classList.add('desktop-demo-pointer-scene');
  scene.append(cursor);

  let lastTarget: HTMLElement | undefined;
  let resized = true;
  new ResizeObserver(() => { resized = true; }).observe(scene);
  return (name: string | null, pressed = false) => {
    const target = name === null ? undefined : targets.get(name);
    if (!target) {
      cursor.hidden = true;
      lastTarget = undefined;
      return;
    }
    if (target !== lastTarget || resized || target.hasAttribute('data-pointer-track')) {
      const bounds = target.getBoundingClientRect();
      if (!bounds.width || !bounds.height) {
        cursor.hidden = true;
        lastTarget = undefined;
        return;
      }
      const origin = scene.getBoundingClientRect();
      cursor.style.setProperty('--pointer-x', `${bounds.left - origin.left - scene.clientLeft + bounds.width / 2}px`);
      cursor.style.setProperty('--pointer-y', `${bounds.top - origin.top - scene.clientTop + bounds.height / 2}px`);
      cursor.toggleAttribute('data-tracking', target.hasAttribute('data-pointer-track'));
      resized = false;
      lastTarget = target;
    }
    cursor.hidden = false;
    cursor.toggleAttribute('data-pointer-pressed', pressed);
  };
}
