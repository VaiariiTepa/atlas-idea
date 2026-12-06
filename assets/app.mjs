import { publicDocuments } from './publications.mjs';
import { themes, forms, territories, stages, profiles, sections, normaliser, atelier } from './catalogue.mjs';

const byId = id => document.getElementById(id);
function el(tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (value) element.textContent = value;
  return element;
}
const icons = {
  drop: '<path d="M12 3c-2 4-6 7.5-6 11a6 6 0 0 0 12 0c0-3.5-4-7-6-11Z"/><path d="M9 15c0 1.5 1 2.5 2.5 2.5"/>',
  leaf: '<path d="M20 4c-1 8-2 13-8 14a6 6 0 0 1-6-6c1-6 6-7 14-8ZM5 20 14 11"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  route: '<circle cx="6" cy="17" r="2"/><circle cx="18" cy="7" r="2"/><path d="M8 17h8a3 3 0 0 0 0-6H8a2 2 0 0 1 0-4h8"/>',
  sprout: '<path d="M12 21v-9m0 4C6 16 4 13 4 6c7 0 8 3 8 8m0 0c0-5 3-8 8-8 0 6-3 8-8 8M8 21h8"/>',
  book: '<path d="M12 20c-2-2-5-3-9-3V5c4 0 7 1 9 3 2-2 5-3 9-3v12c-4 0-7 1-9 3Zm0-12v12"/>',
  heart: '<path d="M12 20 5 13a4.7 4.7 0 0 1 7-6 4.7 4.7 0 0 1 7 6Z"/><path d="M9 12h6m-3-3v6"/>',
  home: '<path d="m3 11 9-8 9 8M5 10v10h14V10m-9 10v-6h4v6"/>',
  signal: '<path d="M3 8a14 14 0 0 1 18 0M6 12a9 9 0 0 1 12 0m-9 4a4 4 0 0 1 6 0"/><circle cx="12" cy="20" r="1"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3m2-14a3 3 0 0 1 0 6m4 8v-3a4 4 0 0 0-3-4"/>',
  building: '<path d="m3 9 9-5 9 5H3Zm2 10h14m-12-9v6m5-6v6m5-6v6"/>',
  chart: '<path d="M4 4v16h16M8 16v-3m4 3V9m4 7V6"/>',
  tools: '<path d="M14 6a4 4 0 0 0-4 5L4 17a2 2 0 0 0 3 3l6-6a4 4 0 0 0 5-5l-3 3-3-3 3-3Z"/>',
  bookmark: '<path d="M6 4h12v16l-6-4-6 4V4Z"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>',
  moon: '<path d="M20 15a8 8 0 0 1-11-11 8.5 8.5 0 1 0 11 11Z"/>',
  print: '<path d="M6 9V4h12v5M6 16H4V9h16v7h-2m-12-3h12v7H6z"/>',
  download: '<path d="M12 4v11m-4-4 4 4 4-4M5 16v4h14v-4"/>'
};
function icon(name) {
  const element = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  element.setAttribute('viewBox', '0 0 24 24');
  element.setAttribute('aria-hidden', 'true');
  element.innerHTML = icons[name];
  return element;
}
function link(href, label, className) {
  const element = el('a', className, label);
  element.href = href;
  return element;
}
function iconButton(label, symbol, className) {
  const button = el('button', className);
  button.type = 'button';
  button.setAttribute('aria-label', label);
  button.append(icon(symbol));
  return button;
}
function storage(key, value) {
  try {
    if (value === undefined) return JSON.parse(localStorage.getItem('atlas-' + key));
    localStorage.setItem('atlas-' + key, JSON.stringify(value));
  } catch { return null; }
}
let theme = storage('theme');
const mediaTheme = matchMedia('(prefers-color-scheme: dark)');
const themeButton = byId('theme-button');
function applyTheme() {
  const current = theme === 'dark' || (!theme && mediaTheme.matches) ? 'dark' : 'light';
  document.documentElement.dataset.theme = current;
  themeButton.replaceChildren(icon(current === 'dark' ? 'sun' : 'moon'));
  themeButton.setAttribute('aria-label', current === 'dark' ? 'Activer le thème clair' : 'Activer le thème sombre');
  document.querySelector('meta[name="theme-color"]').content = current === 'dark' ? '#121e23' : '#eff7f5';
}
themeButton.addEventListener('click', () => {
  theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  storage('theme', theme);
  applyTheme();
});
mediaTheme.addEventListener('change', applyTheme);
applyTheme();
for (const placeholder of document.querySelectorAll('[data-icon]')) placeholder.append(icon(placeholder.dataset.icon));

