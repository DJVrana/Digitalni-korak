/**
 * Jedina animacijska skripta stranice (bez vanjskih biblioteka).
 *  - [data-reveal]        → otkriva element kad uđe u ekran (jednom)
 *  - [data-reveal-group]  → djeca se otkrivaju jedno za drugim (auto delay)
 *  - .stepped             → iscrtavanje podcrte naslova
 *  - [data-count]         → brojač od 0 do stvarne vrijednosti
 *  - .scroll-progress     → indikator napretka
 */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach((group) => {
  const step = Number(group.dataset.revealGroup) || 80;
  [...group.children].forEach((child, i) => {
    const el = child as HTMLElement;
    if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', group.dataset.revealVariant || '');
    el.style.setProperty('--d', `${Math.min(i, 6) * step}ms`);
  });
});

function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  if (reduce || !Number.isFinite(target)) { el.textContent = String(target); return; }
  const dur = 1100;
  const t0 = performance.now();
  const tick = (now: number) => {
    const p = Math.min(1, (now - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = String(Math.round(target * eased));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const targets = document.querySelectorAll<HTMLElement>('[data-reveal], .stepped, [data-count]');
if ('IntersectionObserver' in window && !reduce) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.classList.add('is-in');
        if (el.hasAttribute('data-reveal')) {
          const d = parseFloat(getComputedStyle(el).getPropertyValue('--d')) || 0;
          setTimeout(() => el.classList.add('settled'), d + 950);
        }
        if (el.dataset.count) countUp(el);
        io.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
  );
  targets.forEach((el) => {
    if (el.dataset.count) el.textContent = '0';
    io.observe(el);
  });
} else {
  targets.forEach((el) => el.classList.add('is-in'));
}

/* Indikator napretka – jedan transform po frameu */
const bar = document.querySelector<HTMLElement>('.scroll-progress');
if (bar) {
  let queued = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    queued = false;
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update, { passive: true });
  update();
}

/* Pauziraj kontinuirane animacije kad element nije vidljiv ili je kartica preglednika skrivena */
const loops = document.querySelectorAll<HTMLElement>('[data-loop]');
if (loops.length && 'IntersectionObserver' in window) {
  const lo = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle('motion-paused', !e.isIntersecting)));
  loops.forEach((el) => lo.observe(el));
  document.addEventListener('visibilitychange', () => loops.forEach((el) => el.classList.toggle('motion-paused', document.hidden)));
}
