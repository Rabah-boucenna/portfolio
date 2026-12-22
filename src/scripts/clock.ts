import { algiersTime } from '../lib/time';

const el = document.querySelector<HTMLTimeElement>('[data-clock]');
let timer = 0;

function tick() {
  if (!el) return;
  const now = new Date();
  el.textContent = algiersTime(now);
  timer = window.setTimeout(tick, 1000 - now.getMilliseconds());
}

document.addEventListener('visibilitychange', () => {
  clearTimeout(timer);
  if (!document.hidden) tick();
});

tick();
