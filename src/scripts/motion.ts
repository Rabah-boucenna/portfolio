import { decode } from '../lib/scramble';

/** Runs each effect once, the first time its element comes into view. */
const still = matchMedia('(prefers-reduced-motion: reduce)');
const PICTURES = '.about-photo img, .award img, .job-photos img, .shots img, .figure-art';
const BLOCKS = '.job, .skill, .fact, .edu > *, .figure figcaption';

function solve(el: HTMLElement) {
  // Decoding rewrites the text, which would flatten a heading made of parts, such as the big words beside the portrait.
  if (el.childElementCount) return;
  const text = el.textContent ?? '';
  // Screen readers get the real heading while the letters are still moving.
  el.setAttribute('aria-label', text);
  const t0 = performance.now();
  const step = (t: number) => {
    const p = (t - t0) / 650;
    el.textContent = p >= 1 ? text : decode(text, p);
    if (p < 1) requestAnimationFrame(step);
    else el.removeAttribute('aria-label');
  };
  requestAnimationFrame(step);
}

if (!still.matches && 'IntersectionObserver' in window) {
  const seen = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      seen.unobserve(target);
      const el = target as HTMLElement;
      if (el.matches('h2, .place')) { solve(el); continue; }
      const show = () => el.classList.add('in');
      // A picture that is still downloading would build up out of nothing.
      if (el instanceof HTMLImageElement && !el.complete) ['load', 'error'].forEach((e) => el.addEventListener(e, show, { once: true }));
      else show();
      // Drops the mask afterwards, so scrolling past costs nothing.
      el.addEventListener('transitionend', () => el.classList.remove('dots', 'rise', 'in'), { once: true });
    }
  }, { rootMargin: '0px 0px -12% 0px' });

  // Anything already on screen stays put, so nothing blinks out while the page loads.
  const below = (el: Element) => el.getBoundingClientRect().top > innerHeight;
  const each = (query: string, name?: string) => document.querySelectorAll(query).forEach((el) => {
    if (!below(el)) return;
    if (name) el.classList.add(name);
    seen.observe(el);
  });
  each(PICTURES, 'dots');
  each(BLOCKS, 'rise');
  each('main h2:not(.sr), .award .place');
}
