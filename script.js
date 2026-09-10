const root = document.documentElement;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const motionToggle = document.getElementById('motionToggle');
const track = document.getElementById('timelineTrack');
const prevButton = document.getElementById('timelinePrev');
const nextButton = document.getElementById('timelineNext');

let motionEnabled = !prefersReducedMotion;

function setMotion(enabled) {
  motionEnabled = enabled;
  root.classList.toggle('motion-off', !enabled);
  if (motionToggle) {
    motionToggle.setAttribute('aria-pressed', String(!enabled));
    const label = document.getElementById('motionLabel');
    if (label) label.textContent = enabled ? 'Motion: On' : 'Motion: Off';
  }
}

if (motionToggle) {
  motionToggle.addEventListener('click', () => {
    const nextEnabled = !motionEnabled;
    setMotion(nextEnabled);
  });
}

if (prefersReducedMotion && motionToggle) {
  setMotion(false);
}

function updateTimelineButtons() {
  if (!track || !prevButton || !nextButton) return;

  const maxScroll = track.scrollWidth - track.clientWidth;
  const left = track.scrollLeft;
  prevButton.disabled = left <= 4;
  nextButton.disabled = left >= Math.max(maxScroll - 1, 0);
}

if (track && prevButton && nextButton) {
  prevButton.addEventListener('click', () => {
    const firstCard = track.querySelector('.milestone-card');
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width + 24 : 320;
    track.scrollBy({ left: -cardWidth, behavior: motionEnabled ? 'smooth' : 'auto' });
  });

  nextButton.addEventListener('click', () => {
    const firstCard = track.querySelector('.milestone-card');
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width + 24 : 320;
    track.scrollBy({ left: cardWidth, behavior: motionEnabled ? 'smooth' : 'auto' });
  });

  track.addEventListener('scroll', updateTimelineButtons, { passive: true });
  window.addEventListener('resize', updateTimelineButtons);
  updateTimelineButtons();
}

const hero = document.querySelector('.hero');
if (hero && !prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
  hero.addEventListener('mousemove', (event) => {
    const x = event.clientX / Math.max(window.innerWidth, 1);
    const y = event.clientY / Math.max(window.innerHeight, 1);

    const blobs = hero.querySelectorAll('[class*="hero-blob"]');
    blobs.forEach((blob, index) => {
      const amount = (index + 1) * 10;
      blob.style.transform = `translate(${(x - 0.5) * amount}px, ${(y - 0.5) * amount * -1}px)`;
    });
  });
}
