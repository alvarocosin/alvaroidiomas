// Referencias: M. Alvar, Léxico de Benasque según el ALC, y Á. Ballarín,
// Vocabulario de Benasque. Pronunciación aproximada para hispanohablantes.
// Cada entrada reúne texto, pronunciación, traducción y contexto de uso.
// https://ifc.dpz.es/recursos/publicaciones/02/85/12alvar.pdf
// https://ifc.dpz.es/recursos/publicaciones/05/30/05ballarin.pdf
const temas = {
  'Saludos y personas': {
    dia: ['Buen día', 'buen dí-a', 'Buenos días', 'Saludas por la mañana.'],
    tarde: ['Buena tarde', 'bué-na tár-de', 'Buenas tardes', 'Entras en una tienda después de comer.'],
    nit: ['Buena nit', 'bué-na nit', 'Buenas noches', 'Te despides antes de dormir.'],
    como: ['¿Com te trobes?', 'com te tró-bes', '¿Cómo te encuentras?', 'Te interesas por alguien que ha estado enfermo.'],
    bien: ['Be', 'be', 'Bien', 'Respondes a quien te pregunta cómo estás.'],
    tu: ['¿Y tú?', 'i tú', '¿Y tú?', 'Devuelves la pregunta.'],
    si: ['Sí', 'sí', 'Sí', 'Aceptas una invitación.'],
    no: ['No', 'no', 'No', 'Rechazas una propuesta.'],
    origen: ['¿Daón yes tú?', 'da-ón yes tú', '¿De dónde eres?', 'Conoces a alguien en el valle.'],
    benas: ['De Benás', 'de be-nás', 'De Benasque', 'Respondes con tu lugar de origen.'],
    soy: ['Sigo de Benás', 'sí-go de be-nás', 'Soy de Benasque', 'Respondes con una frase completa.'],
    somos: ['Som de Benás', 'som de be-nás', 'Somos de Benasque', 'Hablas en nombre de todo el grupo.'],
    amigo: ['Amigo', 'a-mí-go', 'Amigo', 'Presentas a alguien de confianza.'],
    amigos: ['Amics', 'a-míks', 'Amigos', 'Hablas de todo el grupo en plural.'],
    hermano: ['Chermano', 'cher-má-no', 'Hermano', 'Un hijo de tus padres.'],
    hijo: ['Fillo', 'fí-llo', 'Hijo', 'Un padre presenta a su niño.'],
    abuelo: ['Auelo', 'au-é-lo', 'Abuelo', 'El padre de tu madre o de tu padre.'],
    abuela: ['Auela', 'au-é-la', 'Abuela', 'La madre de tu madre o de tu padre.'],
    quien: ['¿Qui ye?', 'ki ye', '¿Quién es?', 'Oyes que llaman a la puerta.'],
    que: ['¿Qué ye asó?', 'ké ye a-só', '¿Qué es esto?', 'Señalas algo que no conoces.'],
  },
  'Números y tiempo': {
    uno: ['Un', 'un', 'Un', 'Delante de un nombre masculino, como pan.'],
    dos: ['Dos', 'dos', 'Dos', 'Un par de cosas.'],
    tres: ['Tres', 'tres', 'Tres', 'Uno más que dos.'],
    cuatre: ['Cuatre', 'cuá-tre', 'Cuatro', 'Las patas de un caballo.'],
    cinco: ['Sinc', 'sink', 'Cinco', 'Los dedos de una mano.'],
    seis: ['Sies', 'siés', 'Seis', 'Media docena.'],
    siete: ['Set', 'set', 'Siete', 'Los días de la semana.'],
    gueit: ['Güeit', 'güéit', 'Ocho', 'Las patas de dos caballos.'],
    nueve: ['Nou', 'nóu', 'Nueve', 'Uno menos que diez.'],
    deu: ['Deu', 'déu', 'Diez', 'Los dedos de las dos manos.'],
    cien: ['Sen', 'sen', 'Cien', 'Diez veces diez.'],
    ayer: ['Ayere', 'a-yé-re', 'Ayer', 'El día que precede a hoy.'],
    hoy: ['Güé', 'güé', 'Hoy', 'El día en que estamos.'],
    dema: ['Demá', 'de-má', 'Mañana', 'El día después de hoy.'],
    ara: ['Ara', 'á-ra', 'Ahora', 'Indicas que es el momento de salir.'],
    luego: ['Despús', 'des-pús', 'Después', 'Algo que harás más tarde.'],
    aun: ['Encara', 'en-cá-ra', 'Todavía', 'Algo que sigue ocurriendo.'],
    temprano: ['Ben de maitino', 'ben de mai-tí-no', 'Muy temprano por la mañana', 'Sales al amanecer.'],
    noche: ['Nit', 'nit', 'Noche', 'La parte del día en que duermes.'],
    esteAno: ['Enguán', 'en-guán', 'Este año', 'Hablas del año en curso.'],
  },
  'Comida y bebida': {
    hambre: ['¿Tiens fame?', 'tiéns fá-me', '¿Tienes hambre?', 'Antes de preparar la comida.'],
    tengo: ['Tiengo fame', 'tién-go fá-me', 'Tengo hambre', 'Llevas horas sin comer.'],
    pan: ['Pan', 'pan', 'Pan', 'Para acompañar la comida.'],
    agua: ['Aigua', 'ái-gua', 'Agua', 'Para llenar la cantimplora.'],
    comer: ['Minchá', 'min-chá', 'Comer', 'Lo que haces cuando tienes hambre.'],
    beber: ['Bebé', 'be-bé', 'Beber', 'Lo que haces cuando tienes sed.'],
    leche: ['Llet', 'llet', 'Leche', 'Para tomar con el café.'],
    huevos: ['Ous', 'óus', 'Huevos', 'El ingrediente principal de una tortilla.'],
    manzanas: ['Pomes', 'pó-mes', 'Manzanas', 'Frutas con las que puedes hacer una compota.'],
    cebolla: ['Seba', 'sé-ba', 'Cebolla', 'Al cortarla puede hacerte llorar.'],
    ajo: ['Allo', 'á-llo', 'Ajo', 'Separa un diente para el sofrito.'],
    harina: ['Farina', 'fa-rí-na', 'Harina', 'La necesitas para hacer pan.'],
    cuchara: ['Cullera', 'cu-llé-ra', 'Cuchara', 'Un cubierto para la sopa.'],
    tenedor: ['Tenedó', 'te-ne-dó', 'Tenedor', 'El cubierto que usas para pinchar la comida.'],
    sopas: ['Les sopes', 'les só-pes', 'Las sopas', 'Un plato caliente, en plural.'],
    merienda: ['Brená', 'bre-ná', 'Merendar', 'Comer algo a media tarde.'],
    hay: ['¿Yey pan?', 'yéi pan', '¿Hay pan?', 'Preguntas qué queda en la mesa.'],
    falta: ['No yey pan', 'no yéi pan', 'No hay pan', 'Se ha acabado la última barra.'],
    trozo: ['Dame un tros de pan', 'dá-me un tros de pan', 'Dame un trozo de pan', 'Pides parte de la barra durante la comida.'],
    trago: ['¿Qués beure un trago?', 'kés béu-re un trá-go', '¿Quieres beber un trago?', 'Ofreces tu cantimplora a un amigo.'],
  },
  'De casa al pueblo': {
    casa: ['A casa', 'a cá-sa', 'A casa', 'Indicas el destino de la vuelta.'],
    llave: ['Cllau', 'clláu', 'Llave', 'La necesitas para abrir la puerta.'],
    cocina: ['Cosina', 'co-sí-na', 'Cocina', 'La habitación donde preparas la comida.'],
    cama: ['Llit', 'llit', 'Cama', 'Donde duermes por la noche.'],
    escalera: ['Ascalera', 'as-ca-lé-ra', 'Escalera', 'Para subir de una planta a otra.'],
    calle: ['Carrera', 'ca-rré-ra', 'Calle', 'La vía donde está tu casa.'],
    tienda: ['Botiga', 'bo-tí-ga', 'Tienda', 'Entras para hacer la compra.'],
    dinero: ['Dinés', 'di-nés', 'Dinero', 'Lo que necesitas para pagar.'],
    comprar: ['Comprá', 'com-prá', 'Comprar', 'Lo que haces en la tienda.'],
    ayuntamiento: ['Casa la vila', 'cá-sa la ví-la', 'Ayuntamiento', 'El edificio del gobierno municipal.'],
    can: ['Can', 'kan', 'Perro', 'El animal que ladra.'],
    gato: ['Gato', 'gá-to', 'Gato', 'El animal que maúlla.'],
    craba: ['Craba', 'crá-ba', 'Cabra', 'Se mueve con facilidad entre las rocas.'],
    caball: ['Caball', 'ca-báll', 'Caballo', 'El animal que relincha.'],
    arbol: ['Abre', 'á-bre', 'Árbol', 'Buscas sombra bajo sus ramas.'],
    bosque: ['Selva', 'sél-va', 'Bosque', 'Una zona con muchos árboles.'],
    cielo: ['Sielo', 'sié-lo', 'Cielo', 'Miras hacia arriba para ver las nubes.'],
    lluvia: ['Está plloben', 'es-tá pllo-bén', 'Está lloviendo', 'Abres el paraguas al salir.'],
    llueve: ['¿Pllou guaire?', 'pllóu guái-re', '¿Llueve mucho?', 'Preguntas si merece la pena salir.'],
    nieve: ['¿Nebe?', 'né-be', '¿Nieva?', 'Quieres saber si está cayendo nieve en el valle.'],
  },
  'Planes, indicaciones y peticiones': {
    aqui: ['Así', 'a-sí', 'Aquí', 'Señalas el lugar donde estás.'],
    ahi: ['Astí', 'as-tí', 'Ahí', 'Señalas el lugar junto a la otra persona.'],
    abajo: ['Abaixo', 'a-bái-sho', 'Abajo', 'Indicas dónde está la planta baja.'],
    delante: ['Aván', 'a-ván', 'Adelante', 'Animas al grupo a seguir.'],
    atras: ['Darré', 'da-rré', 'Atrás', 'Indicas hacia dónde dar un paso.'],
    derecha: ['Dreta', 'dré-ta', 'Derecha', 'El lado contrario al izquierdo.'],
    ir: ['Aná', 'a-ná', 'Ir', 'Desplazarte a otro lugar.'],
    venir: ['Binre', 'bín-re', 'Venir', 'Acercarse a quien habla.'],
    salir: ['Sallé', 'sa-llé', 'Salir', 'Dejar la casa para dar un paseo.'],
    bajar: ['Baixá', 'bai-shá', 'Bajar', 'Descender por un sendero.'],
    destino: ['¿Agón anem?', 'a-gón a-ném', '¿Adónde vamos?', 'Vas a salir de paseo.'],
    vamos: ['Anémone', 'a-né-mo-ne', 'Vámonos', 'Propones marcharos juntos.'],
    pasar: ['¿Per agón yey que pasá?', 'per a-gón yéi ke pa-sá', '¿Por dónde hay que pasar?', 'El camino se divide en dos.'],
    dejar: ['¿Me dixes binre?', 'me dí-shes bín-re', '¿Me dejas venir?', 'Pides permiso para unirte al grupo.'],
    jugar: ['¿Qués chugá dan yo?', 'kés chu-gá dan yo', '¿Quieres jugar conmigo?', 'Invitas a un amigo a jugar.'],
    ayudar: ['Achudá', 'a-chu-dá', 'Ayudar', 'Echar una mano a otra persona.'],
    pasa: ['¿Qué tiens?', 'ké tiéns', '¿Qué te pasa?', 'Notas que alguien está preocupado.'],
    parece: ['¿Qué t’en parese?', 'ké ten pa-ré-se', '¿Qué te parece?', 'Pides opinión sobre una idea.'],
    sueno: ['¿Tiens sueño?', 'tiéns sué-ño', '¿Tienes sueño?', 'Alguien no para de bostezar.'],
    dormir: ['¿Qués dormí?', 'kés dor-mí', '¿Quieres dormir?', 'Propones descansar después de la excursión.'],
  },
};

const expresiones = Object.assign({}, ...Object.values(temas));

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
  lecciones: Object.keys(temas),
  tarjetasPorLeccion: 20,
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
