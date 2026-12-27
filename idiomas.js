// Cada clave corresponde a un archivo data/<clave>.js.
const idiomas = {
  darija: {
    nombre: 'Darija', flag: '🇲🇦', color: '#e8a87c',
    subtitulo: 'Árabe marroquí · Básico',
  },
  frances: {
    nombre: 'Francés', flag: '🇫🇷', color: '#7eb8f7',
    subtitulo: 'Français · A1–A2',
  },
  patues: {
    nombre: 'Patués', flag: '🏔️', color: '#6ee7b7',
    subtitulo: 'Benasque · Básico',
  },
};

const solicitado = new URLSearchParams(location.search).get('idioma');
const idioma = Object.hasOwn(idiomas, solicitado) ? solicitado : 'darija';
const meta = idiomas[idioma];

function descripcion(info) {
  return [info.subtitulo, info.estado].filter(Boolean).join(' · ');
}

function cargarIdioma(iniciarPagina, actividad) {
  const script = document.createElement('script');
  script.src = `data/${idioma}.js`;
  script.onload = () => {
    if (actividad && !DATA[actividad].length) {
      location.replace(`menu.html?idioma=${idioma}`);
      return;
    }
    if (idioma === 'frances') {
      if (!actividad) iniciarPagina();
      import('./frances.js').then(module => module.iniciar(actividad)).catch(script.onerror);
    } else iniciarPagina();
  };
  script.onerror = () => {
    document.querySelector('.page').innerHTML =
      '<p>No se pudo cargar el contenido.</p><a href="index.html">Volver al inicio</a>';
  };
  document.head.appendChild(script);
}
