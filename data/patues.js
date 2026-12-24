// Referencias: M. Alvar, Léxico de Benasque según el ALC, y Á. Ballarín,
// Vocabulario de Benasque. Pronunciación aproximada para hispanohablantes.
// Cada entrada reúne texto, pronunciación, traducción y contexto de uso.
const expresiones = {
  dia: ['Buen día', 'buen dí-a', 'Buenos días', 'Saludas por la mañana.'],
  tarde: ['Buena tarde', 'bué-na tár-de', 'Buenas tardes', 'Entras en una tienda después de comer.'],
  nit: ['Buena nit', 'bué-na nit', 'Buenas noches', 'Te despides antes de dormir.'],
  origen: ['¿Daón yes tú?', 'da-ón yes tú', '¿De dónde eres?', 'Conoces a alguien en el valle.'],
  benas: ['De Benás', 'de be-nás', 'De Benasque', 'Respondes con tu lugar de origen.'],
  tu: ['¿Y tú?', 'i tú', '¿Y tú?', 'Devuelves la pregunta.'],
  destino: ['¿Agón anem?', 'a-gón a-ném', '¿Adónde vamos?', 'Vas a salir de paseo.'],
  casa: ['A casa', 'a cá-sa', 'A casa', 'Indicas el destino de la vuelta.'],
  ara: ['Ara', 'á-ra', 'Ahora', 'Indicas que es el momento de salir.'],
  dema: ['Demá', 'de-má', 'Mañana', 'El día después de hoy.'],

  hambre: ['¿Tiens fame?', 'tiéns fá-me', '¿Tienes hambre?', 'Antes de preparar la comida.'],
  tengo: ['Tiengo fame', 'tién-go fá-me', 'Tengo hambre', 'Llevas horas sin comer.'],
  pan: ['Pan', 'pan', 'Pan', 'Para acompañar la comida.'],
  agua: ['Aigua', 'ái-gua', 'Agua', 'Para llenar la cantimplora.'],
  comer: ['Minchá', 'min-chá', 'Comer', 'Lo que haces cuando tienes hambre.'],
  beber: ['Bebé', 'be-bé', 'Beber', 'Lo que haces cuando tienes sed.'],
  cuchara: ['Cullera', 'cu-llé-ra', 'Cuchara', 'Un cubierto para la sopa.'],
  sopas: ['Les sopes', 'les só-pes', 'Las sopas', 'Un plato caliente, en plural.'],
  hay: ['¿Yey pan?', 'yéi pan', '¿Hay pan?', 'Preguntas qué queda en la mesa.'],
  falta: ['No yey pan', 'no yéi pan', 'No hay pan', 'Se ha acabado la última barra.'],

  que: ['¿Qué ye asó?', 'ké ye a-só', '¿Qué es esto?', 'Señalas algo que no conoces.'],
  can: ['Can', 'kan', 'Perro', 'El animal que ladra.'],
  gato: ['Gato', 'gá-to', 'Gato', 'El animal que maúlla.'],
  craba: ['Craba', 'crá-ba', 'Cabra', 'Se mueve con facilidad entre las rocas.'],
  caball: ['Caball', 'ca-báll', 'Caballo', 'El animal que relincha.'],
  tres: ['Tres', 'tres', 'Tres', 'Uno más que dos.'],
  cuatre: ['Cuatre', 'cuá-tre', 'Cuatro', 'Las patas de un caballo.'],
  gueit: ['Güeit', 'güéit', 'Ocho', 'Las patas de dos caballos.'],
  deu: ['Deu', 'déu', 'Diez', 'Los dedos de las dos manos.'],
  aqui: ['Así', 'a-sí', 'Aquí', 'Señalas el lugar donde estás.'],
};

function tarjeta([respuesta, sonido, traduccion, contexto]) {
  return {
    pregunta: `¿Cómo se dice «${traduccion}» en patués?`,
    contexto, respuesta, fonetica: `(${sonido})`, traduccion,
  };
}

function pregunta(enunciado, claves, solucion, explicacion) {
  return {
    pregunta: enunciado,
    opciones: claves.map(clave => expresiones[clave][0]),
    correcta: claves.indexOf(solucion),
    explicacion,
  };
}

// Las escenas reutilizan el vocabulario de las tarjetas.
function escena(titulo, interlocutor, turnos, consejo) {
  const lineas = turnos.map((turno, i) => {
    const [texto, sonido, traduccion] = typeof turno === 'string' ? expresiones[turno] : turno;
    return {
      lado: i % 2 ? 'der' : 'izq', hablante: i % 2 ? interlocutor : 'Tú',
      texto, fonetica: `(${sonido})`, traduccion,
    };
  });
  return { titulo, lineas, consejo };
}

