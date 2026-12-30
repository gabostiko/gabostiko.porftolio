(function qaMenuAudit() {
  if (window.__gfMenuQaBound) return;
  window.__gfMenuQaBound = true;

  // Ensure ?edit=1 unlocks edit mode ONLY when the HTML is NOT editor-locked
  if (/[?&]edit=1(?:&|$)/.test(location.search) && !document.body.classList.contains('editor-locked')) {
    document.body.classList.remove('published-mode');
    document.body.classList.add('edit-mode');
  }

  // Ensure ESC closes open popovers/modals/focus mode cleanly (restoring video portal via toggleFocusMode)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (typeof window.toggleFocusMode === 'function') window.toggleFocusMode(false);
      else document.body.classList.remove('focus-mode');
      const scenePop = document.getElementById('scene-menu-popover');
      const sceneBtn = document.getElementById('scene-menu-btn');
      if (scenePop) scenePop.classList.add('hidden');
      if (sceneBtn) sceneBtn.setAttribute('aria-expanded', 'false');
      const navPop = document.getElementById('nav-avatar-popover');
      if (navPop) navPop.classList.add('hidden');
      const tabOverlay = document.getElementById('tab-menu-overlay');
      if (tabOverlay) tabOverlay.classList.add('hidden');
    }
  });

  // Sync LUT select with media containers
  const lutSelect = document.getElementById('lut-preset-select');
  if (lutSelect && !lutSelect.dataset.qaLutBound) {
    lutSelect.dataset.qaLutBound = '1';
    lutSelect.addEventListener('change', () => {
      const val = lutSelect.value || 'neutral';
      const lutClasses = ['lut-neutral', 'lut-kodak-2383', 'lut-bleach-bypass', 'lut-moonlit-cyan'];
      document.querySelectorAll('#reel video, #reel iframe, #projects-grid img, #project-modal img').forEach((el) => {
        el.classList.remove(...lutClasses);
        el.classList.add('lut-' + val);
      });
    });
  }
})();
