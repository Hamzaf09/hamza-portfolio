const viewer = document.getElementById('viewer');
const img = document.getElementById('vimg');
const count = document.getElementById('count');
const toggle = document.getElementById('toggle');
const TOTAL = 37;
let page = 1;
let timer = null;

const src = (n) => `/media/jsyp/p${String(n).padStart(2, '0')}.webp`;

function show(n) {
  page = ((n - 1 + TOTAL) % TOTAL) + 1;
  img.src = src(page);
  img.alt = `JSYP 2027 proposal, page ${page} of ${TOTAL}`;
  count.textContent = `${page} / ${TOTAL}`;
}

function stop() {
  clearInterval(timer);
  timer = null;
  toggle.textContent = '▶';
}

function play() {
  stop();
  timer = setInterval(() => show(page + 1), 3500);
  toggle.textContent = '⏸';
}

function open(n) {
  show(n);
  viewer.showModal();
}

document.querySelectorAll('[data-page]').forEach((el) => {
  el.addEventListener('click', (e) => {
    e.preventDefault();
    open(Number(el.dataset.page));
  });
});

document.getElementById('play').addEventListener('click', () => { open(1); play(); });
document.getElementById('prev').addEventListener('click', () => { stop(); show(page - 1); });
document.getElementById('next').addEventListener('click', () => { stop(); show(page + 1); });
toggle.addEventListener('click', () => (timer ? stop() : play()));
document.getElementById('close').addEventListener('click', () => viewer.close());
viewer.addEventListener('close', stop);
viewer.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') { stop(); show(page + 1); }
  if (e.key === 'ArrowLeft') { stop(); show(page - 1); }
});
