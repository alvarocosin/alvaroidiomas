export const clave = 'alvaro:frances:v1';
export const vacio = () => ({version: 1, cards: {}, results: {}, dialogues: [], personal: [], slow: false});
const minutos = [10, 1440, 4320, 10080, 20160, 43200, 86400, 129600];

export function valorar(anterior, rating, now = Date.now()) {
  const {level = 0, hits = 0, errors = 0} = anterior || {};
  const nextLevel = Math.min(minutos.length - 1, {
    mal: 0, dificil: Math.max(0, level - 1), bien: level + 1, facil: level + 2, aprendida: 7
  }[rating]);
  return {
    rating, level: nextLevel, last: now, next: now + minutos[nextLevel] * 60000,
    hits: hits + Number(rating !== 'mal'), errors: errors + Number(rating === 'mal')
  };
}

export function validar(p, data) {
  function check(condition) {
    if (!condition) throw new Error('Copia de francés incompleta o incompatible.');
  }
  const count = v => Number.isSafeInteger(v) && v >= 0;
  const dict = v => v && typeof v === 'object' && !Array.isArray(v);
  check(p?.version === 1 && dict(p.cards) && dict(p.results) && typeof p.slow === 'boolean');
  check(Array.isArray(p.personal) && Array.isArray(p.dialogues));
  const ids = new Set(data.flashcards.map(c => c.id));
  for (const c of p.personal) {
    check(typeof c.id === 'string' && /^mi_[a-z0-9-]+$/.test(c.id) && !ids.has(c.id));
    check([c.fr,c.es,c.example,c.exampleEs].every(s => typeof s === 'string' && s.length <= 500));
    check(c.fr.trim() && c.es.trim());
    ids.add(c.id);
  }
  for (const [id,c] of Object.entries(p.cards)) {
    check(ids.has(id) && count(c.level) && c.level < minutos.length && count(c.hits) && count(c.errors));
    check(count(c.next) && count(c.last) && c.next > c.last && c.next <= 8640000000000000);
    check(['mal','dificil','bien','facil','aprendida'].includes(c.rating));
  }
  for (const [id,r] of Object.entries(p.results)) {
    check(data.test.some(q => q.id === id) && count(r.hits) && count(r.errors) && typeof r.failed === 'boolean');
  }
  check(new Set(p.dialogues).size === p.dialogues.length && p.dialogues.every(n => data.dialogos.some(d => d.lesson === n)));
  return p;
}
