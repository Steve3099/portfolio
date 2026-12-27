{
// Rendements quotidiens du bitcoin en % (date, rendement logarithmique)
const returns = [["2025-02-08", -0.08], ["2025-02-09", -0.0], ["2025-02-10", -0.01], ["2025-02-11", 0.88], ["2025-02-12", -1.72], ["2025-02-13", 2.17], ["2025-02-14", -1.31], ["2025-02-15", 0.96], ["2025-02-16", 0.08], ["2025-02-17", -1.47], ["2025-02-18", -0.39], ["2025-02-19", -0.29], ["2025-02-20", 1.1], ["2025-02-21", 1.88], ["2025-02-22", -2.31], ["2025-02-23", 0.45], ["2025-02-24", -0.25], ["2025-02-25", -5.25], ["2025-02-26", -2.93], ["2025-02-27", -5.63], ["2025-02-28", 0.96], ["2025-03-01", -0.32], ["2025-03-02", 1.83], ["2025-03-03", 9.17], ["2025-03-04", -9.03], ["2025-03-05", 1.37], ["2025-03-06", 3.7], ["2025-03-07", -0.67], ["2025-03-08", -3.65], ["2025-03-09", -0.73], ["2025-03-10", -6.46], ["2025-03-11", -2.47], ["2025-03-12", 4.97], ["2025-03-13", 1.3], ["2025-03-14", -3.38], ["2025-03-15", 3.48], ["2025-03-16", 0.5], ["2025-03-17", -2.13], ["2025-03-18", 1.76], ["2025-03-19", -1.55], ["2025-03-20", 4.76], ["2025-03-21", -2.97], ["2025-03-22", -0.31], ["2025-03-23", -0.26], ["2025-03-24", 2.35], ["2025-03-25", 1.78], ["2025-03-26", 0.22], ["2025-03-27", -0.64], ["2025-03-28", 0.31], ["2025-03-29", -3.34], ["2025-03-30", -2.01], ["2025-03-31", -0.39], ["2025-04-01", 0.19], ["2025-04-02", 3.25], ["2025-04-03", -3.23], ["2025-04-04", 0.77], ["2025-04-05", 0.82], ["2025-04-06", -0.31], ["2025-04-07", -6.66], ["2025-04-08", 1.23], ["2025-04-09", -3.67], ["2025-04-10", 7.92], ["2025-04-11", -3.73], ["2025-04-12", 4.72], ["2025-04-13", 2.21], ["2025-04-14", -2.02], ["2025-04-15", 1.1], ["2025-04-16", -1.03], ["2025-04-17", 0.54], ["2025-04-18", 0.98], ["2025-04-19", -0.59], ["2025-04-20", 0.82], ["2025-04-21", -0.06], ["2025-04-22", 2.76], ["2025-04-23", 6.77], ["2025-04-24", 0.03], ["2025-04-25", 0.29], ["2025-04-26", 0.95], ["2025-04-27", -0.14], ["2025-04-28", -0.89], ["2025-04-29", 1.29], ["2025-04-30", -0.82], ["2025-05-01", -0.02], ["2025-05-02", 2.3], ["2025-05-03", 0.44], ["2025-05-04", -0.97], ["2025-05-05", -1.68], ["2025-05-06", 0.46], ["2025-05-07", 2.11]];
const VAR = -6.94;
const $ = id => document.getElementById(id);

// Tableau de recrutement
const cols = [...document.querySelectorAll('#board section')];
const UI = {
  fr: {
    title: 'Steve Ramiandrisoa, développeur full-stack', nav: 'Sections', pick: 'Choisir une capture d’écran',
    steps: [
      {text: 'Développeur full-stack. Angular, .NET, Node.js, Java.', go: 'Passer en entretien', say: ''},
      {text: 'Bonne idée. Écrivez-moi et on fixe une date.', go: 'Recruter', say: 'Ma carte est dans « Entretien ».'},
      {text: 'Avec plaisir. On commence quand ?', go: '', say: 'Ma carte est dans « Dans l’équipe ».'}
    ],
    write: 'M’écrire', copied: 'Adresse copiée', selected: 'Adresse sélectionnée',
    shots: {
      tableau: 'Tableau de candidatures, avec une colonne par statut',
      liste: 'Liste des candidatures, avec une frise des dates d’envoi et de relance',
      historique: 'Fiche d’une candidature, avec l’historique de ses modifications',
      import: 'Aperçu des changements trouvés dans les e-mails, avant confirmation'
    },
    var: 'VaR à 1 % : −6,9 %', chart: 'Rendements quotidiens du bitcoin du 8 février au 7 mai 2025. La VaR à 1 % est de moins 6,9 %.'
  },
  en: {
    title: 'Steve Ramiandrisoa, full-stack developer', nav: 'Sections', pick: 'Choose a screenshot',
    steps: [
      {text: 'Full-stack developer. Angular, .NET, Node.js, Java.', go: 'Move to interview', say: ''},
      {text: 'Good idea. Write to me and we’ll set a date.', go: 'Hire', say: 'My card is in “Interview”.'},
      {text: 'With pleasure. When do we start?', go: '', say: 'My card is in “On the team”.'}
    ],
    write: 'Write to me', copied: 'Address copied', selected: 'Address selected',
    shots: {
      tableau: 'Board of job applications, with one column per status',
      liste: 'List of applications, with a timeline of sent and follow-up dates',
      historique: 'One application, with the history of its changes',
      import: 'Preview of the changes found in emails, before confirming'
    },
    var: '1% VaR: −6.9%', chart: 'Daily bitcoin returns from 8 February to 7 May 2025. The 1% VaR is minus 6.9%.'
  }
};
let lang = 'fr';
const card = document.createElement('div');
card.className = 'card';
card.draggable = true;
let at = 0;
const place = (n, focus) => {
  at = n;
  const s = UI[lang].steps[n];
  card.innerHTML = `<strong>Steve Ramiandrisoa</strong><p>${s.text}</p>` +
    (n ? '<a class="btn" href="#contact">' + UI[lang].write + '</a>' : '') +
    (s.go ? `<button class="btn" type="button">${s.go}</button>` : '');
  cols[n].querySelector('.slot').append(card);
  $('said').textContent = s.say;
  if (focus) card.querySelector('.btn').focus({preventScroll: true});
};
card.addEventListener('click', e => { if (e.target.closest('button')) place(at + 1, true); });
card.addEventListener('dragstart', e => { e.dataTransfer.setData('text/plain', 'steve'); e.dataTransfer.effectAllowed = 'move'; });
cols.forEach((c, n) => {
  c.addEventListener('dragover', e => { e.preventDefault(); c.classList.add('over'); });
  c.addEventListener('dragleave', e => { if (!c.contains(e.relatedTarget)) c.classList.remove('over'); });
  c.addEventListener('drop', e => { e.preventDefault(); c.classList.remove('over'); place(n); });
});
place(0);

// Captures d'écran
const heights = {tableau: 843, liste: 1089, historique: 1124, import: 843};
let shown = 'tableau';
$('pick').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  for (const x of $('pick').children) x.setAttribute('aria-pressed', x === b);
  shown = b.dataset.img;
  const img = $('shot');
  img.height = heights[shown]; img.alt = UI[lang].shots[shown]; img.src = `images/${shown}.webp`;
});

