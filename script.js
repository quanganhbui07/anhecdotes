document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.res-toggle');
    const links = document.querySelector('.nav-links');
    const navbar = document.querySelector('.navbar');

    function setMenu(open) {
        links.classList.toggle('nav-active', open);
        toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', () => setMenu(!links.classList.contains('nav-active')));
    links.addEventListener('click', event => {
        if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('click', event => {
        if (!navbar.contains(event.target)) setMenu(false);
    });
    document.addEventListener('keydown', event => {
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
});