const favoriteIds = storage('favoris');
const favorites = new Set(Array.isArray(favoriteIds) ? favoriteIds : []);
let favoriteView = false;
let selectedProfile = storage('profil');
if (!Object.hasOwn(profiles, selectedProfile)) selectedProfile = 'public';
const filters = { search: byId('search'), domain: byId('domain'), territory: byId('territory'), type: byId('form-type'), stage: byId('stage') };
const batchSize = 12;
let visibleCount = batchSize;
let ideas = [];
let publications = [];
let publicationError = false;
let activeIdea = null;
let currentRoute = 'home';
let previousCard = null;
let cardOrigin = false;
const profileButtons = new Map();

function setProfile(key) {
  if (!Object.hasOwn(profiles, key)) return;
  selectedProfile = key;
  storage('profil', key);
  for (const group of profileButtons.values()) {
    for (const [id, button] of group) button.setAttribute('aria-pressed', String(id === key));
  }
  if (activeIdea) renderPerspective(activeIdea);
}

function createProfilePicker(container) {
  const buttons = new Map();
  for (const [key, profile] of Object.entries(profiles)) {
    const button = el('button', 'profile-button');
    button.type = 'button';
    const mark = el('span', 'profile-icon');
    mark.append(icon(profile.icon));
    const label = el('span', 'profile-copy');
    label.append(el('strong', '', profile.action), el('span', '', profile.label));
    button.append(mark, label);
    button.setAttribute('aria-pressed', String(key === selectedProfile));
    button.addEventListener('click', () => setProfile(key));
    container.append(button);
    buttons.set(key, button);
  }
  profileButtons.set(container.id, buttons);
}
createProfilePicker(byId('home-profiles'));
for (const [key, options] of Object.entries({ domain: themes, territory: territories, type: forms, stage: stages })) {
  for (const [id, option] of Object.entries(options)) {
    filters[key].add(new Option(option.label || option, id));
  }
}

for (const [id, item] of Object.entries(themes)) byId('atelier-theme').add(new Option(item.label, id));

function updateFavoriteBar() {
  byId('saved-count').textContent = favorites.size;
  byId('saved-button').setAttribute('aria-pressed', favoriteView);
  byId('catalogue-title').textContent = favoriteView ? 'Mes idées' : 'Explorer le catalogue';
}
function updateFavoriteButtons(id) {
  const saved = favorites.has(id);
  for (const button of document.querySelectorAll('[data-favorite="' + id + '"]')) {
    button.setAttribute('aria-pressed', String(saved));
    button.setAttribute('aria-label', (saved ? 'Retirer de mes idées : ' : 'Enregistrer : ') + button.dataset.title);
  }
}
function favoriteButton(idea) {
  const saved = favorites.has(idea.id);
  const button = iconButton((saved ? 'Retirer de mes idées : ' : 'Enregistrer : ') + idea.title, 'bookmark', 'icon-button favorite');
  button.dataset.favorite = idea.id;
  button.dataset.title = idea.title;
  button.setAttribute('aria-pressed', String(saved));
  button.addEventListener('click', () => {
    if (favorites.has(idea.id)) favorites.delete(idea.id); else favorites.add(idea.id);
    storage('favoris', [...favorites]);
    updateFavoriteBar();
    updateFavoriteButtons(idea.id);
    if (favoriteView && currentRoute === 'home') {
      renderCatalogue();
      byId('catalogue').focus({ preventScroll: true });
    }
  });
  return button;
}

