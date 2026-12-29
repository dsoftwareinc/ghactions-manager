// Play a recording while it is on screen. With reduced motion, show its poster and the player's controls instead.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const recordings = document.querySelectorAll('video[data-auto]');
if (still) {
  recordings.forEach(video => { video.controls = true; });
} else {
  const player = new IntersectionObserver(entries => entries.forEach(({target, isIntersecting}) => {
    if (isIntersecting) target.play().catch(() => { target.controls = true; });
    else target.pause();
  }), {threshold: 0.35});
  recordings.forEach(video => {
    player.observe(video);
    video.addEventListener('click', () => { video.controls = true; });
  });
}

// The feature list is a run: each feature is a job that completes once you have read past it.
const jobs = [...document.querySelectorAll('#jobs li')].map(item => ({
  item, section: document.querySelector(item.firstElementChild.hash),
}));
const count = document.getElementById('run-count');
let queued = false;
function update() {
  queued = false;
  const line = innerHeight * 0.45;
  let done = 0;
  for (const {item, section} of jobs) {
    const {top, bottom} = section.getBoundingClientRect();
    const state = bottom < line ? 'done' : top < line ? 'now' : '';
    if (state === 'done') done++;
    item.className = state;
    if (state === 'now') item.firstElementChild.setAttribute('aria-current', 'true');
    else item.firstElementChild.removeAttribute('aria-current');
  }
  count.textContent = done ? `${done} of ${jobs.length} completed` : 'What it does';
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, {passive: true});
addEventListener('resize', update);
update();
