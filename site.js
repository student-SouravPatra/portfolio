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
  const illustration = document.querySelector('.art[data-target="' + button.dataset.target + '"]');
  if (!dialog.showModal) {
    illustration.disabled = true;
    continue;
  }
  button.hidden = false;
  const openStudy = () => {
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  button.addEventListener('click', openStudy);
  illustration.addEventListener('click', openStudy);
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

// Theme follows the device until the visitor chooses a preference.
const root = document.documentElement;
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const theme = document.querySelector('#theme');
theme.hidden = false;
function updateTheme() {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches;
  root.classList.toggle('dark', dark);
  theme.querySelector('use').setAttribute('href', dark ? '#sun' : '#moon');
  theme.setAttribute('aria-label', 'Switch to ' + (dark ? 'light' : 'dark') + ' mode');
  document.querySelector('meta[name="theme-color"]').content = dark ? '#0b1020' : '#fbfcff';
}
theme.addEventListener('click', () => {
  root.dataset.theme = root.classList.contains('dark') ? 'light' : 'dark';
  try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch {}
  updateTheme();
});
systemDark.addEventListener('change', updateTheme);
updateTheme();

const copy = document.querySelector('#copy');
const feedback = document.querySelector('#feedback');
let reset;
if (navigator.clipboard?.writeText) copy.hidden = false;
copy.addEventListener('click', async () => {
  clearTimeout(reset);
  try {
    await navigator.clipboard.writeText(document.querySelector('.email').textContent.trim());
    copy.querySelector('use').setAttribute('href', '#check');
    feedback.textContent = 'Email copied';
  } catch {
    feedback.textContent = 'Select the email address to copy it.';
  }
  reset = setTimeout(() => {
    copy.querySelector('use').setAttribute('href', '#copy-icon');
    feedback.textContent = '';
  }, 3200);
});

// Recorded examples from FUTURE_ML_02. No ticket data leaves the page.
const examples = {
  billing: ['I was charged twice for the same order.', 'Billing and Payments'],
  login: ['I cannot log in to my account even after resetting my password.', 'Human Resources'],
  technical: ['The application keeps crashing whenever I try to open it.', 'Technical Support']
};
const ticket = document.querySelector('#ticket');
function showTicket() {
  const [message, team] = examples[ticket.value];
  document.querySelector('#request').textContent = '“' + message + '”';
  document.querySelector('#team').textContent = team;
}
ticket.addEventListener('change', showTicket);
showTicket();

// Actual and predicted monthly USD from the FUTURE_ML_01 chronological test split.
const months = [
  ['March', 58872.3528, 37577.368140],
  ['April', 36521.5361, 42433.549565],
  ['May', 44261.1102, 47289.730990],
  ['June', 52981.7257, 52145.912414],
  ['July', 45264.416, 57002.093839],
  ['August', 63120.888, 61858.275264],
  ['September', 87866.652, 66714.456689],
  ['October', 77776.9232, 71570.638114],
  ['November', 118447.825, 76426.819539],
  ['December', 83829.3188, 81283.000963]
];
const month = document.querySelector('#month');
for (const [i, [name]] of months.entries()) month.add(new Option(name + ' 2017', i));
month.value = '8';
const dollars = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD', maximumFractionDigits:2});
const bars = document.querySelectorAll('.track span');
const ceiling = Math.max(...months.flatMap(([,a,b]) => [a,b]));
function showMonth() {
  const [,actual, prediction] = months[month.value];
  document.querySelector('#actual').textContent = dollars.format(actual);
  document.querySelector('#prediction').textContent = dollars.format(prediction);
  bars[0].style.width = (100 * actual / ceiling) + '%';
  bars[1].style.width = (100 * prediction / ceiling) + '%';
  const error = actual - prediction;
  document.querySelector('#difference').textContent = 'The model ' +
    (error > 0 ? 'underestimated' : 'overestimated') + ' sales by ' + dollars.format(Math.abs(error)) + '.';
}
month.addEventListener('change', showMonth);
showMonth();

const lampCurrent = document.querySelector('#lamp-current');
const lampMinutes = document.querySelector('#lamp-minutes');
function estimateLampEnergy() {
  const watts = 220 * lampCurrent.valueAsNumber / 1000;
  const kWh = watts * lampMinutes.valueAsNumber / 60000;
  document.querySelector('#lamp-ma').textContent = lampCurrent.value;
  document.querySelector('#lamp-time').textContent = lampMinutes.value;
  document.querySelector('#lamp-result').value = Number(watts.toFixed(1)) + ' W · ' + kWh.toFixed(3) + ' kWh';
}
lampCurrent.addEventListener('input', estimateLampEnergy);
lampMinutes.addEventListener('input', estimateLampEnergy);
estimateLampEnergy();