function badge(text, className = '') { return el('span', 'badge ' + className, text); }

function themeMark(idea) {
  const mark = el('div', 'theme-mark theme-' + idea.theme);
  mark.append(icon(themes[idea.theme].symbol));
  return mark;
}

function renderCard(idea) {
  const card = el('article', 'idea-card');
  const top = el('div', 'card-top');
  top.append(themeMark(idea), favoriteButton(idea));
  const meta = el('div', 'card-meta');
  meta.append(el('span', 'card-category', themes[idea.theme].label), el('span', '', territories[idea.territory]));
  const title = el('h3');
  const ideaLink = link('#idee/' + idea.id, idea.title);
  ideaLink.id = 'card-' + idea.id;
  ideaLink.addEventListener('click', () => { previousCard = ideaLink.id; cardOrigin = true; });
  title.append(ideaLink);
  const foot = el('div', 'card-footer');
  foot.append(badge(stages[idea.stage], 'stage-' + idea.stage), el('span', '', forms[idea.form]));
  card.append(top, meta, title, el('p', 'card-description', idea.summary), foot);
  return card;
}

function renderCatalogue() {
  const terms = normaliser(filters.search.value).trim().split(/\s+/).filter(Boolean);
  const matching = ideas.filter(idea => {
    const haystack = normaliser([idea.title, idea.summary, idea.actors, themes[idea.theme].label, forms[idea.form], territories[idea.territory]].join(' '));
    return (!favoriteView || favorites.has(idea.id)) &&
      (!filters.domain.value || filters.domain.value === idea.theme) &&
      (!filters.territory.value || filters.territory.value === idea.territory) &&
      (!filters.type.value || filters.type.value === idea.form) &&
      (!filters.stage.value || filters.stage.value === idea.stage) &&
      terms.every(term => haystack.includes(term));
  });
  const grid = byId('catalogue-grid');
  grid.replaceChildren(...matching.slice(0, visibleCount).map(renderCard));
  const count = matching.length;
  byId('result-count').textContent = count + (count === 1 ? ' idée' : ' idées') +
    (count > visibleCount ? ' · ' + visibleCount + ' affichées' : '');
  if (!count) grid.append(el('p', 'message', !ideas.length ? 'Le catalogue est vide. Les nouvelles idées apparaîtront ici.' : favoriteView && !favorites.size ? 'Enregistrez une fiche pour la retrouver ici.' : 'Aucune idée ne correspond. Essayez une autre recherche ou effacez les filtres.'));
  byId('more-button').hidden = count <= visibleCount;
  byId('reset-button').hidden = !Object.values(filters).some(control => control.value);
}

function refreshCatalogue() {
  visibleCount = batchSize;
  updateFavoriteBar();
  renderCatalogue();
}
byId('filters').addEventListener('submit', event => event.preventDefault());
filters.search.addEventListener('input', refreshCatalogue);
for (const control of [filters.domain, filters.territory, filters.type, filters.stage]) control.addEventListener('change', refreshCatalogue);
byId('reset-button').addEventListener('click', () => {
  byId('filters').reset();
  refreshCatalogue();
  filters.search.focus();
});
byId('more-button').addEventListener('click', () => {
  const firstNew = visibleCount;
  visibleCount += batchSize;
  renderCatalogue();
  byId('catalogue-grid').children[firstNew]?.querySelector('h3 a')?.focus();
});
byId('saved-button').addEventListener('click', () => {
  favoriteView = !favoriteView;
  byId('filters').reset();
  refreshCatalogue();
  if (location.hash === '#catalogue') byId('catalogue').focus();
  else location.hash = 'catalogue';
});

