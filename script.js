const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
menuBtn.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  menuBtn.setAttribute('aria-expanded', aberto);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('aberto');
  menuBtn.setAttribute('aria-expanded', false);
}));

const temaBtn = document.getElementById('temaBtn');
try {
  if (localStorage.getItem('tema') === 'escuro') document.body.classList.add('escuro');
} catch (e) {}
temaBtn.addEventListener('click', () => {
  const escuro = document.body.classList.toggle('escuro');
  try { localStorage.setItem('tema', escuro ? 'escuro' : 'claro'); } catch (e) {}
});

const secoes = document.querySelectorAll('main section[id]');
const links = document.querySelectorAll('.menu a');
const obs = new IntersectionObserver(entradas => {
  entradas.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle('ativo', l.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
secoes.forEach(s => obs.observe(s));

document.getElementById('ano').textContent = new Date().getFullYear();
