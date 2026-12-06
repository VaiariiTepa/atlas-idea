const text = x => typeof x === 'string' && x.trim().length > 0;
export function validateGermination(d) {
  const errors=[];
  if (!d || !text(d.need) || !text(d.territory) || !Array.isArray(d.audiences) || !d.audiences.length || !d.audiences.every(text)) return ['context'];
  if (!Array.isArray(d.options) || d.options.length<3) return ['alternatives'];
  const ids=new Set(), mechanisms=new Set();
  for (const o of d.options) {
    if (!o || !text(o.id) || ids.has(o.id) || !text(o.mechanism) || mechanisms.has(o.mechanism) || !text(o.description) || !text(o.tradeoff) || !['baseline','selected','rejected','deferred'].includes(o.decision)) return ['option'];
    ids.add(o.id); mechanisms.add(o.mechanism);
  }
  if (d.options.filter(o=>o.decision==='baseline').length!==1 || d.options.filter(o=>o.decision==='selected').length!==1) errors.push('baseline/selection');
  if (![d.studies?.selectionRationale,d.studies?.existingSolutions,d.studies?.differentiation,d.studies?.counterargument].every(text)) errors.push('study');
  if (!Array.isArray(d.relations)) return [...errors,'relation'];
  for (const r of d.relations) if (!r || !text(r.target) || r.target===d.id || !['parent','complement','dependency','alternative','incompatible'].includes(r.type) || !text(r.reason)) errors.push('relation');
  return errors;
}
