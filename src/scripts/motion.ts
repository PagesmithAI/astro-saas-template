// Elements with [data-animate] below the fold play once when they scroll into view, along with the
// [data-step] and [data-count] elements inside them. The animations themselves are in global.css.
// Nothing is hidden without JavaScript or when the visitor prefers reduced motion.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const milliseconds = (el: Element, name: string, fallback: number) =>
  parseFloat(getComputedStyle(el).getPropertyValue(name)) || fallback;

// Counts the last number in the text up (or down) to its value.
function count(el: HTMLElement) {
  const original = el.textContent;
  const match = original.match(/^(.*?)([\d,]+)(\D*)$/s);
  if (!match) return;
  const [, before, number, after] = match;
  const from = Number(el.dataset.count) || 0;
  const to = Number(number!.replaceAll(',', ''));
  const start = performance.now() + milliseconds(el, '--at', 0);
  const duration = milliseconds(el, '--dur', 1200);

  const frame = (now: number) => {
    const progress = Math.min(Math.max((now - start) / duration, 0), 1);
    if (progress === 1) {
      el.textContent = original;
      return;
    }
    const value = Math.round(from + (to - from) * (1 - (1 - progress) ** 3));
    el.textContent = `${before}${value.toLocaleString('en-US')}${after}`;
    requestAnimationFrame(frame);
  };
  frame(performance.now());
}

function setUpEntrances() {
  const play: IntersectionObserverCallback = (entries, observer) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.replace('is-waiting', 'is-playing');
      target.querySelectorAll<HTMLElement>('[data-count]').forEach(count);
      observer.unobserve(target);
    }
  };
  const entrances = new IntersectionObserver(play, { rootMargin: '0px 0px -8% 0px' });
  // Scenes wait until they are well in view, so the sequence is seen from its start.
  const scenes = new IntersectionObserver(play, { rootMargin: '0px 0px -30% 0px' });

  for (const el of document.querySelectorAll<HTMLElement>('[data-animate]')) {
    if (el.getBoundingClientRect().top < innerHeight) continue;
    el.querySelectorAll<HTMLElement>('[data-step], [data-step-lines] .line').forEach((step, i) =>
      step.style.setProperty('--step', `${i}`),
    );
    el.classList.add('is-waiting');
    (el.dataset.animate === 'scene' ? scenes : entrances).observe(el);
  }
}

// The hero panel starts tilted back and lies flat by the time the hero has scrolled past.
function setUpHeroTilt() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const panel = document.querySelector<HTMLElement>('[data-hero-panel]');
  if (!hero || !panel) return;

  let current = 0;
  let frame = 0;

  const target = () => {
    const distance = Math.max(hero.offsetHeight - innerHeight, 1);
    return Math.min(Math.max(-hero.getBoundingClientRect().top / distance, 0), 1);
  };
  const render = () => {
    const goal = target();
    current += (goal - current) * 0.14;
    if (Math.abs(goal - current) < 0.001) current = goal;
    panel.style.setProperty('--tilt', `${24 * (1 - current)}deg`);
    panel.style.setProperty('--tilt-scale', `${0.9 + 0.1 * current}`);
    panel.style.setProperty('--shade', `${0.4 * (1 - current)}`);
    frame = current === goal ? 0 : requestAnimationFrame(render);
  };
  const requestRender = () => {
    frame ||= requestAnimationFrame(render);
  };

  addEventListener('scroll', requestRender, { passive: true });
  addEventListener('resize', requestRender);
  requestRender();
}

if (!reduced.matches) {
  setUpEntrances();
  setUpHeroTilt();
}
