const text = x => typeof x === 'string' && x.trim().length > 0;
const date = x => typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x) && Number.isFinite(Date.parse(x)) && new Date(x).toISOString().slice(0,10) === x;
export function canonicalUrl(value) {
  const u = new URL(value);
  if (u.protocol !== 'https:' || u.username || u.password || u.port) throw Error('URL HTTPS publique requise');
  u.hash = '';
  for (const k of [...u.searchParams.keys()]) if (/^utm_|^(fbclid|gclid)$/i.test(k)) u.searchParams.delete(k);
  u.searchParams.sort();
  return u.href;
}
export function validateEvidence(claims, sources, {fixture=false}={}) {
  const errors=[], ids=new Set(), urls=new Set(), evidence=new Map(), claimIds=new Set();
  if (!Array.isArray(claims) || !Array.isArray(sources)) return ['registry format'];
  for (const c of claims) { if (!c || !text(c.id) || claimIds.has(c.id)) return ['claim id']; claimIds.add(c.id); }
  for (const s of sources) {
    if (!s || !text(s.id) || ids.has(s.id)) return ['source id']; ids.add(s.id);
    try { const key=canonicalUrl(s.url); if (urls.has(key)) errors.push('duplicate url'); urls.add(key); } catch { errors.push('url'); }
    if (![s.publisher,s.title,s.locator,s.excerpt,s.limitations,s.claim_supported].every(text) || !/^sha256:[a-f0-9]{64}$/.test(s.content_hash??'') || !date(s.captured_at) || (s.published_at!=null && !date(s.published_at)) || s.consulted!==true || (!fixture && s.synthetic===true)) errors.push('source metadata');
    if (!Array.isArray(s.supports_fields) || !s.supports_fields.length || s.supports_fields.some(id=>!claimIds.has(id))) errors.push('supports fields');
    evidence.set(s.id,s);
  }
  for (const c of claims) {
    if (!text(c.statement) || !['fact','hypothesis','estimate','decision','result'].includes(c.kind) || !Array.isArray(c.field_evidence) || !text(c.limitations)) { errors.push('claim format'); continue; }
    if (['fact','result'].includes(c.kind) && !c.field_evidence.length) errors.push('unproved fact');
    for (const id of c.field_evidence) if (!Array.isArray(evidence.get(id)?.supports_fields) || !evidence.get(id).supports_fields.includes(c.id)) errors.push('evidence mismatch');
  }
  for (const s of sources) if (Array.isArray(s.supports_fields)) for (const id of s.supports_fields) if (!Array.isArray(claims.find(c=>c.id===id)?.field_evidence) || !claims.find(c=>c.id===id).field_evidence.includes(s.id)) errors.push('reverse mismatch');
  return errors;
}
