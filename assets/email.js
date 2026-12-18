(() => {
  const dialog = document.getElementById('email-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const address = dialog.querySelector('input');
  const status = dialog.querySelector('[role="status"]');
  for (const link of document.querySelectorAll('[data-email]')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      event.preventDefault();
      status.textContent = '';
      dialog.showModal();
      address.select();
    });
  }
  address.addEventListener('click', () => address.select());
  dialog.querySelector('#copy-email').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address.value);
      status.textContent = status.dataset.copied;
    } catch {
      address.focus();
      address.select();
      status.textContent = status.dataset.manual;
    }
  });
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
})();
