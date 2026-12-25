const el = id => document.getElementById(id);
const storageKey = 'flashcards:' + idioma + ':v1';
const intervals = [1, 3, 7, 14, 30];
let progress = {};
let lessons = [];
let current = null;
let roundSize = 0;

function initLessons() {
  try {
    progress = JSON.parse(localStorage.getItem(storageKey)) || {};
  } catch {
    el('storage-warning').hidden = false;
  }
  const size = DATA.tarjetasPorLeccion;
  lessons = DATA.lecciones.map((title, i) => ({
    title, number: i + 1,
    cards: DATA.flashcards.slice(i * size, (i + 1) * size)
  }));
  showLessons();
}

// La pregunta identifica la tarjeta incluso al barajar o cambiar de lección.
function state(card) {
  return progress[card.pregunta] || { rating: 'new', streak: 0 };
}

function due(card) {
  const { rating, next } = state(card);
  return rating !== 'learned' && (rating !== 'good' || next <= Date.now());
}

function statistics(lesson) {
  const counts = { new: 0, wrong: 0, good: 0, learned: 0 };
  for (const card of lesson.cards) counts[state(card).rating]++;
  const labels = { new: 'nueva', wrong: 'fallada', good: 'acertada', learned: 'aprendida' };
  return Object.entries(counts).map(([key, n]) =>
    `<span class="${key}">${n} ${labels[key]}${n === 1 ? '' : 's'}</span>`
  ).join('');
}

function showLessons() {
  current = null;
  cards = [];
  el('study').hidden = true;
  el('lessons').hidden = false;
  el('back-btn').textContent = 'Menú';
  el('back-btn').onclick = () => location.href = `menu.html?idioma=${idioma}`;
  document.querySelector('h1').textContent = 'Flashcards';
  el('subtitulo').textContent = `${meta.nombre} · ${lessons.length} lecciones de ${DATA.tarjetasPorLeccion} tarjetas`;
  el('lessons').replaceChildren();
  for (const lesson of lessons) {
    const button = document.createElement('button');
    const pending = lesson.cards.filter(due).length;
    button.className = 'lesson';
    button.innerHTML = `<span class="lesson-label">Lección ${lesson.number} · ${pending ? pending + ' para hoy' : 'Al día'}</span>
      <strong>${lesson.title}</strong><span class="stats">${statistics(lesson)}</span>`;
    button.onclick = () => startLesson(lesson);
    el('lessons').append(button);
  }
  el('lessons').insertAdjacentHTML('beforeend', '<p>Se muestra la última valoración de cada tarjeta. El progreso se guarda en este navegador.</p>');
}

function startLesson(lesson, all = false) {
  current = lesson;
  idx = 0;
  cards = all ? [...lesson.cards] : lesson.cards.filter(due);
  roundSize = cards.length;
  el('practice').hidden = all || cards.length === lesson.cards.length;
  el('lessons').hidden = true;
  el('study').hidden = false;
  el('stats').hidden = false;
  el('ratings').hidden = false;
  el('back-btn').textContent = 'Lecciones';
  el('back-btn').onclick = showLessons;
  document.querySelector('h1').textContent = lesson.title;
  el('subtitulo').textContent = `Lección ${lesson.number} · ${all ? 'Práctica completa' : 'Repaso de hoy'}`;
  window.scrollTo(0, 0);
  updateRound();
}

function interval(card) {
  return intervals[Math.min(state(card).streak, intervals.length - 1)];
}

function updateRatings(card) {
  el('progress').style.width = `${100 * (roundSize - cards.length) / roundSize}%`;
  const days = interval(card);
  el('interval').textContent = days === 1 ? 'Mañana' : `En ${days} días`;
  el('ratings').querySelectorAll('button').forEach(button => {
    button.classList.toggle('selected', button.classList.contains(state(card).rating));
  });
}

function rate(rating) {
  if (!current || !cards.length || !flipped) return;
  const card = cards[idx];
  const entry = { rating, streak: 0 };
  if (rating === 'good') {
    const next = new Date();
    next.setDate(next.getDate() + interval(card));
    entry.next = next.setHours(0, 0, 0, 0);
    entry.streak = state(card).streak + 1;
  }
  progress[card.pregunta] = entry;
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    el('storage-warning').hidden = false;
  }
  cards.splice(idx, 1);
  if (idx >= cards.length) idx = 0;
  updateRound();
}

function updateRound() {
  el('stats').innerHTML = statistics(current);
  el('round').hidden = !cards.length;
  el('summary').hidden = !!cards.length;
  if (cards.length) return render();

  const pending = current.cards.filter(due).length;
  const dates = current.cards.map(card => state(card).next).filter(Boolean);
  el('retry').hidden = !pending;
  el('result').textContent = pending ? 'Ronda terminada' : dates.length ? '¡Estás al día!' : '¡Lección aprendida!';
  el('next-review').textContent = pending
    ? `Para repetir ahora · ${pending}`
    : dates.length ? 'Próximo repaso · ' + new Date(Math.min(...dates)).toLocaleDateString('es-ES')
    : 'Has aprendido todas las tarjetas de esta lección.';
}
