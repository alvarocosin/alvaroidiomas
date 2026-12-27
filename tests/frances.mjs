// Desde la raíz del proyecto con Node 22 o posterior: node tests/frances.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { validar, valorar, vacio } from '../progreso-fr.js';

const data = runInNewContext(readFileSync('data/frances.js','utf8') + '\nDATA');
const { flashcards, test, dialogos, lecciones } = data;
function unique(values) {
  const keys = values.map(v => v.trim().normalize('NFC').toLowerCase());
  assert.equal(new Set(keys).size,keys.length,keys.find((v,i)=>keys.indexOf(v)!==i));
}
function filled(...values) {
  for (const v of values) assert.ok(typeof v === 'string' && v.trim());
}
assert.equal(lecciones.length,25);
assert.equal(flashcards.length,500);
assert.equal(test.length,250);
assert.equal(dialogos.length,25);
unique(lecciones);
for (const key of ['id','fr','es','example']) unique(flashcards.map(c=>c[key]));
unique(test.map(q=>q.id));
unique(test.map(q=>q.pregunta));
unique(dialogos.map(d=>d.titulo));
for (const c of flashcards) {
  assert.match(c.id,/^fr_\d+$/);
  filled(c.fr,c.es,c.type,c.example,c.exampleEs,c.source);
  if (c.type === 'sustantivo') {
    assert.match(c.gender,/^(masculino|femenino)$/);
    assert.match(c.fr,c.gender==='masculino' ? /^(le |les |l')/ : /^(la |les |l')/);
  } else assert.equal(c.gender,null);
}
for (const [i,title] of lecciones.entries()) {
  const inLesson = item => item.lesson === i+1;
  const cards = flashcards.filter(inLesson);
  const qs = test.filter(inLesson);
  const scenes = dialogos.filter(inLesson);
  filled(title);
  assert.equal(cards.length,20);
  assert.equal(qs.length,10);
  assert.equal(scenes.length,1);
  assert.ok(qs.some(q=>q.audio));
  for (const q of qs) {
    filled(q.pregunta,q.explicacion,...q.opciones);
    assert.equal(q.opciones.length,4);
    unique(q.opciones);
    assert.ok(Number.isInteger(q.correcta) && q.correcta >= 0 && q.correcta < 4);
    const card = cards.find(c=>c.id === q.id);
    if (card) {
      const gap = q.pregunta.includes('___');
      const reverse = gap || q.pregunta.startsWith('¿Cómo');
      assert.equal(q.opciones[q.correcta], reverse ? card.fr : card.es);
      if (gap) {
        const complete = q.pregunta.replace('___',card.fr).toLowerCase();
        assert.equal(complete,('Completa · ' + card.example + ' · ' + card.exampleEs).toLowerCase());
      } else assert.ok(q.pregunta.includes(reverse ? card.es : card.fr));
      if (q.audio) assert.equal(q.audio,card.fr);
    } else assert.match(q.id,/^gram_/);
  }
  const scene = scenes[0];
  filled(scene.titulo,scene.contexto,...scene.speakers);
  unique(scene.speakers);
  assert.ok(scene.lineas.length>=8 && scene.lineas.length<=14);
  for (const l of scene.lineas) {
    filled(l.texto,l.traduccion);
    assert.ok(scene.speakers.includes(l.hablante));
  }
}
// Soluciones de gramática revisadas por separado, en orden de lección.
const answers = "vas pour sommes avez la habite comprends Qui reste plus l' est les connais la ouvre bois du se finissons au tournez descendons en l' achète belle nouvel de vois au sentez répondre apprenons du lisez pleut la fière rions sous chez parce_que jamais préfère plaît en vaut réserverais Puis-je".split(' ');
test.filter(q=>q.id.startsWith('gram_')).forEach((q,i)=>assert.equal(q.opciones[q.correcta],answers[i].replace('_',' ')));

const p = vacio();
const now = Date.now();
let card = valorar(undefined,'mal',now);
assert.equal(card.next-now,600000);
for (const days of [1,3,7,14,30,60,90,90]) {
  card = valorar(card,'bien',card.next);
  assert.equal(card.next-card.last,days*86400000);
}
assert.equal(card.hits,8);
assert.equal(card.errors,1);
assert.equal(valorar(card,'dificil').level,6);
assert.equal(valorar(card,'mal').level,0);
assert.equal(valorar(null,'facil').level,2);
assert.equal(valorar(null,'aprendida').level,7);
p.cards.fr_001 = card;
p.personal.push({id:'mi_1',fr:'test',es:'prueba',example:'',exampleEs:''});
p.cards.mi_1 = valorar(null,'bien');
p.dialogues.push(1);
p.results.fr_001 = {hits:1,errors:2,failed:false};
assert.deepEqual(validar(JSON.parse(JSON.stringify(p)),data),p);
for (const bad of [{version:0},{personal:[]},{dialogues:[26]},{cards:{fr_001:{...card,level:10}}},{results:{unknown:{}}}]) {
  assert.throws(()=>validar({...p,...bad},data));
}
console.log('Francés OK · 500 tarjetas, 25 lecciones, 250 preguntas, 25 diálogos, intervalos y copias.');
