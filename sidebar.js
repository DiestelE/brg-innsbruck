document.addEventListener('DOMContentLoaded', () => {
  const bar = document.getElementById('seitenleiste');
  if (!bar) return;

  const closeSubmenus = () =>
    bar.querySelectorAll('.submenu.show').forEach(s => s.classList.remove('show'));

  const toggle = document.getElementById('toggle-button');
  if (toggle) {
    toggle.addEventListener('click', () => {
      bar.classList.toggle('zu');
      closeSubmenus();
    });
  }

  bar.querySelectorAll('.dropdown-button').forEach(btn => {
    btn.addEventListener('click', () => {
      bar.classList.remove('zu');
      const menu = btn.parentElement.querySelector('.submenu');
      if (!menu) return;
      const warOffen = menu.classList.contains('show');
      closeSubmenus();
      if (!warOffen) menu.classList.add('show');
    });
  });
});
