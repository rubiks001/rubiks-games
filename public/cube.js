// The cube twists itself into place on arrival; after that, tapping a row spins it.
// Rows always finish where they began, so the games stay on the front.
const cube = document.querySelector('.cube');
const layers = [...cube.children];
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const spin = (layer, from, duration, delay = 0) => layer.animate(
  [{ transform: `rotateY(${from}deg)` }, { transform: 'rotateY(0deg)' }],
  { duration, delay, fill: 'backwards', easing: 'cubic-bezier(.6, 0, .2, 1)' },
);

if (!calm.matches) {
  spin(layers[0], 90, 700, 300);
  spin(layers[2], -90, 700, 800);
  spin(layers[1], 180, 1100, 1300);
}

layers.forEach((layer, i) => layer.addEventListener('click', () => {
  if (calm.matches || layer.getAnimations().length) return;
  spin(layer, i % 2 ? 360 : -360, 1200);
}));

if (matchMedia('(hover: hover)').matches) {
  document.querySelector('.hero').addEventListener('pointermove', (e) => {
    if (calm.matches) return;
    cube.style.setProperty('--ry', `${(e.clientX / innerWidth - 0.5) * 24}deg`);
    cube.style.setProperty('--rx', `${(0.5 - e.clientY / innerHeight) * 14}deg`);
  });
}
