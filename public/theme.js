// Light and dark. The new look grows out of the button in the cube's outline, as on rubiks.website.
const root = document.documentElement;
const button = document.getElementById('theme');

function show(dark) {
  root.dataset.theme = dark ? 'dark' : 'light';
  button.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} theme`);
  document.querySelector('meta[name=theme-color]').content = dark ? '#140B2B' : '#FFFFFF';
}
show(root.dataset.theme === 'dark');

const hexagon = (x, y, r) => `polygon(${[0, 1, 2, 3, 4, 5].map((i) => `${x + r * Math.sin(i * Math.PI / 3)}px ${y - r * Math.cos(i * Math.PI / 3)}px`)})`;

button.addEventListener('click', () => {
  const dark = root.dataset.theme !== 'dark';
  try { localStorage.setItem('rb-theme', dark ? 'dark' : 'light'); } catch {}
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return show(dark);
  const box = button.getBoundingClientRect(), x = box.left + box.width / 2, y = box.top + box.height / 2;
  const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) / Math.cos(Math.PI / 6);
  document.startViewTransition(() => show(dark)).ready.then(() => root.animate(
    { clipPath: [hexagon(x, y, 0), hexagon(x, y, far)] },
    { duration: 750, easing: 'cubic-bezier(.65, 0, .35, 1)', pseudoElement: '::view-transition-new(root)' },
  )).catch(() => {}); // skipped by a second press: the theme has still changed
});

// The logo goes home. Already home, it goes back to the top.
document.querySelector('.home').addEventListener('click', (e) => {
  if (location.pathname !== '/' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
});
