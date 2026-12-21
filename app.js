const menu = document.querySelector('#menu');
const links = document.querySelector('#navlinks');

function setMenu(open) {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.textContent = open ? '×' : '☰';
}

menu.onclick = () => setMenu(!links.classList.contains('open'));
document.addEventListener('click', event => {
  if (event.target !== menu) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && links.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

const range = document.querySelector('#levelRange');
if (range) {
  const states = [
    ['#42dfa3', 'GREEN · NORMAL', 'Normal flow', 'Water is moving freely.', '#eafaf2'],
    ['#ffc351', 'AMBER · CHECK SOON', 'Rising water', 'The basket may be filling up.', '#fff7e8'],
    ['#ff8287', 'RED · URGENT', 'Needs immediate attention', 'Water is high. Overflow may be near.', '#fff0f0']
  ];
  const byId = id => document.getElementById(id);
  function updateLevel() {
    const value = range.valueAsNumber;
    const [colour, label, title, message, background] = states[value < 40 ? 0 : value < 72 ? 1 : 2];
    byId('meterFill').style.width = value + '%';
    byId('meterFill').style.background = colour;
    byId('levelText').textContent = value + '%';
    byId('stateTitle').textContent = label.split(' · ')[0] + ' — ' + title;
    byId('stateDesc').textContent = message;
    byId('stateDot').style.background = colour;
    byId('stateDot').style.boxShadow = '0 0 0 6px ' + colour + '33';
    byId('demoState').style.background = background;
    byId('flag').setAttribute('fill', colour);
    byId('heroStatus').textContent = label;
    byId('heroStatus').style.color = colour;
    byId('heroStatus').style.background = colour + '22';
    byId('surface').setAttribute('transform', 'translate(0 ' + (196 - value * 1.2) + ')');
  }
  range.addEventListener('input', updateLevel);
  window.addEventListener('pageshow', updateLevel);
  updateLevel();
}

document.querySelector('#pilotForm')?.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(event.target);
  const draft = 'AquaSentinel pilot enquiry\n\nSite type — ' + fields.get('site') + '\n\n' + fields.get('details');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([draft], {type: 'text/plain;charset=utf-8'}));
  link.download = 'AquaSentinel-pilot.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
});
