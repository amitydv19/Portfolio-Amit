/* ═══════════════════════════════════
   NAVBAR SCROLL
═══════════════════════════════════ */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* ═══════════════════════════════════
   MOBILE NAV
═══════════════════════════════════ */
const hamburger   = document.getElementById('hamburger');
const mobileNav   = document.getElementById('mobileNav');
const mobileClose = document.getElementById('mobileClose');

hamburger.addEventListener('click',  () => mobileNav.classList.add('open'));
mobileClose.addEventListener('click', () => mobileNav.classList.remove('open'));

function closeMobileNav() {
  mobileNav.classList.remove('open');
}

/* ═══════════════════════════════════
   TYPEWRITER
═══════════════════════════════════ */
const words   = ['UI Developer', 'Problem Solver', 'React Developer', 'Node.js Dev'];
let   wIdx    = 0, cIdx = 0, deleting = false;
const twEl    = document.getElementById('typewriter');

function type() {
  if (!twEl) return;
  const word = words[wIdx];
  twEl.textContent = deleting ? word.substring(0, cIdx--) : word.substring(0, cIdx++);
  if (!deleting && cIdx === word.length + 1) { deleting = true; setTimeout(type, 1400); return; }
  if (deleting && cIdx === 0)               { deleting = false; wIdx = (wIdx + 1) % words.length; }
  setTimeout(type, deleting ? 60 : 100);
}
type();

/* ═══════════════════════════════════
   FADE-UP OBSERVER
═══════════════════════════════════ */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.style.animationPlayState = 'running'; });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-up').forEach(el => {
  el.style.animationPlayState = 'paused';
  observer.observe(el);
});

/* ═══════════════════════════════════
   PROJECT SLIDER
═══════════════════════════════════ */
const track   = document.getElementById('sliderTrack');
const dotsWrap = document.getElementById('sliderDots');
const prevBtn  = document.getElementById('sliderPrev');
const nextBtn  = document.getElementById('sliderNext');
const cards    = track ? [...track.querySelectorAll('.pcard')] : [];
let   current  = 0;

function buildDots() {
  if (!dotsWrap) return;
  cards.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'dot-btn' + (i === 0 ? ' active' : '');
    d.setAttribute('aria-label', `Go to project ${i + 1}`);
    d.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(d);
  });
}

function goTo(idx) {
  current = idx;
  track.style.transform = `translateX(-${100 * current}%)`;
  document.querySelectorAll('.dot-btn').forEach((d, i) =>
    d.classList.toggle('active', i === current));
  if (prevBtn) prevBtn.disabled = current === 0;
  if (nextBtn) nextBtn.disabled = current === cards.length - 1;
}

if (track && cards.length) {
  buildDots();
  goTo(0);
  prevBtn && prevBtn.addEventListener('click', () => current > 0 && goTo(current - 1));
  nextBtn && nextBtn.addEventListener('click', () => current < cards.length - 1 && goTo(current + 1));

  /* Touch / swipe */
  let touchX = 0;
  track.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',   e => {
    const diff = touchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) diff > 0
      ? (current < cards.length - 1 && goTo(current + 1))
      : (current > 0 && goTo(current - 1));
  });
}

/* ═══════════════════════════════════
   FOOTER YEAR
═══════════════════════════════════ */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();