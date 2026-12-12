const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
menu.hidden = false;
nav.classList.add('ready');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.addEventListener('click', () => {
  const opening = !nav.classList.contains('open');
  setMenu(opening);
  if (opening) nav.querySelector('a').focus();
});
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.querySelector('header').addEventListener('focusout', e => {
  if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false);
});

for (const button of document.querySelectorAll('.study')) {
  const dialog = document.getElementById(button.dataset.target);
  if (!dialog.showModal) continue;
  button.hidden = false;
  button.addEventListener('click', () => {
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
}

const filters = document.querySelector('.filters');
const awards = [...document.querySelectorAll('#awards li')];
const more = document.querySelector('#more');
filters.hidden = false;

function displayAwards(category, expanded = false) {
  let count = 0;
  for (const item of awards) {
    const match = category === 'All' || item.dataset.category === category;
    if (match) count++;
    item.hidden = !match || (category === 'All' && !expanded && count > 6);
  }
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.dataset.category === category));
  }
  more.hidden = category !== 'All' || count <= 6;
  more.setAttribute('aria-expanded', String(expanded));
  more.textContent = expanded ? 'Show fewer' : 'Show all ' + count + ' credentials';
  document.querySelector('#results').textContent = 'Showing ' + awards.filter(a => !a.hidden).length + ' of ' + count;
}
filters.addEventListener('click', e => {
  if (e.target.dataset.category) displayAwards(e.target.dataset.category);
});
more.addEventListener('click', () => {
  const expand = more.getAttribute('aria-expanded') === 'false';
  displayAwards('All', expand);
  if (!expand) filters.scrollIntoView({block: 'start'});
});
displayAwards('All');
