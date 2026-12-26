const toggle = document.querySelector('#toggle');
toggle.hidden = false;
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '閉じる' : 'メニュー';
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target) && toggle.getAttribute('aria-expanded') === 'true') setMenu(false);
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

// The three views are switched only at the reader's request.
const scenes = document.querySelectorAll('.scenes picture');
const places = ['tonari のカウンター', '橙須の商店街', 'SMOKE CROWN CUP'];
const controls = document.querySelector('.controls');
let index = 0;
let requested = 0;
controls.hidden = false;
controls.querySelectorAll('button').forEach((button, i) => {
  button.addEventListener('click', async () => {
    requested = (requested + (i ? 1 : -1) + scenes.length) % scenes.length;
    const next = requested;
    controls.setAttribute('aria-busy', String(next !== index));
    if (next === index) return;
    const image = scenes[next].querySelector('img');
    image.loading = 'eager';
    try {
      await image.decode();
    } catch {
      return; // Keep the current illustration if the next one is unavailable.
    } finally {
      if (next === requested) controls.setAttribute('aria-busy', 'false');
    }
    if (next !== requested) return;
    scenes[index].classList.remove('current');
    scenes[index].setAttribute('aria-hidden', 'true');
    index = next;
    scenes[index].classList.add('current');
    scenes[index].removeAttribute('aria-hidden');
    controls.querySelector('output').value = String(index + 1).padStart(2, '0');
    controls.style.setProperty('--progress', (index + 1) * 100 / scenes.length + '%');
    document.querySelector('.place span').textContent = places[index];
  });
});

// Without JS, every figure and every customer line is readable in source order.
function picker(buttons, panels) {
  function choose(selected) {
    panels.forEach((panel, i) => {
      buttons[i].setAttribute('aria-pressed', String(i === selected));
      panel.hidden = i !== selected;
    });
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => choose(i)));
  choose(0);
}

const names = document.querySelector('.names');
const people = document.querySelectorAll('.portraits figure');
const personButtons = ['はじめ', 'スミさん', 'つむぎ'].map(name => {
  const button = document.createElement('button');
  button.textContent = name;
  names.append(button);
  return button;
});
picker(personButtons, people);
names.hidden = false;

const figures = [...document.querySelectorAll('.shots figure')];
const shotNav = document.querySelector('.shot-nav');
const shotButtons = figures.map((figure, i) => {
  const button = document.createElement('button');
  const label = figure.querySelector('b').textContent;
  button.setAttribute('aria-label', label);
  button.textContent = ['街', '常連', '葉', '炭', '大会'][i];
  const verb = document.createElement('span');
  verb.textContent = label.slice(button.textContent.length);
  button.append(verb);
  shotNav.append(button);
  return button;
});
picker(shotButtons, figures);
shotNav.hidden = false;
document.querySelector('.shots').setAttribute('aria-live', 'polite');

const heading = document.querySelector('.rivals h3');
heading.textContent = heading.dataset.interactive;
const shops = document.querySelector('.shops');
const hints = document.createElement('div');
hints.className = 'hints';
hints.setAttribute('aria-live', 'polite');
const shopButtons = [...shops.children].map(shop => {
  const button = document.createElement('button');
  hints.append(shop.querySelector('blockquote'));
  button.append(...shop.childNodes);
  button.setAttribute('aria-label', button.textContent.trim() + 'の店の常連のひとこと');
  shop.replaceWith(button);
  return button;
});
shops.classList.add('selectable');
shops.after(hints);
picker(shopButtons, [...hints.children]);

const dialog = document.querySelector('dialog');
const zoom = dialog.querySelector('img');
if (dialog.showModal) {
  const detail = dialog.querySelector('#detail');
  const magnify = dialog.querySelector('#magnify');
  function setMagnification(enlarge) {
    detail.classList.toggle('enlarged', enlarge);
    magnify.textContent = enlarge ? '全体を表示' : 'さらに拡大 ＋';
    detail.scrollTo(0, 0);
  }
  magnify.addEventListener('click', () => {
    setMagnification(!detail.classList.contains('enlarged'));
    detail.focus({ preventScroll: true });
  });
  document.querySelectorAll('.shots a, .boss-screen').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      zoom.src = link.href;
      zoom.alt = link.dataset.alt || link.querySelector('img').alt;
      dialog.showModal();
      setMagnification(window.matchMedia('(orientation: landscape) and (max-height: 530px)').matches);
    });
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}
