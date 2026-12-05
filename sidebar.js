const bar = document.getElementById('seitenleiste');

document.getElementById('toggle-button').addEventListener('click', () => {
  bar.classList.toggle('zu');
  bar.querySelectorAll('.submenu.show').forEach(s => s.classList.remove('show'));
});

document.querySelectorAll('.dropdown-button').forEach(btn => {
  btn.addEventListener('click', () => {
    bar.classList.remove('zu');
    const menu = btn.nextElementSibling;
    const warOffen = menu.classList.contains('show');

    bar.querySelectorAll('.submenu.show').forEach(s => s.classList.remove('show'));

    if (!warOffen) menu.classList.add('show');
  });
});
});