const DATA = {
  // Vocabulario y situaciones de referencia para las tarjetas nuevas:
  // https://darijaschool.com/en/moroccan-darija-vocabulary-100-words-for-everyday-life/
  // https://darijaschool.com/en/vocabulary-for-traveling-in-morocco/
  lecciones: [
    'Saludos y cortesía',
    'Números y tiempo',
    'Personas y vida cotidiana',
    'En el zoco y el café',
    'Orientarse y pedir ayuda',
  ],
  tarjetasPorLeccion: 20,
  flashcards: [
    // Lección 1 – Saludos y cortesía
    { pregunta: "¿Cómo se dice 'hola' (saludo formal islámico)?", contexto: "La más importante de todas", respuesta: "As-salamu alaykum", fonetica: "(as-sálamu aláikum)", traduccion: "La paz sea contigo" },
    { pregunta: "¿Cómo se responde a 'as-salamu alaykum'?", contexto: "Respuesta obligatoria", respuesta: "Wa alaykum as-salam", fonetica: "(wa aláikum as-salám)", traduccion: "Y contigo la paz" },
    { pregunta: "¿Cómo se dice '¿qué tal?' o '¿estás bien?'", contexto: "Saludo informal muy frecuente", respuesta: "Labas?", fonetica: "(lábas)", traduccion: "¿Qué tal? / ¿Estás bien?" },
    { pregunta: "¿Cómo se responde a 'labas?'", contexto: "Con agradecimiento", respuesta: "Labas, hamdullah", fonetica: "(lábas, hamDullah)", traduccion: "Bien, gracias a Dios" },
    { pregunta: "¿Cómo se dice 'bien' o 'bueno'?", contexto: "Adjetivo positivo general", respuesta: "Mezyan", fonetica: "(mezián)", traduccion: "Bien / Bueno" },
    { pregunta: "¿Cómo se dice 'vale' u 'ok'?", contexto: "Confirmación informal", respuesta: "Waxxa", fonetica: "(uáxa)", traduccion: "Ok / Vale" },
    { pregunta: "¿Cómo dices 'me llamo...'?", contexto: "Para presentarte", respuesta: "Smiti...", fonetica: "(smíti)", traduccion: "Me llamo..." },
    { pregunta: "¿Cómo preguntas '¿de dónde eres?' (a un hombre)?", contexto: "Pregunta de origen", respuesta: "Mnin nta?", fonetica: "(mnin nta)", traduccion: "¿De dónde eres?" },
    { pregunta: "¿Cómo dices 'soy de España'?", contexto: "Respuesta de origen", respuesta: "Ana men Isbaniya", fonetica: "(ana men isbaniia)", traduccion: "Soy de España" },
    { pregunta: "¿Cómo se dice 'bienvenido/a'?", contexto: "Para recibir a alguien", respuesta: "Mrhba bik", fonetica: "(merHba bik)", traduccion: "Bienvenido/a" },

    { pregunta: "¿Cómo se dice 'por favor'?", contexto: "Para acompañar cualquier petición", respuesta: "Afak", fonetica: "(afák)", traduccion: "Por favor" },
    { pregunta: "¿Cómo se dice 'gracias'?", contexto: "La más básica de cortesía", respuesta: "Shukran", fonetica: "(shúkran)", traduccion: "Gracias" },
    { pregunta: "¿Cómo se dice 'muchas gracias'?", contexto: "Con más énfasis", respuesta: "Shukran bzaf", fonetica: "(shúkran bzaf)", traduccion: "Muchas gracias" },
    { pregunta: "¿Cómo se dice 'de nada'?", contexto: "Respuesta a shukran", respuesta: "Bla jemil", fonetica: "(bla jemil)", traduccion: "De nada" },
    { pregunta: "¿Cómo se dice 'adiós'?", contexto: "La despedida más común", respuesta: "Bslama", fonetica: "(beslama)", traduccion: "Adiós" },
    { pregunta: "¿Cómo se responde a 'bslama'?", contexto: "Respuesta de despedida", respuesta: "Allah ysalmek", fonetica: "(Allah isálmek)", traduccion: "Que Dios te guarde" },
    { pregunta: "¿Cómo se dice 'disculpa' o 'perdón'?", contexto: "Cuando interrumpes o te equivocas", respuesta: "Smeh liya", fonetica: "(sméh liya)", traduccion: "Disculpa / Perdón" },
    { pregunta: "¿Cómo se dice 'no entiendo'?", contexto: "Muy útil al principio", respuesta: "Ma fhemtsh", fonetica: "(ma fhémtsh)", traduccion: "No entiendo" },
    { pregunta: "¿Cómo se dice 'repite, por favor'?", contexto: "Para pedir que repitan", respuesta: "Aawd men fadlek", fonetica: "(áaud men fadlek)", traduccion: "Repite por favor" },
    { pregunta: "¿Cómo se dice 'hasta luego'?", contexto: "Más informal que bslama", respuesta: "Nshufek mn baad", fonetica: "(nshúfek mn báad)", traduccion: "Hasta luego" },

    // Lección 2 – Números y tiempo
    { pregunta: "¿Cómo se dice '1, 2, 3'?", contexto: "Los tres primeros números", respuesta: "Wahed, jooj, tlata", fonetica: "(uáhed, jooj, tlata)", traduccion: "1, 2, 3" },
    { pregunta: "¿Cómo se dice '4, 5, 6'?", contexto: "Del cuatro al seis", respuesta: "Rbaa, khmsa, stta", fonetica: "(rbáa, jmsa, stta)", traduccion: "4, 5, 6" },
    { pregunta: "¿Cómo se dice '7, 8, 9'?", contexto: "Del siete al nueve", respuesta: "Sbaa, tmnya, tsaood", fonetica: "(sbáa, tmnya, tsáud)", traduccion: "7, 8, 9" },
    { pregunta: "¿Cómo se dice '10'?", contexto: "La decena base", respuesta: "Ashra", fonetica: "(ashra)", traduccion: "Diez" },
    { pregunta: "¿Cómo se dice '100'?", contexto: "Para precios en el zoco", respuesta: "Mia", fonetica: "(mia)", traduccion: "Cien" },
    { pregunta: "¿Cómo se dice '1000'?", contexto: "Para precios más altos", respuesta: "Alf", fonetica: "(alf)", traduccion: "Mil" },
    { pregunta: "¿Cómo se dice 'hoy'?", contexto: "Referencia temporal básica", respuesta: "Lyoum", fonetica: "(liúm)", traduccion: "Hoy" },
    { pregunta: "¿Cómo se dice 'mañana'?", contexto: "Referencia temporal básica", respuesta: "Ghadda", fonetica: "(gháda)", traduccion: "Mañana" },
    { pregunta: "¿Cómo se dice 'ahora' o 'enseguida'?", contexto: "Muy usada en taxis y mercados", respuesta: "Daba", fonetica: "(dába)", traduccion: "Ahora / Enseguida" },
    { pregunta: "¿Cómo se pregunta '¿cuánto cuesta esto?'", contexto: "La frase más útil del zoco", respuesta: "Shhal hadi?", fonetica: "(shhál hadi)", traduccion: "¿Cuánto cuesta?" },
    { pregunta: "¿Cómo se dice 'ayer'?", contexto: "El día anterior a hoy", respuesta: "Lbareh", fonetica: "(lbáreH)", traduccion: "Ayer" },
    { pregunta: "¿Cómo se dice 'después'?", contexto: "Para dejar algo para más tarde", respuesta: "Mn baad", fonetica: "(men báad)", traduccion: "Después" },
    { pregunta: "¿Cómo se dice 'la mañana'?", contexto: "La primera parte del día", respuesta: "Sbah", fonetica: "(sbáH)", traduccion: "La mañana" },
    { pregunta: "¿Cómo se dice 'la tarde'?", contexto: "La parte del día que sigue al mediodía", respuesta: "Lashiya", fonetica: "(lashía)", traduccion: "La tarde" },
    { pregunta: "¿Cómo se dice 'noche'?", contexto: "Una estancia en un hotel", respuesta: "Lila", fonetica: "(líla)", traduccion: "Noche" },
    { pregunta: "¿Cómo se dice 'hora'?", contexto: "Una unidad de tiempo", respuesta: "Saa", fonetica: "(sáa)", traduccion: "Hora" },
    { pregunta: "¿Cómo se dice 'minuto'?", contexto: "Una espera breve", respuesta: "Dqiqa", fonetica: "(dkíka)", traduccion: "Minuto" },
    { pregunta: "¿Cómo se dice 'veinte'?", contexto: "Dos decenas", respuesta: "Ashrin", fonetica: "(ashrín)", traduccion: "Veinte" },
    { pregunta: "¿Cómo se dice 'cincuenta'?", contexto: "La mitad de cien", respuesta: "Khmsin", fonetica: "(jmsín)", traduccion: "Cincuenta" },
    { pregunta: "¿Cómo se dice '¿Qué hora es?'?", contexto: "Para consultar la hora en la calle", respuesta: "Shhal f ssaa?", fonetica: "(shHál f ssáa)", traduccion: "¿Qué hora es?" },

    // Lección 3 – Personas y vida cotidiana
    { pregunta: "¿Cómo se dice 'sí'?", contexto: "Para aceptar una propuesta", respuesta: "Iyeh", fonetica: "(iyéh)", traduccion: "Sí" },
    { pregunta: "¿Cómo se dice 'no'?", contexto: "Para rechazar una oferta", respuesta: "La", fonetica: "(la)", traduccion: "No" },
    { pregunta: "¿Cómo se dice 'yo'?", contexto: "Para hablar de ti", respuesta: "Ana", fonetica: "(ána)", traduccion: "Yo" },
    { pregunta: "¿Cómo se dice 'tú (a un hombre)'?", contexto: "Para dirigirte a un amigo", respuesta: "Nta", fonetica: "(nta)", traduccion: "Tú (a un hombre)" },
    { pregunta: "¿Cómo se dice 'tú (a una mujer)'?", contexto: "Para dirigirte a una amiga", respuesta: "Nti", fonetica: "(nti)", traduccion: "Tú (a una mujer)" },
    { pregunta: "¿Cómo se dice 'él'?", contexto: "Para hablar de otro hombre", respuesta: "Huwa", fonetica: "(húa)", traduccion: "Él" },
    { pregunta: "¿Cómo se dice 'ella'?", contexto: "Para hablar de otra mujer", respuesta: "Hiya", fonetica: "(hía)", traduccion: "Ella" },
    { pregunta: "¿Cómo se dice 'nosotros o nosotras'?", contexto: "Para hablar en nombre del grupo", respuesta: "Hna", fonetica: "(Hna)", traduccion: "Nosotros o nosotras" },
    { pregunta: "¿Cómo se dice 'ellos o ellas'?", contexto: "Para hablar de otro grupo", respuesta: "Huma", fonetica: "(húma)", traduccion: "Ellos o ellas" },
    { pregunta: "¿Cómo se dice 'mi amigo'?", contexto: "Para presentar a un amigo", respuesta: "Sahbi", fonetica: "(sáHbi)", traduccion: "Mi amigo" },
    { pregunta: "¿Cómo se dice 'mi amiga'?", contexto: "Para presentar a una amiga", respuesta: "Sahbti", fonetica: "(sáHbti)", traduccion: "Mi amiga" },
    { pregunta: "¿Cómo se dice 'mi hermano'?", contexto: "Para hablar de tu familia", respuesta: "Khuya", fonetica: "(júya)", traduccion: "Mi hermano" },
    { pregunta: "¿Cómo se dice 'mi hermana'?", contexto: "Para hablar de tu familia", respuesta: "Khti", fonetica: "(jti)", traduccion: "Mi hermana" },
    { pregunta: "¿Cómo se dice 'casa'?", contexto: "El lugar donde vives", respuesta: "Dar", fonetica: "(dar)", traduccion: "Casa" },
    { pregunta: "¿Cómo se dice 'habitación'?", contexto: "Para alojarte en un hotel", respuesta: "Bit", fonetica: "(bit)", traduccion: "Habitación" },
    { pregunta: "¿Cómo se dice 'puerta'?", contexto: "La entrada de casa", respuesta: "Bab", fonetica: "(bab)", traduccion: "Puerta" },
    { pregunta: "¿Cómo se dice 'llave'?", contexto: "Para abrir la puerta", respuesta: "Mftah", fonetica: "(mftáH)", traduccion: "Llave" },
    { pregunta: "¿Cómo se dice '¿Cómo te llamas?'?", contexto: "Al conocer a alguien", respuesta: "Shnu smitek?", fonetica: "(shnu smítek)", traduccion: "¿Cómo te llamas?" },
    { pregunta: "¿Cómo se dice '¿Cómo estás? (a un hombre)'?", contexto: "Pregunta informal con «kif»", respuesta: "Kif dayr?", fonetica: "(kif dáir)", traduccion: "¿Cómo estás? (a un hombre)" },
    { pregunta: "¿Cómo se dice '¿Cómo estás? (a una mujer)'?", contexto: "Pregunta informal con «kif»", respuesta: "Kif dayra?", fonetica: "(kif dáira)", traduccion: "¿Cómo estás? (a una mujer)" },

    // Lección 4 – En el zoco y el café
    { pregunta: "¿Cómo se dice 'mercado'?", contexto: "Para buscar los puestos del barrio", respuesta: "Suq", fonetica: "(suk)", traduccion: "Mercado" },
    { pregunta: "¿Cómo se dice 'tienda'?", contexto: "Un pequeño comercio de barrio", respuesta: "Hanut", fonetica: "(Hanút)", traduccion: "Tienda" },
    { pregunta: "¿Cómo se dice 'dinero'?", contexto: "Para pagar en efectivo", respuesta: "Flus", fonetica: "(flus)", traduccion: "Dinero" },
    { pregunta: "¿Cómo se dice 'precio'?", contexto: "Lo que cuesta un producto", respuesta: "Taman", fonetica: "(táman)", traduccion: "Precio" },
    { pregunta: "¿Cómo se dice 'caro'?", contexto: "Al valorar un precio", respuesta: "Ghali", fonetica: "(gháli)", traduccion: "Caro" },
    { pregunta: "¿Cómo se dice 'barato'?", contexto: "Cuando algo cuesta poco", respuesta: "Rkhis", fonetica: "(rjís)", traduccion: "Barato" },
    { pregunta: "¿Cómo se dice 'un poco'?", contexto: "Para indicar una cantidad pequeña", respuesta: "Shwiya", fonetica: "(shuíya)", traduccion: "Un poco" },
    { pregunta: "¿Cómo se dice 'mucho'?", contexto: "Para intensificar una descripción", respuesta: "Bzaf", fonetica: "(bzaf)", traduccion: "Mucho" },
    { pregunta: "¿Cómo se dice 'agua'?", contexto: "Una bebida básica", respuesta: "Lma", fonetica: "(lma)", traduccion: "Agua" },
    { pregunta: "¿Cómo se dice 'pan'?", contexto: "Para acompañar el tajín", respuesta: "Khobz", fonetica: "(jobz)", traduccion: "Pan" },
    { pregunta: "¿Cómo se dice 'té'?", contexto: "Una bebida que suele llevar hierbabuena", respuesta: "Atay", fonetica: "(atái)", traduccion: "Té" },
    { pregunta: "¿Cómo se dice 'café'?", contexto: "Al pedir una bebida caliente", respuesta: "Qhwa", fonetica: "(k'hua)", traduccion: "Café" },
    { pregunta: "¿Cómo se dice 'leche'?", contexto: "Para acompañar el café", respuesta: "Hlib", fonetica: "(Hlib)", traduccion: "Leche" },
    { pregunta: "¿Cómo se dice 'azúcar'?", contexto: "Para endulzar una bebida", respuesta: "Skkar", fonetica: "(skár)", traduccion: "Azúcar" },
    { pregunta: "¿Cómo se dice 'quiero esto'?", contexto: "Al señalar un artículo", respuesta: "Bghit hadshi", fonetica: "(bghít hádshi)", traduccion: "Quiero esto" },
    { pregunta: "¿Cómo se dice 'está muy caro'?", contexto: "Para empezar a regatear", respuesta: "Ghali bzaf", fonetica: "(gháli bzaf)", traduccion: "Está muy caro" },
    { pregunta: "¿Cómo se dice 'quiero comprar pan'?", contexto: "En la panadería", respuesta: "Bghit nshri lkhobz", fonetica: "(bghít nshri ljobz)", traduccion: "Quiero comprar pan" },
    { pregunta: "¿Cómo se dice 'dame agua, por favor'?", contexto: "Para pedir una bebida", respuesta: "Atini lma, afak", fonetica: "(atíni lma afák)", traduccion: "Dame agua, por favor" },
    { pregunta: "¿Cómo se dice 'un té sin azúcar, por favor'?", contexto: "En la terraza de un café", respuesta: "Atay bla skkar, afak", fonetica: "(atái bla skár afák)", traduccion: "Un té sin azúcar, por favor" },
    { pregunta: "¿Cómo se dice 'la cuenta, por favor'?", contexto: "Al terminar de comer", respuesta: "Lhsab, afak", fonetica: "(lHsáb afák)", traduccion: "La cuenta, por favor" },

    // Lección 5 – Orientarse y pedir ayuda
    { pregunta: "¿Cómo se dice 'calle'?", contexto: "Al buscar una dirección", respuesta: "Zenqa", fonetica: "(zénka)", traduccion: "Calle" },
    { pregunta: "¿Cómo se dice 'camino o carretera'?", contexto: "Para indicar una ruta", respuesta: "Triq", fonetica: "(trik)", traduccion: "Camino o carretera" },
    { pregunta: "¿Cómo se dice 'aquí'?", contexto: "Para señalar tu ubicación", respuesta: "Hnaya", fonetica: "(hnáya)", traduccion: "Aquí" },
    { pregunta: "¿Cómo se dice 'allí'?", contexto: "Para señalar un lugar alejado", respuesta: "Temma", fonetica: "(témma)", traduccion: "Allí" },
    { pregunta: "¿Cómo se dice 'cerca'?", contexto: "A poca distancia", respuesta: "Qrib", fonetica: "(krib)", traduccion: "Cerca" },
    { pregunta: "¿Cómo se dice 'lejos'?", contexto: "A mucha distancia", respuesta: "Baid", fonetica: "(baíd)", traduccion: "Lejos" },
    { pregunta: "¿Cómo se dice 'todo recto'?", contexto: "Para indicar que hay que seguir de frente", respuesta: "Nishan", fonetica: "(nishán)", traduccion: "Todo recto" },
    { pregunta: "¿Cómo se dice 'gira a la derecha'?", contexto: "Indicaciones para el taxista", respuesta: "Dur ala limn", fonetica: "(dur ála límen)", traduccion: "Gira a la derecha" },
    { pregunta: "¿Cómo se dice 'gira a la izquierda'?", contexto: "Indicaciones para el taxista", respuesta: "Dur ala lisar", fonetica: "(dur ála lisár)", traduccion: "Gira a la izquierda" },
    { pregunta: "¿Cómo se dice 'para aquí, por favor'?", contexto: "Al llegar a tu destino en taxi", respuesta: "Wqef hna, afak", fonetica: "(ukéf hná afák)", traduccion: "Para aquí, por favor" },
    { pregunta: "¿Cómo se dice '¿Dónde está el mercado?'?", contexto: "Al buscar el zoco", respuesta: "Fin kayn ssuq?", fonetica: "(fin káien ssuk)", traduccion: "¿Dónde está el mercado?" },
    { pregunta: "¿Cómo se dice '¿Dónde está la estación?'?", contexto: "Para localizar la estación de transporte", respuesta: "Fin kayna lmahatta?", fonetica: "(fin káina lmaHátta)", traduccion: "¿Dónde está la estación?" },
    { pregunta: "¿Cómo se dice 'quiero ir al aeropuerto'?", contexto: "Al subir a un taxi", respuesta: "Bghit nmshi l lmtar", fonetica: "(bghít nmshi l lmtár)", traduccion: "Quiero ir al aeropuerto" },
    { pregunta: "¿Cómo se dice '¿Cuánto cuesta una noche?'?", contexto: "En la recepción de un hotel", respuesta: "Bshhal lila?", fonetica: "(bshHál líla)", traduccion: "¿Cuánto cuesta una noche?" },
    { pregunta: "¿Cómo se dice '¿Tenéis una habitación libre?'?", contexto: "Para preguntar por alojamiento", respuesta: "Andkum shi bit khawi?", fonetica: "(ándkum shi bit jáui)", traduccion: "¿Tenéis una habitación libre?" },
    { pregunta: "¿Cómo se dice '¿Hablas español? (a un hombre)'?", contexto: "Para buscar un idioma en común", respuesta: "Kathder sbanyoliya?", fonetica: "(katHder sbaniolía)", traduccion: "¿Hablas español? (a un hombre)" },
    { pregunta: "¿Cómo se dice 'habla despacio, por favor'?", contexto: "Si te cuesta seguir la conversación", respuesta: "Hder b shwiya, afak", fonetica: "(Hder b shuíya afák)", traduccion: "Habla despacio, por favor" },
    { pregunta: "¿Cómo se dice 'no sé'?", contexto: "Cuando desconoces la respuesta", respuesta: "Ma areftsh", fonetica: "(ma aréftsh)", traduccion: "No sé" },
    { pregunta: "¿Cómo se dice 'ayúdame, por favor'?", contexto: "Para pedir ayuda a una persona", respuesta: "Aawenni, afak", fonetica: "(aáuenni afák)", traduccion: "Ayúdame, por favor" },
    { pregunta: "¿Cómo se dice '¿Dónde está la farmacia más cercana?'?", contexto: "Al pedir indicaciones en el barrio", respuesta: "Fin kayna aqreb farmasiya?", fonetica: "(fin káina ákreb farmasía)", traduccion: "¿Dónde está la farmacia más cercana?" },
  ],

  test: [
    // Día 1
    { pregunta: "Alguien te saluda: 'As-salamu alaykum'. ¿Qué respondes?", opciones: ["Labas?", "Wa alaykum as-salam", "Mrhba bik", "Smiti"], correcta: 1, explicacion: "La respuesta al saludo islámico es siempre 'wa alaykum as-salam'. No hay alternativa." },
    { pregunta: "Quieres preguntar '¿estás bien?' de forma informal. ¿Qué dices?", opciones: ["Smiti?", "Mnin nta?", "Labas?", "Waxxa?"], correcta: 2, explicacion: "'Labas?' es el '¿qué tal?' más usado en el día a día." },
    { pregunta: "Alguien te dice 'labas?'. ¿Cuál es la respuesta más completa?", opciones: ["Mezyan", "Waxxa", "Labas hamdullah", "Ana men Isbaniya"], correcta: 2, explicacion: "'Labas hamdullah' es la respuesta estándar: 'bien, gracias a Dios'." },
    { pregunta: "Quieres presentarte. ¿Cuál es la frase correcta?", opciones: ["Mrhba bik", "Smiti Carlos", "Mnin nta", "Waxxa mezyan"], correcta: 1, explicacion: "'Smiti' significa 'me llamo'. Se sigue directamente del nombre." },
    { pregunta: "Un anfitrión marroquí te dice 'mrhba bik'. ¿Qué significa?", opciones: ["¿De dónde eres?", "¿Qué tal?", "Bienvenido", "Me llamo..."], correcta: 2, explicacion: "'Mrhba bik' es la bienvenida. Se puede responder también con 'mrhba bik'." },
    { pregunta: "Quieres confirmar algo con 'ok' o 'vale'. ¿Qué dices?", opciones: ["Mezyan", "Waxxa", "Labas", "Hamdullah"], correcta: 1, explicacion: "'Waxxa' es el 'vale' universal en Darija. Muy versátil." },

    // Día 2
    { pregunta: "Quieres pedir algo en una tienda. ¿Qué palabra añades al final?", opciones: ["Bslama", "Afak", "Ma fhemtsh", "Bla jemil"], correcta: 1, explicacion: "'Afak' es 'por favor'. Va al final de la petición." },
    { pregunta: "El tendero te dice 'shukran'. ¿Qué respondes?", opciones: ["Smeh liya", "Aawd men fadlek", "Bla jemil", "Nshufek mn baad"], correcta: 2, explicacion: "'Bla jemil' es 'de nada', la respuesta natural a shukran." },
    { pregunta: "Alguien habla muy rápido y no entiendes. ¿Qué dices?", opciones: ["Bslama", "Shukran bzaf", "Ma fhemtsh", "Afak"], correcta: 2, explicacion: "'Ma fhemtsh' significa 'no entiendo'. Simple y efectivo." },
    { pregunta: "Te vas del hotel. El recepcionista dice 'bslama'. ¿Tú respondes?", opciones: ["Shukran", "Allah ysalmek", "Bla jemil", "Smeh liya"], correcta: 1, explicacion: "'Allah ysalmek' es la respuesta a 'bslama'. Significa 'que Dios te guarde'." },
    { pregunta: "Quieres que alguien repita algo. ¿Cuál es la frase correcta?", opciones: ["Aawd men fadlek", "Bslama", "Tbark Allah", "Mrhba bik"], correcta: 0, explicacion: "'Aawd men fadlek' es 'repite por favor'. Esencial cuando necesitas tiempo." },
    { pregunta: "Quieres decir 'muchas gracias, de verdad'. ¿Qué dices?", opciones: ["Shukran", "Afak bzaf", "Shukran bzaf", "Bla jemil"], correcta: 2, explicacion: "'Shukran bzaf' añade 'bzaf' (mucho) para intensificar el agradecimiento." },

    // Día 3
    { pregunta: "¿Cuánto es 'khmsa' en número?", opciones: ["3", "7", "5", "9"], correcta: 2, explicacion: "'Khmsa' es 5. Recuerda: wahed(1), jooj(2), tlata(3), rbaa(4), khmsa(5)." },
    { pregunta: "Estás en el zoco. ¿Cómo preguntas el precio?", opciones: ["Shhal hadi?", "Labas?", "Daba?", "Lyoum?"], correcta: 0, explicacion: "'Shhal hadi?' significa '¿cuánto cuesta esto?'. La más útil del zoco." },
    { pregunta: "El vendedor dice 'mia'. ¿Cuánto es eso?", opciones: ["10", "1000", "100", "50"], correcta: 2, explicacion: "'Mia' es 100. 'Alf' es 1000 y 'ashra' es 10." },
    { pregunta: "Quieres decir 'mañana'. ¿Qué palabra usas?", opciones: ["Lyoum", "Daba", "Ghadda", "Bareh"], correcta: 2, explicacion: "'Ghadda' es mañana. 'Lyoum' es hoy y 'bareh' es ayer." },
    { pregunta: "El taxista pregunta cuándo parar. Quieres decir 'ahora'. ¿Qué dices?", opciones: ["Ghadda", "Daba", "Bekri", "Lyoum"], correcta: 1, explicacion: "'Daba' es 'ahora' o 'enseguida'. Muy usada con taxis y en el mercado." },
    { pregunta: "¿Cómo se dice '7' en Darija?", opciones: ["Stta", "Tmnya", "Sbaa", "Rbaa"], correcta: 2, explicacion: "'Sbaa' es 7. Stta=6, tmnya=8, rbaa=4." },
  ],

  dialogos: [
    {
      titulo: "Escena 1 — Primer encuentro en la calle",
      lineas: [
        { lado: "izq", hablante: "Tú", texto: "As-salamu alaykum!", fonetica: "(as-sálamu aláikum)", traduccion: "¡Hola!" },
        { lado: "der", hablante: "Local", texto: "Wa alaykum as-salam! Labas?", fonetica: "(wa aláikum as-salám! lábas?)", traduccion: "¡Y contigo la paz! ¿Qué tal?" },
        { lado: "izq", hablante: "Tú", texto: "Labas, hamdullah. Smiti [tu nombre].", fonetica: "(lábas, hamDullah. smíti...)", traduccion: "Bien, gracias a Dios. Me llamo..." },
        { lado: "der", hablante: "Local", texto: "Mrhba bik! Ana smiti Youssef.", fonetica: "(merHba bik! ana smíti Yussef)", traduccion: "¡Bienvenido! Yo me llamo Youssef." },
        { lado: "izq", hablante: "Tú", texto: "Mezyan! Mnin nta?", fonetica: "(mezián! mnin nta?)", traduccion: "¡Genial! ¿De dónde eres?" },
        { lado: "der", hablante: "Local", texto: "Ana men Marrakech. Waxxa?", fonetica: "(ana men Marrakech. uáxa?)", traduccion: "Soy de Marrakech. ¿Ok?" },
      ],
      consejo: "Este intercambio puede durar 2 minutos con solo estas frases. Los marroquíes aprecian que digas su nombre despacio y con atención."
    },
    {
      titulo: "Escena 2 — Entrando a una tienda",
      lineas: [
        { lado: "izq", hablante: "Tú", texto: "As-salamu alaykum!", fonetica: "(as-sálamu aláikum)", traduccion: "¡Hola!" },
        { lado: "der", hablante: "Tendero", texto: "Wa alaykum as-salam, mrhba!", fonetica: "(wa aláikum as-salám, merHba!)", traduccion: "¡Y contigo la paz, bienvenido!" },
        { lado: "izq", hablante: "Tú", texto: "Shukran bzaf.", fonetica: "(shúkran bzaf)", traduccion: "Muchas gracias." },
        { lado: "der", hablante: "Tendero", texto: "Bla jemil!", fonetica: "(bla jemil!)", traduccion: "¡De nada!" },
        { lado: "izq", hablante: "Tú", texto: "Bslama!", fonetica: "(beslama!)", traduccion: "¡Adiós!" },
        { lado: "der", hablante: "Tendero", texto: "Allah ysalmek!", fonetica: "(Allah isálmek!)", traduccion: "¡Que Dios te guarde!" },
      ],
      consejo: "Aunque no compres nada, despedirse con 'bslama' es lo correcto. La respuesta 'Allah ysalmek' te hace sonar muy natural."
    },
    {
      titulo: "Escena 3 — No entender algo",
      lineas: [
        { lado: "der", hablante: "Local", texto: "Labas? Kifash nta?", fonetica: "(lábas? kifásh nta?)", traduccion: "¿Qué tal? ¿Cómo estás?" },
        { lado: "izq", hablante: "Tú", texto: "Smeh liya, ma fhemtsh.", fonetica: "(sméh liya, ma fhémtsh)", traduccion: "Perdona, no entiendo." },
        { lado: "der", hablante: "Local", texto: "Labas? — mezyan?", fonetica: "(lábas? mezián?)", traduccion: "¿Bien? ¿estás bien?" },
        { lado: "izq", hablante: "Tú", texto: "Ah! Labas, hamdullah!", fonetica: "(ah! lábas, hamDullah!)", traduccion: "¡Ah! ¡Bien, gracias a Dios!" },
      ],
      consejo: "'Ma fhemtsh' con una sonrisa lo resuelve todo. Casi siempre la gente reformula o cambia al francés para ayudarte."
    },
    {
      titulo: "Escena 4 — Preguntar el precio en el zoco",
      lineas: [
        { lado: "izq", hablante: "Tú", texto: "As-salamu alaykum! Shhal hadi?", fonetica: "(as-sálamu aláikum! shhál hadi?)", traduccion: "¡Hola! ¿Cuánto cuesta esto?" },
        { lado: "der", hablante: "Vendedor", texto: "Mia w khmsin dirhum.", fonetica: "(mia w jmsín dirhum)", traduccion: "Ciento cincuenta dírhams." },
        { lado: "izq", hablante: "Tú", texto: "Ghali bzaf! Stta w sttín?", fonetica: "(ghali bzaf! stta w sttín?)", traduccion: "¡Muy caro! ¿Sesenta y seis?" },
        { lado: "der", hablante: "Vendedor", texto: "La la... mia wahed.", fonetica: "(la la... mia uáhed)", traduccion: "No no... ciento uno." },
        { lado: "izq", hablante: "Tú", texto: "Waxxa, tmanya w sttín afak.", fonetica: "(uáxa, tmanya w sttín afak)", traduccion: "Vale, sesenta y ocho, por favor." },
        { lado: "der", hablante: "Vendedor", texto: "Wakha! Shukran.", fonetica: "(uáxa! shúkran)", traduccion: "¡Ok! Gracias." },
      ],
      consejo: "El regateo es un ritual. La primera cifra es siempre alta — contraoferta con la mitad y negocia desde ahí. Sonríe siempre."
    },
    {
      titulo: "Escena 5 — Despedirse del riad",
      lineas: [
        { lado: "izq", hablante: "Tú", texto: "Bslama! Shukran bzaf 3la kull haja.", fonetica: "(beslama! shúkran bzaf 3la kull haja)", traduccion: "¡Adiós! Gracias por todo." },
        { lado: "der", hablante: "Anfitrión", texto: "Allah ysalmek! Tbark Allah 3lik.", fonetica: "(Allah isálmek! tbárk Allah 3lik)", traduccion: "¡Que Dios te guarde! Que Dios te bendiga." },
        { lado: "izq", hablante: "Tú", texto: "Nshufek mn baad, inshallah.", fonetica: "(nshúfek mn báad, inshAllah)", traduccion: "Hasta luego, si Dios quiere." },
      ],
      consejo: "Añadir 'inshallah' a 'nshufek mn baad' es un toque muy local. Indica que respetas que el futuro es incierto."
    },
  ]
};