// Graphique des rendements
const svg = $('chart');
const draw = () => {
  const w = svg.clientWidth, h = 230, max = 9.6, y = v => h / 2 - v / max * (h / 2);
  const step = w / returns.length;
  svg.innerHTML = returns.map(([, v], i) =>
    `<rect x="${i * step}" width="${Math.max(step - 1.5, 1)}" y="${Math.min(y(v), y(0))}" height="${Math.max(Math.abs(y(v) - y(0)), 1)}" fill="${v < VAR ? '#e0342b' : 'var(--blue)'}"/>`).join('') +
    `<line x1="0" x2="${w}" y1="${y(VAR)}" y2="${y(VAR)}" stroke="currentColor" stroke-dasharray="5 4"/>` +
    `<text x="${w}" y="${y(VAR) + 18}" text-anchor="end">${UI[lang].var}</text>`;
};
const chartObserver = new ResizeObserver(draw);
chartObserver.observe(svg);

// Copie de l'adresse
$('copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('mail').textContent); $('copy').textContent = UI[lang].copied; }
  catch { getSelection().selectAllChildren($('mail')); $('copy').textContent = UI[lang].selected; }
});

// Langue : le français est dans index.html, l'anglais dans en.js
const texts = [...document.querySelectorAll('[data-t]')];
const FR = new Map(texts.map(e => [e, e.innerHTML]));
const setLang = l => {
  lang = l;
  const ui = UI[l];
  document.documentElement.lang = l;
  document.title = ui.title;
  for (const e of texts) e.innerHTML = l === 'en' ? EN[e.dataset.t] : FR.get(e);
  document.querySelector('nav').setAttribute('aria-label', ui.nav);
  $('pick').setAttribute('aria-label', ui.pick);
  $('shot').alt = ui.shots[shown];
  svg.setAttribute('aria-label', ui.chart);
  $('lang').textContent = l === 'en' ? 'Français' : 'English';
  $('lang').lang = l === 'en' ? 'fr' : 'en';
  place(at);
  draw();
};
$('lang').addEventListener('click', () => {
  setLang(lang === 'en' ? 'fr' : 'en');
  try { localStorage.setItem('lang', lang); } catch {}
});
// Un lien qui finit par #en ouvre la page en anglais
let saved = null;
try { saved = localStorage.getItem('lang'); } catch {}
if (location.hash === '#en' || (saved === 'en' && location.hash !== '#fr')) setLang('en');
}
