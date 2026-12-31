// Incluir DEPOIS de JS/main.js
(() => {
  // Calibrar: medidas em pixels "internos" do WiseView
  const MENU_W = 85;   // largura do menu lateral
  const BASE_W = 900;  // largura mínima que o WiseView "acredita" ter
  const BASE_H = 600;  // altura mínima

  const clip  = document.getElementById('wv-clip');
  const frame = document.getElementById('wvFrame');
  const btn   = document.getElementById('configBtn');
  let menuOpen = false;

  // 'important' é necessário para vencer o width !important do CSS antigo
  const set = (prop, value) => frame.style.setProperty(prop, value, 'important');

  function fit() {
    const w = clip.clientWidth;
    const h = clip.clientHeight;
    if (!w || !h) return;

    // Ecrãs pequenos: reduz a escala em vez de deixar o WiseView mudar de layout
    const scale = Math.min(1, w / BASE_W, h / BASE_H);
    const hidden = menuOpen ? 0 : MENU_W;

    set('position', 'absolute');
    set('top', '0');
    set('left', '0');
    set('max-width', 'none');
    set('width', `${w / scale + MENU_W}px`); // fixa, para o WiseView não se redesenhar a meio
    set('height', `${h / scale}px`);
    set('transform-origin', '0 0');
    set('transform', `scale(${scale}) translateX(${-hidden}px)`);
  }

  // Substitui o comportamento antigo do botão
  btn.addEventListener('click', (e) => {
    e.stopImmediatePropagation();
    menuOpen = !menuOpen;
    btn.setAttribute('aria-expanded', menuOpen);
    fit();
  }, true);

  // Recalcula ao rodar o telemóvel, redimensionar a janela, etc.
  new ResizeObserver(fit).observe(clip);
  fit();

  // Ativa o deslizamento só depois da posição inicial (sem animar ao carregar)
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    requestAnimationFrame(() => requestAnimationFrame(() =>
      set('transition', 'transform 0.35s ease')));
  }
})();
