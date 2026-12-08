/**
 * Swipe rows (.swipe): on touch screens they scroll with a finger. A mouse wheel cannot scroll
 * sideways, so each row gets previous/next arrows (shown only for a mouse, below 1024px).
 */
const rows = document.querySelectorAll<HTMLElement>('.swipe');

const arrow = (dir: 'prev' | 'next') =>
  `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="${
    dir === 'prev' ? 'M12 4l-6 6 6 6' : 'M8 4l6 6-6 6'
  }" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

rows.forEach((row) => {
  const nav = document.createElement('div');
  nav.className = 'swipe-nav';
  nav.innerHTML = `
    <button type="button" class="swipe-nav__btn" data-dir="prev" aria-label="Previous">${arrow('prev')}</button>
    <button type="button" class="swipe-nav__btn" data-dir="next" aria-label="Next">${arrow('next')}</button>`;
  row.after(nav);

  const [prev, next] = nav.querySelectorAll<HTMLButtonElement>('button');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const step = () => {
    const item = row.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    return item ? item.offsetWidth + gap : row.clientWidth * 0.8;
  };
  const update = () => {
    const max = row.scrollWidth - row.clientWidth - 2;
    prev.disabled = row.scrollLeft <= 2;
    next.disabled = row.scrollLeft >= max;
    nav.hidden = max <= 0;
  };

  prev.addEventListener('click', () => row.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }));
  next.addEventListener('click', () => row.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }));
  row.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  new ResizeObserver(update).observe(row);
  update();
});