const DATA = {
  flashcards: Object.values(expresiones).map(tarjeta),
  test: [
    pregunta('Son las nueve de la mañana. ¿Cómo saludas?', ['nit','dia','tarde','dema'], 'dia', 'Buen día se usa por la mañana.'),
    pregunta('Llegas a las cinco de la tarde. ¿Qué dices?', ['ara','nit','dia','tarde'], 'tarde', 'Buena tarde va en singular.'),
    pregunta('Te vas a dormir. ¿Cómo te despides?', ['nit','dia','tu','tarde'], 'nit', 'Nit significa «noche».'),
    pregunta('Quieres saber de dónde es alguien. ¿Qué preguntas?', ['destino','hambre','origen','que'], 'origen', 'Daón pregunta por el origen. Agón pregunta por el lugar o el destino.'),
    pregunta('¿Qué responde alguien de Benasque a «¿Daón yes tú?»?', ['casa','benas','dema','ara'], 'benas', 'Benás es el nombre de Benasque en patués.'),
    pregunta('Hoy no puedes salir. ¿Cómo propones mañana?', ['dema','ara','aqui','casa'], 'dema', 'Demá es el día siguiente. Ara significa «ahora».'),

    pregunta('Antes de cocinar, ¿cómo preguntas si alguien tiene hambre?', ['hay','origen','destino','hambre'], 'hambre', 'Tiens significa «tienes» y fame significa «hambre».'),
    pregunta('¿Cómo dices que tienes hambre?', ['falta','hay','tengo','hambre'], 'tengo', 'Para hablar de ti usa tiengo. Para preguntar a otra persona usa tiens.'),
    pregunta('¿Qué pondrías en una cantimplora para una excursión?', ['agua','pan','cuchara','sopas'], 'agua', 'Aigua significa «agua». Se pronuncia en dos sílabas.'),
    pregunta('¿Qué verbo usarías para tomar agua?', ['comer','beber','agua','pan'], 'beber', 'Bebé significa «beber». Minchá significa «comer».'),
    pregunta('¿Qué necesitas para comer les sopes?', ['pan','casa','agua','cuchara'], 'cuchara', 'Una cullera es una cuchara.'),
    pregunta('Te preguntan «¿Yey pan?» y se ha acabado. ¿Qué contestas?', ['tengo','hay','falta','pan'], 'falta', 'Yey significa «hay». Añade no delante para negar.'),

    pregunta('Señalas un objeto desconocido. ¿Qué preguntas?', ['que','destino','origen','hambre'], 'que', 'Asó significa «esto». La pregunta completa es «¿Qué es esto?».'),
    pregunta('¿Qué animal está ladrando?', ['gato','caball','can','craba'], 'can', 'Can es «perro». En plural se dice cans.'),
    pregunta('¿Cómo se llama el animal que relincha?', ['craba','can','gato','caball'], 'caball', 'Caball significa «caballo». Fíjate en la doble ele final.'),
    pregunta('¿Cómo se dice «cabra»?', ['can','craba','caball','gato'], 'craba', 'La erre de craba va justo después de la ce.'),
    pregunta('Cuentas las patas de un perro. ¿Qué número dices?', ['tres','deu','cuatre','gueit'], 'cuatre', 'Cuatre es cuatro. Tres se dice igual que en castellano.'),
    pregunta('¿Cómo se dice «ocho»?', ['gueit','cuatre','deu','tres'], 'gueit', 'Güeit es ocho y deu es diez.'),
  ],
  dialogos: [
    escena('Escena 1 — Un saludo en la plaza', 'Vecina', [
      'dia', 'dia', 'origen',
      ['De Benás. ¿Y tú?', 'de be-nás. i tú', 'De Benasque. ¿Y tú?'],
      ['De Madrid.', 'de ma-dríd', 'De Madrid.'],
      ['¡Ah, de Madrid!', 'a, de ma-dríd', '¡Ah, de Madrid!'],
    ], 'Cambia Benás por el nombre de tu pueblo y vuelve a practicar.'),
    escena('Escena 2 — Antes de comer', 'Amigo', [
      'hambre', ['Sí, tiengo fame.', 'sí, tién-go fá-me', 'Sí, tengo hambre.'],
      'hay', 'falta',
      ['¿Y aigua?', 'i ái-gua', '¿Y agua?'],
      ['Sí, yey aigua.', 'sí, yéi ái-gua', 'Sí, hay agua.'],
    ], 'Intercambia pan y aigua para practicar las dos respuestas.'),
    escena('Escena 3 — Ponemos la mesa', 'Abuela', [
      'que', ['Una cullera.', 'ú-na cu-llé-ra', 'Una cuchara.'],
      ['¿Ta minchá?', 'ta min-chá', '¿Para comer?'],
      ['Sí, ta minchá les sopes.', 'sí, ta min-chá les só-pes', 'Sí, para comer las sopas.'],
    ], 'Ta significa «para». Prueba a decir ta bebé, «para beber».'),
    escena('Escena 4 — Los animales del valle', 'Pastor', [
      'tarde', 'tarde',
      ['¿Yey cans?', 'yéi kans', '¿Hay perros?'],
      ['Sí, tres.', 'sí, tres', 'Sí, tres.'],
      ['¿Y crabes?', 'i crá-bes', '¿Y cabras?'],
      ['Güeit.', 'güéit', 'Ocho.'],
    ], 'Practica el singular y el plural en voz alta. Can, cans. Craba, crabes.'),
    escena('Escena 5 — Al final del paseo', 'Amiga', [
      'destino',
      ['A casa. ¡Buena nit!', 'a cá-sa. bué-na nit', 'A casa. ¡Buenas noches!'],
      'nit',
    ], 'Cambia la pregunta por «¿Agón anem demá?», «¿Adónde vamos mañana?».'),
  ],
};
