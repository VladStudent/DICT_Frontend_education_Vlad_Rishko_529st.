const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.main-menu');

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('show');
    toggle.setAttribute('aria-expanded', isOpen);
  });

  menu.querySelectorAll('.menu-link').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('show');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}
