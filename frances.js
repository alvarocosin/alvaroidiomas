import {clave, vacio, valorar, validar} from './progreso-fr.js';

const page = document.querySelector('.page');
const params = new URLSearchParams(location.search);
const menuURL = 'menu.html?idioma=frances';
const deckURL = 'flashcards.html?idioma=frances';
const synth = window.speechSynthesis;
let p = vacio();
const warning = node('p', '', 'notice');
const audioInfo = node('p', '', 'notice');
let main, speed;
let onStudyKey;
let storageBlocked = false;

function node(tag, text = '', cls = '') {
  const e = document.createElement(tag);
  e.className = cls;
  e.textContent = text;
  return e;
}
function button(label, fn, cls = 'btn') {
  const e = node('button', label, cls);
  e.onclick = fn;
  return e;
}
const primary = (label, fn) => button(label, fn, 'btn btn-accent');
const row = (...children) => {
  const box = node('div', '', 'fr-row');
  box.append(...children);
  return box;
};
function select(label, options, value) {
  const e = node('select');
  e.setAttribute('aria-label', label);
  for (const [id, name] of options) e.add(new Option(name, id));
  if (value !== undefined) e.value = value;
  return e;
}
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}
function save() {
  try {
    if (storageBlocked) throw new Error();
    localStorage.setItem(clave, JSON.stringify(p));
  } catch {
    warning.textContent = 'No se ha podido guardar. Exporta una copia antes de salir.';
    warning.append(exportButton());
  }
}
function exportButton() {
  return button('Exportar JSON', () => {
    const a = node('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(p, null, 2)], {type:'application/json'}));
    a.download = 'frances-' + new Date().toISOString().slice(0,10) + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  });
}
function backup() {
  const file = node('input');
  file.type = 'file';
  file.accept = '.json,application/json';
  file.onchange = async () => {
    try {
      const copy = validar(JSON.parse(await file.files[0].text()), DATA);
      if (!confirm('¿Sustituir el progreso y Mi vocabulario de francés por esta copia?')) return;
      localStorage.setItem(clave, JSON.stringify(copy));
      location.reload();
    } catch {
      alert('No se pudo importar la copia. Comprueba el JSON y el espacio disponible.');
    }
    file.value = '';
  };
  return row(exportButton(), button('Importar JSON', () => file.click()));
}

function voice() {
  if (!window.SpeechSynthesisUtterance) return null;
  const voices = synth?.getVoices() || [];
  return voices.find(v => /^fr[-_]FR$/i.test(v.lang)) || voices.find(v => /^fr([-_]|$)/i.test(v.lang));
}
let playback = 0;
function stop() {
  playback++;
  synth?.cancel();
}
function speak(...lines) {
  stop();
  const token = playback;
  const v = voice();
  if (!v) return;
  let i = 0;
  const next = () => {
    if (token !== playback || i >= lines.length) return;
    const u = new SpeechSynthesisUtterance(lines[i++]);
    u.voice = v;
    u.lang = v.lang;
    u.rate = p.slow ? 0.72 : 1;
    u.onend = next;
    u.onerror = () => {
      if (token === playback) audioInfo.textContent = 'No se ha podido reproducir. Comprueba la voz francesa del dispositivo.';
    };
    synth.speak(u);
  };
  next();
}
function syncVoice() {
  const available = !!voice();
  audioInfo.textContent = available ? '' : 'Audio no disponible. Activa una voz francesa en el dispositivo para escuchar.';
  page.querySelectorAll('.listen').forEach(e => e.disabled = !available);
  page.querySelectorAll('.fallback').forEach(e => e.hidden = available);
}
function listen(label, ...lines) {
  const e = button('▶ ' + label, () => speak(...lines), 'btn listen');
  e.disabled = !voice();
  return e;
}
function screen(title, back, ...children) {
  onStudyKey = null;
  stop();
  const header = node('div', '', 'game-header');
  header.append(node('h1', title));
  main.replaceChildren(row(button(back ? 'Volver' : 'Menú', back || (() => location.href = menuURL), 'back-btn'), speed),
    header, audioInfo, ...children);
  syncVoice();
  window.scrollTo(0,0);
}
const lessons = () => DATA.lecciones.map((name,i) => [i+1, (i+1) + ' · ' + name]);
const due = c => p.cards[c.id]?.next <= Date.now();
const difficult = c => ['mal','dificil'].includes(p.cards[c.id]?.rating);
const learned = c => p.cards[c.id]?.level >= 5;
const studied = c => !!p.cards[c.id];
const all = () => [...DATA.flashcards, ...p.personal];

function menu() {
  const cards = DATA.flashcards;
  const completed = lessons().filter(([n]) => cards.filter(c => c.lesson === n).every(studied)).length;
  const results = Object.values(p.results);
  const hits = results.reduce((sum,r) => sum + r.hits,0);
  const total = results.reduce((sum,r) => sum + r.hits + r.errors,0);
  const pending = all().filter(due).length;
  main.dataset.pending = pending;
  const stats = node('div','','fr-stats');
  for (const [label,value] of [
    ['Estudiadas', cards.filter(studied).length + ' / ' + cards.length],
    ['Aprendidas', cards.filter(learned).length],
    ['Repasos',pending], ['Lecciones',completed + ' / ' + DATA.lecciones.length],
    ['Aciertos',total ? Math.round(hits*100/total) + ' %' : '—'],
    ['Diálogos',p.dialogues.length + ' / ' + DATA.dialogos.length]
  ]) {
    const cell = node('div');
    cell.append(node('strong',value), node('small',label));
    stats.append(cell);
  }
  main.replaceChildren(row(primary('Repaso de hoy · ' + pending, () => location.href = deckURL + '&modo=hoy'),
    button('Mi vocabulario · ' + p.personal.length, () => vocabulary())), stats,
    node('p','Una lección se completa al valorar sus 20 tarjetas. Los repasos incluyen Mi vocabulario.','notice'),
    node('h3','Progreso y vocabulario'),backup());
}
function decks() {
  const direction = select('Dirección', [['fr','Francés → Español'],['es','Español → Francés']]);
  const order = select('Orden',[['seq','En orden'],['random','Aleatorio']]);
  const filter = select('Filtro',[['all','Todas'],['new','Nuevas y vencidas'],['due','Repaso de hoy'],['hard','Difíciles y falladas']]);
  const selected = new Set();
  const list = node('div');
  const start = primary('Practicar todo', () => run(DATA.flashcards.filter(c => !selected.size || selected.has(c.lesson))));
  function run(pool, mode = filter.value) {
    const match = {all:()=>true, new:c=>!studied(c)||due(c), due, hard:difficult}[mode];
    const cards = pool.filter(match);
    if (order.value === 'random') shuffle(cards);
    study(cards, direction.value, pool);
  }
  for (const [id,title] of lessons()) {
    const cards = DATA.flashcards.filter(c => c.lesson === id);
    const label = node('label','','lesson');
    const box = node('input');
    box.type = 'checkbox';
    box.onchange = () => {
      if (box.checked) selected.add(id);
      else selected.delete(id);
      start.textContent = selected.size ? 'Practicar selección · ' + selected.size : 'Practicar todo';
    };
    label.append(box,node('strong', title),node('small',cards.filter(studied).length + '/' + cards.length + ' estudiadas · ' + cards.filter(due).length + ' repasos'));
    list.append(label);
  }
  screen('Flashcards',null,row(direction,order,filter),row(button('Repaso de hoy · ' + all().filter(due).length,()=>run(all(),'due')),
    button('Mi vocabulario',()=>run(p.personal))),node('p','Marca una o varias lecciones. Sin selección practicarás todo el curso.','notice'),list);
  main.append(row(start));
  main.lastChild.classList.add('sticky');
  if (params.get('modo')) {
    const mode = params.get('modo');
    params.delete('modo');
    history.replaceState(null,'',deckURL);
    if (mode === 'hoy') run(all(),'due');
    if (mode === 'personal') run(p.personal);
  }
}

function study(cards, front, pool) {
  let index = 0;
  const size = cards.length;
  const show = () => {
    if (!cards.length) {
      const next = pool.map(c => p.cards[c.id]?.next).filter(Boolean).sort((a,b)=>a-b)[0];
      screen(size ? 'Ronda terminada' : 'No hay tarjetas para este filtro', decks,
        node('p',next ? 'Próximo repaso · ' + new Date(next).toLocaleString('es-ES') : ''),
        row(primary('Ver lecciones',decks),button('Menú',()=>location.href=menuURL)));
      return;
    }
    const c = cards[index];
    const side = front === 'fr' ? 'es' : 'fr';
    const face = button('', flip,'fr-face');
    const controls = row(listen('Palabra',c.fr));
    const details = node('div');
    const ratings = row();
    let open = true;
    function flip() {
      open = !open;
      face.replaceChildren(node('strong',c[front]));
      face.firstChild.lang = front;
      face.setAttribute('aria-expanded', String(open));
      if (open) face.append(node('span',c[side]),node('small',[c.type,c.gender].filter(Boolean).join(' · ')));
      if (open) face.querySelector('span').lang = side;
      face.append(node('small',open ? 'Ocultar traducción' : 'Mostrar traducción'));
      details.hidden = ratings.hidden = !open;
    }
    if (c.example) {
      const example = node('p',c.example);
      example.lang = 'fr';
      details.append(example,listen('Ejemplo',c.example));
    }
    if (c.exampleEs) details.append(node('p',c.exampleEs,'notice'));
    const prev = p.cards[c.id];
    if (prev) details.append(node('p', 'Nivel ' + prev.level + ' · ' + prev.hits + ' aciertos · ' + prev.errors + ' errores · Último repaso ' + new Date(prev.last).toLocaleString('es-ES') + ' · Próximo ' + new Date(prev.next).toLocaleString('es-ES'),'notice'));
    for (const [id,label] of Object.entries({mal:'No la sé',dificil:'Difícil',bien:'Bien',facil:'Fácil',aprendida:'Aprendida'})) {
      const result = valorar(prev,id);
      const days = (result.next-result.last)/86400000;
      const b = button(label,()=>{
        p.cards[c.id] = valorar(prev,id);
        save();
        cards.splice(index,1);
        if (index >= cards.length) index = 0;
        show();
      },'btn ' + id);
      b.append(node('small',days < 1 ? '10 min' : days === 1 ? '1 día' : days + ' días'));
      ratings.append(b);
    }
    const before = button('← Anterior',()=>{index--;show()});
    const after = button('Siguiente →',()=>{index++;show()});
    before.disabled = !index;
    after.disabled = index === cards.length-1;
    flip();
    screen(c.lesson ? c.lesson + ' · ' + DATA.lecciones[c.lesson-1] : 'Mi vocabulario', decks,
      node('p',(index+1) + ' / ' + cards.length + ' · ' + (size-cards.length) + ' valoradas','notice'),
      face,controls,details,ratings,row(before,after));
    onStudyKey = event => {
      if (event.target.closest('select, input') || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowLeft') before.click();
      if (event.key === 'ArrowRight') after.click();
      if (event.key === ' ' && !event.target.closest('button')) {
        event.preventDefault();
        face.click();
      }
    };
  };
  show();
}

function tests() {
  const selector = select('Lección',[[0,'Test general'],...lessons()]);
  const missed = DATA.test.filter(q => p.results[q.id]?.failed);
  const review = button('Repetir falladas · ' + missed.length,()=>quiz(missed));
  review.disabled = !missed.length;
  screen('Test',null,selector,row(primary('Empezar',()=>quiz(DATA.test.filter(q => !+selector.value || q.lesson === +selector.value))),review));
}

function quiz(list) {
  const questions = shuffle([...list]);
  let idx = 0;
  const mistakes = [];
  function next() {
    const q = questions[idx];
    if (!q) {
      screen('Resultado',tests,node('div',(idx-mistakes.length) + ' / ' + idx,'result-score'),
        row(primary('Repetir test',()=>quiz(list)),button('Ver lecciones',tests)));
      if (mistakes.length) main.append(button('Repetir falladas',()=>quiz(mistakes.map(m => m.q))),node('h3','Revisión de errores'));
      for (const {q,choice} of mistakes) {
        main.append(node('p',q.pregunta),node('p','Tu respuesta · ' + q.opciones[choice],'notice'),
          node('p','Solución · ' + q.opciones[q.correcta]),node('p',q.explicacion,'notice'));
      }
      return;
    }
    const options = node('div','','options');
    const prompt = node('p',q.pregunta,'question-text');
    const feedback = node('div','','fr-feedback');
    feedback.setAttribute('aria-live','polite');
    const content = [prompt];
    if (q.audio) {
      prompt.classList.add('fallback');
      content.unshift(row(listen('Escucha y elige el significado',q.audio),button('Ver texto',()=>prompt.hidden=false)));
    }
    for (const i of shuffle([0,1,2,3])) {
      const b = button(q.opciones[i],()=>{
        const ok = i === q.correcta;
        for (const option of options.children) option.disabled = true;
        options.querySelector('[data-index="' + q.correcta + '"]').classList.add('correct');
        if (!ok) {
          b.classList.add('wrong');
          mistakes.push({q, choice:i});
        }
        const result = p.results[q.id] ||= {hits:0,errors:0};
        result.failed = !ok;
        result[ok ? 'hits':'errors']++;
        save();
        idx++;
        feedback.append(node('strong',ok ? '¡Correcto!' : 'Respuesta correcta · ' + q.opciones[q.correcta]),
          node('p',q.explicacion),primary(idx === questions.length ? 'Resultado' : 'Siguiente →',next));
      },'option');
      b.dataset.index = i;
      options.append(b);
    }
    screen('Pregunta ' + (idx+1) + ' de ' + questions.length,tests,...content,options,feedback);
  }
  next();
}

function dialogues(n = 1) {
  const scene = DATA.dialogos.find(d => d.lesson === n);
  const selector = select('Lección',lessons(),n);
  selector.onchange = () => dialogues(+selector.value);
  const role = select('Practicar un papel',[['','Ver ambos papeles'],...scene.speakers.map(s=>[s,'Ocultar a ' + s])]);
  const block = node('div','','dialog-block');
  const draw = () => {
    block.replaceChildren();
    for (const line of scene.lineas) {
      const bubble = node('div','','bubble' + (line.lado === 'der' ? ' right' : ''));
      const inner = node('div','','bubble-inner');
      const body = node('div','','bubble-text');
      const text = node('p',line.texto,'b-texto');
      text.lang = 'fr';
      const translation = node('p',line.traduccion,'b-translation');
      translation.hidden = true;
      text.hidden = role.value === line.hablante;
      if (text.hidden) body.append(button('Tu turno · revelar',e=>{text.hidden=false;e.currentTarget.remove()}));
      body.append(text,row(listen('Audio',line.texto),button('Traducción',()=>translation.hidden = !translation.hidden)),translation);
      inner.append(node('div',line.hablante,'speaker'),body);
      bubble.append(inner);
      block.append(bubble);
    }
  };
  role.onchange = draw;
  draw();
  const done = primary('Marcar como practicado',()=>{
    p.dialogues.push(n);
    save();
    done.disabled = true;
    done.textContent = 'Practicado ✓';
  });
  if (p.dialogues.includes(n)) {
    done.disabled = true;
    done.textContent = 'Practicado ✓';
  }
  screen(scene.titulo,null,selector,node('p',scene.contexto,'notice'),role,
    row(listen('Diálogo completo',...scene.lineas.map(l=>l.texto)),button('Detener',stop)),block,done);
  if (n < DATA.dialogos.length) main.append(button('Siguiente →',()=>dialogues(n+1)));
}

export function iniciar(activity) {
  const style = node('link');
  style.rel = 'stylesheet';
  style.href = 'frances.css';
  document.head.append(style);
  main = node('section','','fr');
  warning.setAttribute('role','alert');
  if (activity) {
    page.replaceChildren();
    document.title += ' · Francés';
  }
  page.append(warning,main);
  try {
    const raw = localStorage.getItem(clave);
    if (raw) p = validar(JSON.parse(raw),DATA);
  } catch {
    warning.textContent = 'No se pudo leer el progreso. Los cambios solo estarán disponibles en esta página.';
    storageBlocked = true;
  }
  speed = select('Velocidad',[['normal','Voz normal'],['slow','Voz lenta']],p.slow?'slow':'normal');
  speed.onchange = () => {p.slow = speed.value === 'slow'; save()};
  if (activity === 'flashcards') document.addEventListener('keydown', event => onStudyKey?.(event));
  synth?.addEventListener('voiceschanged',syncVoice);
  window.addEventListener('pagehide',stop);
  window.addEventListener('pageshow',e=>{if(e.persisted) location.reload()});
  if (!activity) {
    menu();
    setInterval(() => {
      if (main.querySelector('.fr-stats') && all().filter(due).length !== Number(main.dataset.pending)) menu();
    }, 30000);
  }
  else ({flashcards:decks,test:tests,dialogos:dialogues})[activity]();
}

function vocabulary(edit = null) {
  for (const child of page.children) child.hidden = child !== warning && child !== main;
  const form = node('form');
  const fields = {};
  for (const [key,label] of Object.entries({fr:'Francés',es:'Español',example:'Ejemplo en francés (opcional)',exampleEs:'Traducción del ejemplo (opcional)'})) {
    const input = node('input');
    const wrapper = node('label',label);
    input.lang = ['fr','example'].includes(key) ? 'fr' : 'es';
    input.name = key;
    input.required = key === 'fr' || key === 'es';
    input.maxLength = 500;
    input.value = edit?.[key] || '';
    wrapper.append(input);
    form.append(wrapper);
    fields[key] = input;
  }
  const submit = node('button', edit ? 'Guardar cambios' : 'Añadir tarjeta','btn btn-accent');
  form.append(submit);
  form.onsubmit = event => {
    event.preventDefault();
    const card = {id: edit?.id || 'mi_' + crypto.getRandomValues(new Uint32Array(4)).join('-')};
    for (const [key,input] of Object.entries(fields)) {
      card[key] = input.value.trim();
      if (input.required && !card[key]) return input.focus();
    }
    if (edit) Object.assign(edit,card);
    else p.personal.unshift(card);
    save();
    vocabulary();
  };
  const practice = primary('Practicar · ' + p.personal.length,()=>location.href=deckURL + '&modo=personal');
  practice.disabled = !p.personal.length;
  screen('Mi vocabulario',()=>location.href=menuURL, row(practice),form);
  if (edit) main.append(button('Cancelar',()=>vocabulary()));
  main.append(node('p','La copia incluye el curso, el vocabulario personal y todo el progreso de francés.','notice'),backup());
  for (const c of p.personal) {
    const block = node('article','','dialog-block');
    block.append(node('strong',c.fr),node('p',c.es),node('p',c.example),node('p',c.exampleEs),
      row(listen('Audio',c.fr),button('Editar',()=>vocabulary(c)),button('Eliminar',()=>{
        if (!confirm('¿Eliminar «' + c.fr + '» y su historial?')) return;
        p.personal = p.personal.filter(item => item !== c);
        delete p.cards[c.id];
        save();
        vocabulary();
      })));
    main.append(block);
  }
}
