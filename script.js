const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const track = document.getElementById('timelineTrack');
const prevButton = document.getElementById('timelinePrev');
const nextButton = document.getElementById('timelineNext');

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
    track.scrollBy({ left: -cardWidth, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  nextButton.addEventListener('click', () => {
    const firstCard = track.querySelector('.milestone-card');
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width + 24 : 320;
    track.scrollBy({ left: cardWidth, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  track.addEventListener('scroll', updateTimelineButtons, { passive: true });
  window.addEventListener('resize', updateTimelineButtons);
  updateTimelineButtons();
}
