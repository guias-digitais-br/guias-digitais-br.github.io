// Paginas do ebook em baralho: arrastar, botoes ou toque numa pagina de tras.
document.querySelectorAll('.lj-dentro').forEach(root => {
  const box = root.querySelector('.lj-paginas'), cards = [...box.children], n = cards.length;
  const leg = root.querySelector('.lj-d-leg'), num = root.querySelector('.lj-d-nav span'), [ant, prox] = root.querySelectorAll('.lj-d-nav button');
  let at = 0, ini = null, dx = 0, andou = false;
  const arrumar = () => {
    cards.forEach((c, i) => {
      const k = (i - at + n) % n;
      c.dataset.k = k; c.style.transform = c.style.transition = '';
      c.firstElementChild.tabIndex = k ? -1 : 0;
    });
    leg.textContent = cards[at].querySelector('figcaption').textContent;
    num.textContent = `${at + 1} de ${n}`;
  };
  const ir = p => { at = (at + p + n) % n; arrumar(); };
  box.classList.add('deck'); arrumar();
  ant.onclick = () => ir(-1); prox.onclick = () => ir(1);
  box.addEventListener('dragstart', e => e.preventDefault());
  box.addEventListener('pointerdown', e => { if (!e.button) { ini = e.clientX; dx = 0; andou = false; } });
  addEventListener('pointermove', e => {
    if (ini === null) return;
    dx = e.clientX - ini;
    if (Math.abs(dx) > 8) andou = true;
    if (andou) { cards[at].style.transition = 'none'; cards[at].style.transform = `translateX(${dx}px) rotate(${dx / 28}deg)`; }
  });
  const soltar = e => {
    if (ini === null) return;
    ini = null;
    if (e.type === 'pointerup' && Math.abs(dx) > 50) ir(dx < 0 ? 1 : -1); else arrumar();
  };
  addEventListener('pointerup', soltar); addEventListener('pointercancel', soltar);
  box.addEventListener('click', e => {
    const c = e.target.closest('figure');
    if (andou || (c && c.dataset.k !== '0')) e.preventDefault();
    if (!andou && c && c.dataset.k !== '0') { at = cards.indexOf(c); arrumar(); }
  });
});
