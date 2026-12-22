const button = document.querySelector<HTMLButtonElement>('[data-copy]');
const label = button?.querySelector('span');

button?.addEventListener('click', async () => {
  if (!label) return;
  const before = label.textContent;
  try {
    await navigator.clipboard.writeText(button.dataset.copy ?? '');
    label.textContent = 'Email copied';
  } catch {
  }
  setTimeout(() => { label.textContent = before; }, 2200);
});
