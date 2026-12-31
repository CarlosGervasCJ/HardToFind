// Incluir DEPOIS de JS/main.js
(() => {
  const MENU_W = 260;   // #nav-left no código do WiseView
  const MENU_H = 1000;  // altura para o menu caber (estimativa)

  const col   = document.getElementById('wv-col');
  const clip  = document.getElementById('wv-clip');
  const frame = document.getElementById('wvFrame');
  const btn   = document.getElementById('configBtn');
  const mobile = matchMedia('(max-width: 1100px)'); // mesmo limite do CSS
  let menuOpen = false;

  const set = (prop, value) => frame.style.setProperty(prop, value, 'important');

  function fit() {
    const w = clip.clientWidth;
    const h = clip.clientHeight;
    if (!w || !h) return;

    // Telemóvel/tablet: escala pela largura e a coluna cresce ao abrir o menu.
    // Computador: escala pela altura, para o menu caber inteiro.
    const scale = mobile.matches ? Math.min(1, w / 500) : Math.min(1, h / MENU_H);

    set('position', 'absolute');
    set('top', '0');
    set('left', '0');
    set('max-width', 'none');
    set('width', `${w / scale + MENU_W}px`);
    set('height', `${Math.max(MENU_H, h / scale)}px`);
    set('transform-origin', '0 0');
    // Fechado: sai exatamente a largura do menu. Aberto: para na borda esquerda.
    set('transform', `scale(${scale}) translateX(${menuOpen ? 0 : -MENU_W}px)`);

    col.style.height = mobile.matches && menuOpen ? `${MENU_H * scale}px` : '';
  }

  btn.addEventListener('click', (e) => {
    e.stopImmediatePropagation();
    menuOpen = !menuOpen;
    btn.setAttribute('aria-expanded', menuOpen);
    fit();
  }, true);

  new ResizeObserver(fit).observe(clip);
  fit();

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    requestAnimationFrame(() => requestAnimationFrame(() =>
      set('transition', 'transform 0.35s ease')));
  }
})();
