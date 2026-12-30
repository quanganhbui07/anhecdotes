const toggle = document.querySelector<HTMLButtonElement>('.res-toggle')!;
const links = document.querySelector<HTMLUListElement>('.nav-links')!;
const navbar = document.querySelector<HTMLElement>('.navbar')!;

function setMenu(open: boolean) {
  links.classList.toggle('nav-active', open);
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.addEventListener('click', () => setMenu(!links.classList.contains('nav-active')));
links.addEventListener('click', (event) => {
  if (event.target instanceof Element && event.target.closest('a')) setMenu(false);
});
document.addEventListener('click', (event) => {
  if (event.target instanceof Node && !navbar.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && links.classList.contains('nav-active')) {
    setMenu(false);
    toggle.focus();
  }
});
window.matchMedia('(max-width: 768px)').addEventListener('change', () => setMenu(false));

function updateNavbar() {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}
window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();
