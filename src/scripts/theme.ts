// One place that flips the theme, with a short cross-fade so it never snaps.
export function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.classList.add('theme-fade');
  root.dataset.theme = next;
  localStorage.setItem('theme', next);
  setTimeout(() => root.classList.remove('theme-fade'), 300);
}
