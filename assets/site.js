const toggle = document.querySelector('.toggle');
const header = document.querySelector('.masthead');
const compact = window.matchMedia('(max-width: 62rem)');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
}

toggle.hidden = false;
toggle.addEventListener('click', () => {
  setMenu(toggle.getAttribute('aria-expanded') !== 'true');
});
header.querySelector('nav').addEventListener('click', () => setMenu(false));
document.addEventListener('click', event => {
  if (!header.contains(event.target)) setMenu(false);
});
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
compact.addEventListener('change', () => setMenu(false));
window.addEventListener('pageshow', () => setMenu(false));

const storyboard = document.querySelector('.storyboard video');
if (storyboard && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  storyboard.autoplay = false;
  storyboard.pause();
}
