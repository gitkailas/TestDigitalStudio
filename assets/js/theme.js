/* =====================================================
   AIQ DIGITAL STUDIO — THEME SWITCHER
   ===================================================== */

(function() {
  'use strict';

  const THEME_KEY = 'aiq-ds-theme';
  const THEMES = ['dark', 'light', 'colorful'];

  function getStoredTheme() {
    return localStorage.getItem(THEME_KEY) || 'dark';
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    updateActiveButton(theme);
  }

  function updateActiveButton(theme) {
    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.theme === theme);
    });
  }

  function initThemeSwitcher() {
    const currentTheme = getStoredTheme();
    setTheme(currentTheme);

    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const theme = btn.dataset.theme;
        setTheme(theme);
      });
    });
  }

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThemeSwitcher);
  } else {
    initThemeSwitcher();
  }

  // Apply stored theme immediately to prevent flash
  const storedTheme = getStoredTheme();
  document.documentElement.setAttribute('data-theme', storedTheme);
})();
