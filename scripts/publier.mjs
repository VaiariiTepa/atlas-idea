import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { themes, forms, territories, stages, profiles } from '../assets/catalogue.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const input = join(root, 'content', 'portefeuille.txt');
const registry = join(root, 'content', 'provenance.json');
const output = join(root, 'data', 'catalogue.json');
const supplemental = file => readJson(join(root, 'content', file));

const readJson = async (file) => JSON.parse((await readFile(file, 'utf8')).replace(/^\uFEFF/, ''));
const primaryDomains = ['service-public.pf', 'gouv.fr', 'ispf.pf', 'ifremer.fr', 'ird.fr', 'ademe.fr', 'spc.int', 'sopac.org', 'iea.org', 'who.int', 'meteofrance.fr', 'cerema.fr', 'legifrance.gouv.fr', 'assemblee.pf', 'iser.pf', 'ccomptes.fr', 'chpf.pf'];
const publicSource = (entry) => {
  if (entry.http_status !== 200 || !entry.title || !entry.captured_at || !entry.content_hash?.startsWith('sha256:')) return null;
  try {
    const url = new URL(entry.final_url || entry.canonical_url || entry.url);
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
    if (!primaryDomains.some(domain => url.hostname === domain || url.hostname.endsWith('.' + domain))) return null;
    if (url.search || url.pathname === '/') return null;
    return { title: entry.title.trim().slice(0, 160), url: url.origin + url.pathname, captured: entry.captured_at.slice(0, 10) };
  } catch { return null; }
};

async function importProvenance(oldRoot) {
  const index = {};
  for (const group of ['mother-ideas', 'child-ideas', 'grandchild-ideas']) {
    const base = join(oldRoot, 'work-depot', group);
    for (const item of await readdir(base, { withFileTypes: true })) {
      if (!item.isDirectory()) continue;
      if (Object.hasOwn(index, item.name)) throw new Error('Identifiant d’origine en double ' + item.name);
      const folder = join(base, item.name);
      const status = await readJson(join(folder, 'status.json'));
      const readOptional = async (file) => {
        try { return await readJson(join(folder, file)); }
        catch (error) { if (error.code === 'ENOENT') return {}; throw error; }
      };
      const context = await readOptional('input_context.json');
      const task = await readOptional('task.json');
      const research = await readOptional(join('evidence', 'web_research.json'));
      const sources = (research.sources ?? []).map(publicSource).filter(Boolean);
      index[item.name] = {
        origin: 'archive',
        previousStage: status.current_status,
        related: task.parent_slug || context.parent_slug || research.inheritance?.parent_slug || null,
        sources: [...new Map(sources.map(source => [source.url, source])).values()].slice(0, 4)
      };
    }
  }
  return index;
}

const args = process.argv.slice(2);
const importIndex = args.indexOf('--import-provenance');
if (importIndex !== -1) {
  if (!args[importIndex + 1]) throw new Error('Indiquez le dossier de la version précédente.');
  const index = await importProvenance(resolve(args[importIndex + 1]));
  await writeFile(registry, JSON.stringify(index, null, 2) + '\n');
}

const [raw, provenance, readings, reviews] = await Promise.all([readFile(input, 'utf8'), readJson(registry), supplemental('lectures.json'), supplemental('revues.json')]);
const hasText = value => typeof value === 'string' && value.trim().length > 0;
const isDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
const isPublicUrl = value => {
  if (typeof value !== 'string') return false;
  try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password && !url.port; }
  catch { return false; }
};
const seen = new Set();
const ideas = raw.trim().split(/\r?\n/).map((line, index) => {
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
  const stage = approvedStage || (inherited?.previousStage === 'NEEDS_REWORK' ? 'review' :
    inherited?.previousStage === 'INTEGRATED' ? 'framed' : 'explore');
  if (!Object.hasOwn(stages, stage)) throw new Error('Maturité de publication inconnue : ' + id);
  const reading = Object.hasOwn(readings, id) ? readings[id] : {};
  for (const [name, content] of Object.entries(reading)) {
    if (!Object.hasOwn(profiles, name) || !Array.isArray(content) || content.length !== 2 || !content.every(hasText)) {
      throw new Error('Lecture complémentaire mal formée : ' + id + ' / ' + name);
    }
  }
  return { id, theme, form, territory, stage, reading, origin: inherited?.origin ?? (inherited?.previousStage ? 'archive' : 'new'), title, summary, experiment, indicator, risk, actors, economics,
    related: [...new Set([inherited?.related, ...(inherited?.links ?? [])].filter(Boolean))], sources: inherited?.sources ?? [] };
});
for (const id of Object.keys(provenance)) {
  if (!seen.has(id)) throw new Error('Idée historique absente du portefeuille : ' + id);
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
console.log(ideas.length + ' fiches conformes, dont ' + ideas.filter(idea => idea.origin === 'archive').length + ' reprises.');
