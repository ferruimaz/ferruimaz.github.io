// Set the palette before the browser paints the page.
(() => {
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const key = 'ferruimaz.theme';
  let preference;
  let button;

  function apply() {
    const dark = preference ? preference === 'dark' : system.matches;
    root.dataset.theme = dark ? 'dark' : 'light';
    if (button) {
      button.setAttribute('aria-pressed', String(dark));
      button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    }
  }

  function readPreference() {
    try {
      const value = localStorage.getItem(key);
      preference = value === 'dark' || value === 'light' ? value : null;
    } catch { /* The toggle still works when storage is disabled. */ }
    apply();
  }

  readPreference();
  system.addEventListener('change', apply);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) readPreference();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) readPreference();
  });
  document.addEventListener('DOMContentLoaded', () => {
    button = document.querySelector('.theme-toggle');
    if (!button) return;
    button.innerHTML = `<svg width="21" height="21" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path class="moon" d="M20.8 14.2A9.1 9.1 0 0 1 9.8 3.2a9.1 9.1 0 1 0 11 11Z"/>
      <g class="sun"><circle cx="12" cy="12" r="4.3"/>
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/>
      </g>
    </svg>`;
    button.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      apply();
      try { localStorage.setItem(key, preference); } catch { /* Session only. */ }
    });
    apply();
    button.hidden = false;
  });
})();
