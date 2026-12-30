/**
 * Smooth Cover Slideshow Engine for Selected Projects
 * - Cycles through ALL frames of every multi-frame project on its cover card
 * - Crossfades cleanly between two stacked <img> layers after preloading
 * - Pauses automatically on card hover, active hover video loop, open modal, or edit mode
 * - Updates the per-card frame counter badge and indicator dots
 */
(function initProjectCoverSlideshow() {
  if (window.__gfCoverSlideshowInstalled) return;
  window.__gfCoverSlideshowInstalled = true;

  const SLIDE_INTERVAL_MS = 2600;
  const STAGGER_MS = 380;
  const cardTimers = new Map();
  const preloadedUrls = new Set();

  function preloadImage(src) {
    if (!src || preloadedUrls.has(src)) return Promise.resolve();
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        preloadedUrls.add(src);
        resolve();
      };
      img.onerror = () => resolve();
      img.src = src;
    });
  }

  function clearAllTimers() {
    cardTimers.forEach((id) => clearTimeout(id));
    cardTimers.clear();
  }

  function isSlideshowPaused(card) {
    if (!card || !document.body.contains(card)) return true;
    if (document.hidden) return true;
    if (document.body.classList.contains('edit-mode')) return true;
    if (card.classList.contains('nda-locked-card')) return true;
    if (card.classList.contains('playing-loop')) return true;
    if (card.matches(':hover')) return true;
    const modal = document.getElementById('project-modal');
    if (modal && !modal.classList.contains('hidden')) return true;
    return false;
  }

  function resolveSrc(path) {
    if (window.PortfolioStorage && typeof window.PortfolioStorage.resolvePreviewSrc === 'function') {
      return window.PortfolioStorage.resolvePreviewSrc(path);
    }
    return path;
  }

  function updateCardIndicators(card, idx, total) {
    const counter = card.querySelector('.cover-frame-counter');
    if (counter) counter.textContent = `${idx + 1}/${total}`;
    const dots = card.querySelectorAll('.cover-slide-dot');
    dots.forEach((dot, dIdx) => {
      dot.classList.toggle('active', dIdx === idx);
    });
  }

  async function advanceCard(card) {
    const stage = card.querySelector('.project-cover-stage');
    if (!stage) return;
    let frames = [];
    try {
      frames = JSON.parse(stage.dataset.coverFrames || '[]');
    } catch (_) {
      frames = [];
    }
    if (!Array.isArray(frames) || frames.length < 2) return;

    const currIdx = Number(stage.dataset.slideIdx || '0');
    const nextIdx = (currIdx + 1) % frames.length;
    const nextSrc = resolveSrc(frames[nextIdx]);
    if (!nextSrc) return;

    await preloadImage(nextSrc);
    if (!document.body.contains(card) || isSlideshowPaused(card)) return;

    const front = stage.querySelector('.cover-img-front');
    const back = stage.querySelector('.cover-img-back');
    if (front && back) {
      back.src = nextSrc;
      back.style.opacity = '1';
      front.style.opacity = '0';
      setTimeout(() => {
        if (!document.body.contains(card)) return;
        front.src = nextSrc;
        front.style.transition = 'none';
        front.style.opacity = '1';
        back.style.transition = 'none';
        back.style.opacity = '0';
        void front.offsetWidth;
        front.style.transition = '';
        back.style.transition = '';
      }, 480);
    } else if (front) {
      front.src = nextSrc;
    }

    stage.dataset.slideIdx = String(nextIdx);
    updateCardIndicators(card, nextIdx, frames.length);
  }

  function scheduleCard(card, initialDelay) {
    const pid = card.dataset.id || Math.random().toString(36).slice(2);
    if (cardTimers.has(pid)) clearTimeout(cardTimers.get(pid));

    const tick = async () => {
      if (!document.body.contains(card)) {
        cardTimers.delete(pid);
        return;
      }
      if (!isSlideshowPaused(card)) {
        await advanceCard(card);
      }
      const nextTimer = setTimeout(tick, SLIDE_INTERVAL_MS);
      cardTimers.set(pid, nextTimer);
    };

    const timer = setTimeout(tick, initialDelay);
    cardTimers.set(pid, timer);
  }

  function refreshCoverSlideshow() {
    clearAllTimers();
    const grid = document.getElementById('projects-grid');
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll('.project-card'));
    cards.forEach((card, cIdx) => {
      const stage = card.querySelector('.project-cover-stage');
      if (!stage) return;
      let frames = [];
      try {
        frames = JSON.parse(stage.dataset.coverFrames || '[]');
      } catch (_) {
        frames = [];
      }
      if (!Array.isArray(frames) || frames.length < 2) return;
      stage.dataset.slideIdx = stage.dataset.slideIdx || '0';
      // Preload frame 1 eagerly so first transition is instant
      preloadImage(resolveSrc(frames[1]));
      scheduleCard(card, SLIDE_INTERVAL_MS + cIdx * STAGGER_MS);
    });
  }

  window.refreshCoverSlideshow = refreshCoverSlideshow;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(refreshCoverSlideshow, 300));
  } else {
    setTimeout(refreshCoverSlideshow, 300);
  }
})();
