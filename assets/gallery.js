(() => {
  const photos = [...document.querySelectorAll('main a[data-photo-viewer]')];
  if (!photos.length || typeof HTMLDialogElement === 'undefined' || typeof HTMLDialogElement.prototype.showModal !== 'function') return;

  const dialog = document.createElement('dialog');
  dialog.className = 'photo-viewer';
  dialog.setAttribute('aria-label', 'Visor de fotografías');
  dialog.innerHTML = '<div class="photo-viewer-head"><span class="photo-viewer-status" aria-live="polite"></span><button type="button" class="photo-viewer-close" aria-label="Cerrar fotografía">×</button></div>'
    + '<div class="photo-viewer-stage"><button type="button" class="photo-viewer-prev" aria-label="Fotografía anterior">‹</button><img alt=""><button type="button" class="photo-viewer-next" aria-label="Fotografía siguiente">›</button></div>'
    + '<p class="photo-viewer-caption"></p>';
  document.body.append(dialog);

  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('.photo-viewer-caption');
  const status = dialog.querySelector('.photo-viewer-status');
  const prev = dialog.querySelector('.photo-viewer-prev');
  const next = dialog.querySelector('.photo-viewer-next');
  const close = dialog.querySelector('.photo-viewer-close');
  let selection = [];
  let current = 0;
  let opener = null;

  function display(index) {
    if (!selection.length) return;
    current = (index + selection.length) % selection.length;
    const photo = selection[current];
    const thumbnail = photo.querySelector('img');
    image.src = photo.href;
    image.alt = thumbnail.alt;
    caption.textContent = thumbnail.alt;
    status.textContent = 'Fotografía ' + (current + 1) + ' de ' + selection.length;
    prev.hidden = next.hidden = selection.length < 2;
  }

  photos.forEach(photo => {
    photo.setAttribute('aria-haspopup', 'dialog');
    photo.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
      event.preventDefault();
      // No se incluyen fotos de secciones plegadas.
      selection = photos.filter(item => item.getClientRects().length);
      if (!selection.includes(photo)) selection = [photo];
      opener = photo;
      display(selection.indexOf(photo));
      dialog.showModal();
      close.focus();
    });
  });
  prev.addEventListener('click', () => display(current - 1));
  next.addEventListener('click', () => display(current + 1));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      display(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    image.removeAttribute('src');
    if (opener?.isConnected) opener.focus({preventScroll:true});
    opener = null;
  });
})();
