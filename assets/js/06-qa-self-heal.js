(function qaSelfHeal() {
  if (window.__gfQaSelfHealInstalled) return;
  window.__gfQaSelfHealInstalled = true;

  // Do NOT duplicate #mobile-menu-btn or #scene-menu-btn listeners — 04-portfolio-app.js owns them.
  // Only ensure no stale transition stage locks pointer events on load.
  const stage = document.getElementById('light-transition-stage');
  if (stage) {
    stage.classList.remove('active', 'animating', 'phase-in', 'phase-refine', 'phase-out');
  }
})();
