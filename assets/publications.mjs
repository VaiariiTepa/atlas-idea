// Public metadata only. No URLs to private files, no executable HTML.
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const version = /^\d+\.\d+\.\d+$/;
const formats = new Set(['pdf','xlsx','pptx','svg','png','json','csv','zip','md','docx']);
const text = v => typeof v === 'string' && v.trim().length > 0;
export function validPublication(entry) {
  if (!entry || !slug.test(entry.ideaId??'') || !version.test(entry.version??'') ||
      !/^L(?:0[1-9]|[12][0-9]|30)$/.test(entry.category??'') ||
      !text(entry.title) || !formats.has(entry.format) || entry.approved!==true ||
      !Number.isSafeInteger(entry.bytes) || entry.bytes<1 || !/^[a-f0-9]{64}$/.test(entry.sha256??'')) return false;
  // Fixed same-origin directory, no traversal, percent encoding, query, or fragment.
  const parts=typeof entry.path==='string'?entry.path.split('/'):[];
  return parts.length===4 && parts[0]==='publications' && parts[1]===entry.ideaId &&
    parts[2]===entry.version && /^[a-zA-Z0-9][a-zA-Z0-9_-]*\.[a-z0-9]+$/.test(parts[3]) &&
    parts[3].endsWith('.'+entry.format);
}
export function publicDocuments(index, ideas) {
  if (!Array.isArray(index) || !Array.isArray(ideas)) return [];
  const allowed=new Set(ideas.map(i=>i.id));
  const seen=new Set();
  return index.filter(x=> {
    if (!validPublication(x)||!allowed.has(x.ideaId)||seen.has(x.path)) return false;
    seen.add(x.path);return true;
  });
}
