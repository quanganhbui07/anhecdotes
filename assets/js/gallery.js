document.addEventListener('DOMContentLoaded', () => {
    const viewer = document.querySelector('#viewer');
    if (!viewer?.showModal) return;

    const photos = [...document.querySelectorAll('#about img, .prints img')];
    const full = viewer.querySelector('img');
    const count = viewer.querySelector('output');
    let current = 0;
    let opener;

    function show(index) {
        current = (index + photos.length) % photos.length;
        const photo = photos[current];
        full.alt = photo.alt;
        full.src = photo.currentSrc || photo.src;
        count.value = (current + 1) + ' / ' + photos.length;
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

    viewer.querySelector('.previous').addEventListener('click', () => show(current - 1));
    viewer.querySelector('.next-photo').addEventListener('click', () => show(current + 1));
    viewer.querySelector('.close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => {
        if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener('close', () => opener.focus({ preventScroll: true }));
    viewer.addEventListener('keydown', event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            show(current + (event.key === 'ArrowLeft' ? -1 : 1));
        }
    });

    let start;
    full.addEventListener('pointerdown', event => {
        start = event.isPrimary ? event : null;
    });
    full.addEventListener('pointercancel', () => { start = null; });
    full.addEventListener('pointerup', event => {
        if (!start || event.pointerId !== start.pointerId) return;
        const dx = event.clientX - start.clientX;
        const dy = event.clientY - start.clientY;
        start = null;
        if (Math.abs(dx) > Math.max(48, Math.abs(dy))) show(current + (dx < 0 ? 1 : -1));
    });
});
