// Cinematic scroll: one-time reveals + parallax pauses. transform/opacity only.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Staggered groups: children inherit data-reveal with an index.
document.querySelectorAll<HTMLElement>('[data-reveal-stagger]').forEach((g) =>
  [...g.children].forEach((c, i) => {
    c.setAttribute('data-reveal', '');
    (c as HTMLElement).style.setProperty('--i', String(i));
  }),
);

const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (reduce || !('IntersectionObserver' in window)) {
  targets.forEach((el) => el.classList.add('is-visible'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
  );
  targets.forEach((el) => io.observe(el));
}

// Parallax: only while the section is on screen, rAF-throttled, disabled on small screens.
const layers = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
if (!reduce && layers.length && matchMedia('(min-width: 640px)').matches) {
  const active = new Set<HTMLElement>();
  const vis = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const layer = (e.target as HTMLElement).querySelector<HTMLElement>('.parallax__media');
      if (!layer) continue;
      if (e.isIntersecting) active.add(layer);
      else active.delete(layer);
    }
  });
  layers.forEach((s) => vis.observe(s));

  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    for (const layer of active) {
      const r = layer.parentElement!.getBoundingClientRect();
      const progress = (vh - r.top) / (vh + r.height) - 0.5; // -0.5 → 0.5
      layer.style.transform = `translate3d(0, ${(-progress * r.height * 0.2).toFixed(1)}px, 0)`;
    }
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();
}
