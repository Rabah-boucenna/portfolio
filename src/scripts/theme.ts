const root = document.documentElement;

function set(theme: string, remember: boolean) {
  root.dataset.theme = theme;
  if (remember) try { localStorage.setItem('theme', theme); } catch { /* private mode */ }
  dispatchEvent(new CustomEvent('themechange'));
}