function entryList(items) {
  const list = el('dl', 'definition-list');
  for (const [label, content] of items) {
    const row = el('div');
    row.append(el('dt', '', label), el('dd', '', content));
    list.append(row);
  }
  return list;
}
function sourceText(idea) {
  return idea.sources.length ? 'Références documentaires à vérifier lors de la revue.' :
    'Aucune référence publique associée à cette fiche. Le besoin et les conditions locales restent à documenter.';
}
function reviewItems(review) {
  return [['Porteur', review.owner], ['Revue', review.reviewer + ' · ' + review.reviewedOn], ['Début de l’essai', review.start],
    ['Situation de référence', review.baseline], ['Seuil de poursuite', review.threshold], ['Règle d’arrêt', review.stopRule],
    ['Date de mesure', review.measurementDate], ['Résultats observés', review.outcome], ['Limites', review.limitations], ['Décision', review.decision]].filter(([, value]) => value);
}
function renderPerspective(idea) {
  const profile = profiles[selectedProfile];
  const pane = byId('perspective-data');
  pane.replaceChildren(el('p', 'overline', profile.detail), el('h2', '', profile.file), entryList(sections(idea, selectedProfile)));
}
function documentsPanel(entries, heading = 'Livrables approuvés') {
  const panel=el('section','data-panel document-panel');
  panel.append(el('h2','',heading));
  if (!entries.length) {
    panel.append(el('p','message',publicationError?'La bibliothèque n’a pas pu être chargée.':'Aucun document approuvé disponible.'));
    return panel;
  }
  const list=el('ul','document-list');
  for (const doc of entries) {
    const row=el('li','document-row');
    const detail=el('div','document-detail');
    const idea=ideas.find(i=>i.id===doc.ideaId);
    detail.append(el('strong','',doc.title),el('small','',doc.category+' · '+doc.format.toUpperCase()+' · v'+doc.version+' · '+Math.ceil(doc.bytes/1024)+' Ko'));
    if(idea) detail.append(link('#idee/'+idea.id,idea.title));
    const anchor=link(doc.path,'Télécharger','button button-outline');
    anchor.download='';
    row.append(detail,anchor);list.append(row);
  }
  panel.append(list);return panel;
}
function renderLibrary() {
  const q=normaliser(byId('library-search').value).trim();
  const format=byId('library-format').value;
  const entries=publications.filter(d=>(!format||d.format===format)&&normaliser([d.title,d.category,ideas.find(i=>i.id===d.ideaId)?.title??''].join(' ')).includes(q));
  byId('library-count').textContent=entries.length+(entries.length===1?' document':' documents');
  byId('library-documents').replaceChildren(documentsPanel(entries));
}
byId('library-search').addEventListener('input',renderLibrary);
byId('library-format').addEventListener('change',renderLibrary);

