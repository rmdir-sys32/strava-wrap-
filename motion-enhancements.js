/* Motion 14.14.0 enhances the standalone wrap; data and charts stay usable without it. */
(() => {
  if (!window.Motion || !document.querySelector('#deck')) return;
  const { animate } = window.Motion;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const deck = document.querySelector('#deck');
  const drawer = document.querySelector('#drawer');
  const seen = new WeakSet();
  const active = new Map();
  const style = document.createElement('style');
  style.textContent = '.cover-art .draw,.cover-art circle,.profile .draw,.is-visible .profile .draw{animation:none;stroke-dashoffset:0}.drawer{transition:none}';
  document.head.append(style);

  function finish(path) {
    active.get(path)?.stop();
    active.delete(path);
    path.style.strokeDashoffset = '0';
  }

  function reveal(section) {
    section.querySelectorAll('.cover-art .draw,.profile .draw').forEach(path => {
      if (seen.has(path)) return;
      seen.add(path);
      if (reduced.matches) return;
      const length = path.getTotalLength();
      path.style.strokeDasharray = String(length);
      active.set(path, animate(path, { strokeDashoffset: [length, 0] }, {
        duration: 1.15, ease: [0.16, 1, 0.3, 1],
        onComplete: () => active.delete(path)
      }));
    });
  }

  const visible = new Set();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) { visible.add(target); reveal(target); }
      else {
        visible.delete(target);
        target.querySelectorAll('.draw').forEach(finish);
      }
    });
  }, { root: deck, threshold: 0.5 });
  deck.querySelectorAll('.slide').forEach(section => observer.observe(section));
  new MutationObserver(() => visible.forEach(reveal)).observe(deck, { childList: true, subtree: true });

  let drawerAnimation;
  let drawerOpen = drawer?.classList.contains('open');
  function moveDrawer() {
    const open = drawer.classList.contains('open');
    if (open === drawerOpen) return;
    drawerOpen = open;
    const current = getComputedStyle(drawer).transform;
    drawerAnimation?.stop();
    drawerAnimation = animate(drawer, {
      transform: [current, open ? 'translateX(0%)' : 'translateX(105%)']
    }, { duration: reduced.matches ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] });
  }
  if (drawer) new MutationObserver(moveDrawer).observe(drawer, { attributes: true, attributeFilter: ['class'] });
  reduced.addEventListener('change', () => {
    active.forEach((_, path) => finish(path));
    drawerAnimation?.stop();
    if (drawer) drawer.style.transform = drawer.classList.contains('open') ? 'translateX(0%)' : 'translateX(105%)';
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) active.forEach((_, path) => finish(path));
  });
})();
