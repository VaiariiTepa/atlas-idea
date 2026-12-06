import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { themes, forms, territories, stages, profiles } from '../assets/catalogue.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const input = join(root, 'content', 'portefeuille.txt');
const registry = join(root, 'content', 'provenance.json');
const output = join(root, 'data', 'catalogue.json');
const supplemental = file => readJson(join(root, 'content', file));

const readJson = async (file) => JSON.parse((await readFile(file, 'utf8')).replace(/^\uFEFF/, ''));
const args = process.argv.slice(2);
if (args.some(arg => arg !== '--check')) throw new Error('Argument inconnu.');
const [raw, provenance, readings, reviews] = await Promise.all([readFile(input, 'utf8'), readJson(registry), supplemental('lectures.json'), supplemental('revues.json')]);
if (raw.trim()) throw new Error('Publication verrouillée : autorisation du pilote requise.');
const hasText = value => typeof value === 'string' && value.trim().length > 0;
const isDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
const isPublicUrl = value => {
  if (typeof value !== 'string') return false;
  try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password && !url.port; }
  catch { return false; }
};
const seen = new Set();
const ideas = (raw.trim() ? raw.trim().split(/\r?\n/) : []).map((line, index) => {
  const fields = line.split('|').map(part => part.trim());
  const [id, theme, form, territory, title, summary, experiment, indicator, risk, actors, economics, approvedStage] = fields;
  if (![11, 12].includes(fields.length) || fields.some(part => !part) || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
    throw new Error('Fiche incomplète ou identifiant invalide, ligne ' + (index + 1));
  }
  if (seen.has(id) || !Object.hasOwn(themes, theme) || !Object.hasOwn(forms, form) || !Object.hasOwn(territories, territory)) {
    throw new Error('Identifiant en double ou catégorie inconnue : ' + id);
  }
  seen.add(id);
  const inherited = Object.hasOwn(provenance, id) ? provenance[id] : null;
  const stage = approvedStage || 'explore';
  if (!Object.hasOwn(stages, stage)) throw new Error('Maturité de publication inconnue : ' + id);
  const reading = Object.hasOwn(readings, id) ? readings[id] : {};
  for (const [name, content] of Object.entries(reading)) {
    if (!Object.hasOwn(profiles, name) || !Array.isArray(content) || content.length !== 2 || !content.every(hasText)) {
      throw new Error('Lecture complémentaire mal formée : ' + id + ' / ' + name);
    }
  }
  return { id, theme, form, territory, stage, reading, origin: 'new', title, summary, experiment, indicator, risk, actors, economics,
    related: [...new Set([inherited?.related, ...(inherited?.links ?? [])].filter(Boolean))], sources: inherited?.sources ?? [] };
});
for (const id of Object.keys(provenance)) {
  if (!seen.has(id)) throw new Error('Source sans fiche : ' + id);
}
for (const id of [...Object.keys(readings), ...Object.keys(reviews)]) {
  if (!seen.has(id)) throw new Error('Complément sans fiche : ' + id);
}
for (const idea of ideas) {
  if (idea.related.some(id => !seen.has(id) || id === idea.id)) {
    throw new Error('Relation invalide : ' + idea.id);
  }
  const review = Object.hasOwn(reviews, idea.id) ? reviews[idea.id] : null;
  const needsReview = ['field', 'measured'].includes(idea.stage);
  if ((needsReview && !review) || (review && !needsReview)) throw new Error('Stade de terrain et revue doivent correspondre : ' + idea.id);
  if (review) {
    const keys = ['owner', 'reviewer', 'baseline', 'threshold', 'stopRule'];
    if (!keys.every(key => hasText(review[key])) || !isDate(review.start) || !isDate(review.reviewedOn) ||
        !Array.isArray(review.evidence) || !review.evidence.length ||
        review.evidence.some(source => !hasText(source.title) || !isPublicUrl(source.url) || !isDate(source.date))) {
      throw new Error('Revue de terrain incomplète : ' + idea.id);
    }
    const results = ['outcome', 'limitations', 'decision'];
    if (idea.stage === 'measured' && (!results.every(key => hasText(review[key])) || !isDate(review.measurementDate))) {
      throw new Error('Résultats, limites, date et décision requis : ' + idea.id);
    }
    idea.review = Object.fromEntries([...keys, 'start', 'reviewedOn', 'measurementDate', ...results].filter(key => hasText(review[key])).map(key => [key, review[key]]));
    idea.review.evidence = review.evidence.map(({ title, url, date }) => ({ title, url, date }));
  }
  if (idea.sources.some(source => !isPublicUrl(source.url) || !source.title || !/^\d{4}-\d\d-\d\d$/.test(source.captured))) {
    throw new Error('Source publique mal formée : ' + idea.id);
  }
}
const view = JSON.stringify(ideas, null, 2) + '\n';
if (args.includes('--check')) {
  if (await readFile(output, 'utf8') !== view) throw new Error('Le catalogue publié est obsolète. Exécutez node scripts/publier.mjs.');
} else {
  await writeFile(output, view);
}
console.log(ideas.length + ' fiches conformes.');
