// ===== THEME.JS =====
const Theme = (() => {
  function apply(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('themeIcon');
    if (icon) icon.textContent = theme === 'dark' ? '🌙' : '☀️';
    Storage.savePrefs({ theme });
  }
  function toggle() {
    const current = document.documentElement.getAttribute('data-theme');
    apply(current === 'dark' ? 'light' : 'dark');
  }
  function init() {
    const prefs = Storage.getPrefs();
    apply(prefs.theme || 'dark');
    document.getElementById('themeToggle')?.addEventListener('click', toggle);
  }
  return { init, apply };
})();
