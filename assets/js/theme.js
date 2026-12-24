// light/dark toggle; starts from the system setting, and a choice lasts for the
// rest of the visit (sessionStorage; the inline <head> script applies it before paint)
(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => (root.dataset.theme || (system.matches ? 'dark' : 'light')) === 'dark';
  const save = v => { try { v ? sessionStorage.setItem('theme', v) : sessionStorage.removeItem('theme'); } catch (e) {} };

  document.querySelectorAll('.theme-toggle').forEach(btn => {
    const label = () => btn.setAttribute('aria-label', isDark() ? 'Switch to light mode' : 'Switch to dark mode');
    btn.addEventListener('click', () => {
      const next = isDark() ? 'light' : 'dark';
      // flipping back to what the system wants drops the override
      if ((next === 'dark') === system.matches) { delete root.dataset.theme; save(null); }
      else { root.dataset.theme = next; save(next); }
      label();
    });
    system.addEventListener('change', label);
    label();
    btn.hidden = false;
  });
})();
