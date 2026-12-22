const root = document.documentElement;

function set(theme: string, remember: boolean) {
  root.toggleAttribute('data-switching', true);
  root.dataset.theme = theme;
  if (remember) try { localStorage.setItem('theme', theme); } catch { /* private mode */ }
  dispatchEvent(new CustomEvent('themechange'));
  requestAnimationFrame(() => root.removeAttribute('data-switching'));
}

document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  if (document.startViewTransition) document.startViewTransition(() => set(next, true));
  else set(next, true);
});

matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
  let saved: string | null = null;
  try { saved = localStorage.getItem('theme'); } catch { /* private mode */ }
  if (!saved) set(e.matches ? 'light' : 'dark', false);
});