function renderIdea(idea) {
  const view = byId('idea-view');
  const back = link('#catalogue', 'Retour au catalogue', 'back-link');
  const header = el('header', 'inside-header idea-header theme-' + idea.theme);
  const meta = el('div', 'detail-meta');
  meta.append(themeMark(idea), el('p', 'overline', themes[idea.theme].label + ' · ' + territories[idea.territory]));
  const title = el('h1', '', idea.title);
  title.tabIndex = -1;
  const tags = el('div', 'tag-row');
  tags.append(badge(stages[idea.stage], 'stage-' + idea.stage), badge(forms[idea.form]));
  const actions = el('div', 'detail-actions');
  const download = iconButton('Télécharger la fiche active', 'download', 'button button-outline');
  download.append(el('span', '', 'Télécharger'));
  download.addEventListener('click', () => downloadText(idea.id + '-' + selectedProfile + '.md', dossier(idea)));
  const print = iconButton('Imprimer la fiche active', 'print', 'icon-button');
  print.addEventListener('click', () => window.print());
  actions.append(download, print, favoriteButton(idea));
  header.append(meta, title, el('p', '', idea.summary), tags, actions);
  const label = el('h2', '', 'Choisir une lecture');
  label.id = 'detail-profiles-label';
  const picker = el('div', 'profiles');
  picker.id = 'detail-profiles';
  picker.setAttribute('role', 'group');
  picker.setAttribute('aria-labelledby', label.id);
  const panel = el('section', 'profile-panel detail-picker');
  panel.append(label, picker);
  createProfilePicker(picker);
  const body = el('div', 'detail-columns');
  const perspective = el('article', 'data-panel');
  perspective.id = 'perspective-data';
  perspective.setAttribute('aria-live', 'polite');
  const aside = el('aside', 'data-panel provenance');
  aside.append(el('p', 'overline', 'Transparence'), el('h2', '', 'Sources et liens'), el('p', '', sourceText(idea)));
  if (idea.sources.length) {
    const references = el('ul', 'source-list');
    for (const source of idea.sources) {
      const item = el('li');
      const reference = link(source.url, source.title);
      reference.target = '_blank';
      reference.rel = 'noopener noreferrer';
      const date = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(source.captured));
      item.append(reference, el('small', '', 'Capture archivée le ' + date));
      references.append(item);
    }
    aside.append(references);
  }
  const related = ideas.filter(candidate => idea.related.includes(candidate.id) || candidate.related.includes(idea.id));
  if (related.length) {
    const list = el('ul', 'source-list');
    for (const item of related) {
      const row = el('li');
      row.append(link('#idee/' + item.id, item.title));
      list.append(row);
    }
    aside.append(el('h3', '', 'Idées liées'), list);
  }
  body.append(perspective, aside);
  view.replaceChildren(back, header, panel, body);
  if (idea.review) {
    const results = el('article', 'data-panel');
    results.append(el('h2', '', 'Suivi de terrain'), entryList(reviewItems(idea.review)));
    const references = el('ul', 'source-list');
    for (const item of idea.review.evidence) {
      const row = el('li');
      row.append(link(item.url, item.title), el('small', '', item.date));
      references.append(row);
    }
    results.append(references);
    view.append(results);
  }
  view.append(documentsPanel(publications.filter(d=>d.ideaId===idea.id)));
  renderPerspective(idea);
}

