import { strict as assert } from 'node:assert';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { atelier, normaliser, profiles, sections, stages } from '../assets/catalogue.mjs';

const ideas = JSON.parse(await readFile(new URL('../data/catalogue.json', import.meta.url), 'utf8'));

test('le catalogue conserve toutes les idées reprises et les relations sont valides', () => {
  const ids = new Set(ideas.map(idea => idea.id));
  assert.equal(ids.size, ideas.length);
  assert.equal(ideas.filter(idea => idea.origin === 'archive').length, 49);
  assert.ok(ideas.filter(idea => idea.origin === 'new').length >= 6);
  assert.ok(ideas.some(idea => idea.related.length > 1));
  for (const idea of ideas) {
    assert.ok(idea.related.every(id => id !== idea.id && ids.has(id)));
    assert.ok(Object.hasOwn(stages, idea.stage));
    assert.ok(idea.sources.every(source => new URL(source.url).protocol === 'https:'));
  }
});

test('chaque fiche fournit quatre lectures adaptées', () => {
  for (const idea of ideas) {
    const readings = Object.keys(profiles).map(profile => sections(idea, profile));
    assert.equal(new Set(readings.map(reading => JSON.stringify(reading))).size, 4);
    for (const reading of readings) assert.ok(reading.every(([title, content]) => title && content));
    if (['field', 'measured'].includes(idea.stage)) assert.ok(idea.review.evidence.length);
  }
});

test('les axes de l’atelier gardent le contexte et un indicateur utilisable', () => {
  assert.throws(() => atelier({ besoin: '   ', territoire: 'Paea', acteurs: 'Habitants', indicateur: '' }));
  const input = { besoin: ' Accès aux outils ', territoire: 'Paea', acteurs: 'Habitants', indicateur: '' };
  const routes = atelier(input);
  assert.equal(routes.length, 4);
  assert.equal(new Set(routes.map(route => route.channel)).size, 4);
  assert.ok(routes.every(route => route.need === 'Accès aux outils' && route.place === 'Paea' && route.people === 'Habitants' && route.indicator));
  assert.ok(atelier({ ...input, indicateur: 'Prêts par personne' }).every(route => route.indicator === 'Prêts par personne'));
  const forWater = atelier({ ...input, theme: 'water' });
  assert.ok(forWater.every(route => route.theme === 'Eau'));
  assert.notDeepEqual(forWater.map(route => route.title), routes.map(route => route.title));
  assert.equal(normaliser('Énergie à Tahiti'), 'energie a tahiti');
});
