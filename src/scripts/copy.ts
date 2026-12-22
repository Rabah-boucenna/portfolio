const button = document.querySelector<HTMLButtonElement>('[data-copy]');
const label = button?.querySelector('span');

button?.addEventListener('click', async () => {
  if (!label) return;
  const before = label.textContent;
  try {
    await navigator.clipboard.writeText(button.dataset.copy ?? '');
    label.textContent = 'Email copied';
  } catch {
    label.textContent = 'Press Ctrl+C';
    const mail = document.querySelector('.mail');
    if (mail) getSelection()?.selectAllChildren(mail);
  }
  setTimeout(() => { label.textContent = before; }, 2200);
});
