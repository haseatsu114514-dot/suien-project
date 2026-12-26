const toggle = document.querySelector('#toggle');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '閉じる' : 'メニュー';
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target) && toggle.getAttribute("aria-expanded") === "true") setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
document.querySelector('header').addEventListener('focusout', event => {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});

const scenes = document.querySelectorAll('.scenes img');
const controls = document.querySelector('.controls');
let index = 0;
controls.hidden = false;
controls.querySelectorAll('button').forEach((button, i) => {
  button.addEventListener('click', () => {
    scenes[index].classList.remove('current');
    index = (index + (i ? 1 : -1) + scenes.length) % scenes.length;
    scenes[index].classList.add('current');
    controls.querySelector('output').value = String(index + 1).padStart(2, '0');
    controls.style.setProperty('--progress', (index + 1) * 100 / scenes.length + '%');
  });
});
