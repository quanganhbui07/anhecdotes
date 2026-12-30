function initGallery(viewer: HTMLDialogElement) {
  const photos = [...document.querySelectorAll<HTMLImageElement>('#about img, .prints img')];
  const full = viewer.querySelector<HTMLImageElement>('img')!;
  const count = viewer.querySelector<HTMLOutputElement>('output')!;
  let current = 0;
  let opener: HTMLButtonElement;

  function show(index: number) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    full.alt = photo.alt;
    full.src = photo.currentSrc || photo.src;
    count.value = current + 1 + ' / ' + photos.length;
  }

  photos.forEach((photo, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'photo-trigger';
    button.setAttribute('aria-label', 'Enlarge ' + photo.alt);
    button.setAttribute('aria-haspopup', 'dialog');
    photo.replaceWith(button);
    button.append(photo);
    button.addEventListener('click', () => {
      opener = button;
      show(index);
      viewer.showModal();
    });
  });

  viewer
    .querySelector<HTMLButtonElement>('.previous')!
    .addEventListener('click', () => show(current - 1));
  viewer
    .querySelector<HTMLButtonElement>('.next-photo')!
    .addEventListener('click', () => show(current + 1));
  viewer.querySelector<HTMLButtonElement>('.close')!.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => opener.focus({ preventScroll: true }));
  viewer.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });

  let start: PointerEvent | null = null;
  full.addEventListener('pointerdown', (event) => {
    start = event.isPrimary ? event : null;
  });
  full.addEventListener('pointercancel', () => {
    start = null;
  });
  full.addEventListener('pointerup', (event) => {
    if (!start || event.pointerId !== start.pointerId) return;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > Math.max(48, Math.abs(dy))) show(current + (dx < 0 ? 1 : -1));
  });
}
const dialog = document.querySelector<HTMLDialogElement>('#viewer');
if (dialog?.showModal) initGallery(dialog);
