import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));
test('contract coverage and blocked acyclic workflow',async()=>{
 const c=await read('referentiel/contrat-livrables.json'), p=await read('workflows/production.json'), m=await read('templates/manifeste.json');
 assert.equal(c.categories.length,30);assert.equal(new Set(c.categories.map(x=>x.id)).size,30);
 assert.equal(c.publication_locked,true);assert.equal(p.enabled,false);assert.equal(m.publication_authorized,false);
 const seen=new Set(),assigned=[];
 for(const t of p.tasks){assert.ok(!seen.has(t.id));assert.ok(t.dependsOn.every(id=>seen.has(id)));seen.add(t.id);assert.equal(t.status,'blocked');await access(new URL('../agents/'+t.role+'.md',import.meta.url));for(const id of t.outputs){assert.ok(c.categories.some(x=>x.id===id&&x.role===t.role));assigned.push(id)}}
 assert.deepEqual(assigned.sort(),c.categories.map(x=>x.id).sort());assert.deepEqual(m.deliverables.map(x=>x.id).sort(),assigned);
});
test('no public ideas or private registries populated',async()=>{assert.deepEqual(await read('data/catalogue.json'),[]);assert.equal((await readFile(new URL('../content/portefeuille.txt',import.meta.url),'utf8')).trim(),'');for(const p of ['provenance','lectures','revues'])assert.deepEqual(await read('content/'+p+'.json'),{})});