function downloadText(name, content) {
  const url = URL.createObjectURL(new Blob([content], { type: 'text/markdown;charset=utf-8' }));
  const a = link(url, '');
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function dossier(idea) {
  const stage = 'Maturité — ' + stages[idea.stage];
  const content = sections(idea, selectedProfile).map(([title, body]) => '## ' + title + '\n\n' + body).join('\n\n');
  const sources = idea.sources.map(source => '- ' + source.title + ' — ' + source.url + ' (capture du ' + source.captured + ')').join('\n');
  const review = idea.review ? ['## Suivi de terrain', ...reviewItems(idea.review).map(([label, body]) => '**' + label + '** — ' + body),
    ...idea.review.evidence.map(item => '- ' + item.title + ' — ' + item.url + ' (' + item.date + ')')] : [];
  return ['# ' + idea.title, profiles[selectedProfile].file, stage, idea.summary, content, ...review, '## Sources', sourceText(idea), sources].join('\n\n');
}

const views = { home: byId('home-view'), idea: byId('idea-view'), atelier: byId('atelier-view'), methode: byId('methode-view'), bibliotheque: byId('library-view') };
function route(moveFocus = true) {
  const hash = location.hash.slice(1);
  const ideaId = hash.startsWith('idee/') ? hash.slice(5) : '';
  currentRoute = ideaId ? 'idea' : ['atelier','methode','bibliotheque'].includes(hash) ? hash : 'home';
  for (const [key, view] of Object.entries(views)) view.hidden = key !== currentRoute;
  for (const item of document.querySelectorAll('nav a')) {
    const current = item.hash === (currentRoute === 'home' || currentRoute === 'idea' ? '#catalogue' : '#' + currentRoute);
    if (current) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  }
  if(currentRoute==='bibliotheque') renderLibrary();
  activeIdea = ideaId ? ideas.find(idea => idea.id === ideaId) : null;
  if (activeIdea) renderIdea(activeIdea);
  else if (ideaId) {
    history.replaceState(null, '', '#catalogue');
    route(moveFocus);
    return;
  }
  document.title = activeIdea ? activeIdea.title + ' · Atlas des idées' : 'Atlas des idées · IDÉE-LAB';
  if (hash === 'catalogue') {
    const target = cardOrigin && previousCard ? byId(previousCard) : byId('catalogue');
    if (moveFocus || !cardOrigin) target?.focus();
    target?.scrollIntoView({ block: 'nearest' });
    cardOrigin = false;
  } else if (hash !== 'contenu') {
    window.scrollTo(0, 0);
    if (moveFocus && currentRoute !== 'home') views[currentRoute].querySelector('h1')?.focus({ preventScroll: true });
  }
}
window.addEventListener('hashchange', () => route());
document.querySelector('nav a[href="#catalogue"]').addEventListener('click', () => {
  if (favoriteView) { favoriteView = false; refreshCatalogue(); }
  cardOrigin = false;
});

let workshopRoutes = [];
byId('atelier-form').addEventListener('submit', event => {
  event.preventDefault();
  try {
    const context = Object.fromEntries(new FormData(event.currentTarget));
    workshopRoutes = atelier(context);
    const cards = workshopRoutes.map(option => {
      const card = el('article', 'idea-card workshop-card');
      card.append(badge(option.channel), el('h3', '', option.title), el('p', '', option.hypothesis),
        entryList([['Premier test', option.experiment], ['Indicateur à vérifier', option.indicator]]));
      return card;
    });
    byId('atelier-context').textContent = context.besoin.trim() + ' · ' + context.territoire.trim() + ' · ' + context.acteurs.trim();
    byId('atelier-cards').replaceChildren(...cards);
    byId('atelier-results').hidden = false;
    byId('atelier-feedback').textContent = '';
    byId('atelier-result-title').focus();
  } catch (error) {
    byId('atelier-results').hidden = true;
    byId('atelier-feedback').textContent = error.message;
  }
});
byId('atelier-download').addEventListener('click', () => {
  const [context] = workshopRoutes;
  if (!context) return;
  const intro = ['# Canevas IDÉE-LAB', 'Besoin — ' + context.need, 'Territoire — ' + context.place, 'Acteurs à rencontrer — ' + context.people];
  if (context.theme) intro.push('Thème — ' + context.theme);
  const options = workshopRoutes.map(item => ['## ' + item.title, item.hypothesis, 'Essai — ' + item.experiment, 'Mesure — ' + item.indicator].join('\n\n'));
  downloadText('canevas-atlas-des-idees.md', [...intro, ...options, '## Décision', 'Référence de départ, responsable, risques, seuil de poursuite et règle d’arrêt à convenir avant tout essai.'].join('\n\n'));
});

updateFavoriteBar();
if (['#atelier','#methode','#bibliotheque'].includes(location.hash)) route(false);
try {
  const response = await fetch('data/catalogue.json', { cache: 'no-store' });
  if (!response.ok) throw new Error('Catalogue indisponible');
  ideas = await response.json();
  try {
    const docs = await fetch('data/publications.json',{cache:'no-store'});
    if(!docs.ok) throw new Error('Bibliothèque indisponible');
    publications = publicDocuments(await docs.json(),ideas);
  } catch { publicationError=true; publications=[]; }
  renderLibrary();
  const validIds = new Set(ideas.map(idea => idea.id));
  for (const id of favorites) if (!validIds.has(id)) favorites.delete(id);
  storage('favoris', [...favorites]);
  updateFavoriteBar();
  ideas.sort((a, b) => a.title.localeCompare(b.title, 'fr'));
  renderCatalogue();
  route(false);
} catch {
  byId('load-error').hidden = false;
  if (location.hash.startsWith('#idee/')) location.hash = 'catalogue';
}
