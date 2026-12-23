(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('theme');
  const print = document.getElementById('print');
  const preferred = window.matchMedia('(prefers-color-scheme: light)');
  const savedTheme = () => { try { return localStorage.getItem('ps-resume-theme'); } catch { return null; } };
  const setTheme = theme => {
    const next = theme === 'light' ? 'light' : 'dark';
    root.dataset.theme = next;
    toggle.textContent = next === 'light' ? 'Dark mode' : 'Light mode';
    toggle.setAttribute('aria-label', next === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    toggle.setAttribute('aria-pressed', String(next === 'light'));
  };
  setTheme(savedTheme() || (preferred.matches ? 'light' : 'dark'));
  toggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    try { localStorage.setItem('ps-resume-theme', next); } catch { /* Theme still works without storage. */ }
  });
  preferred.addEventListener?.('change', event => { if (!savedTheme()) setTheme(event.matches ? 'light' : 'dark'); });
  print.addEventListener('click', () => window.print());
})();
