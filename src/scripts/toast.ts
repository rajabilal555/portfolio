// A single polite status message at the bottom of the page.
let timer: number | undefined;

export function toast(message: string) {
  const el = document.querySelector<HTMLElement>('[data-toast]');
  if (!el) return;
  el.textContent = message;
  el.classList.add('is-visible');
  clearTimeout(timer);
  timer = window.setTimeout(() => el.classList.remove('is-visible'), 2400);
}
