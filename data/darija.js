const DARIJA = {
  meta: {
    nombre: "Darija",
    subtitulo: "Árabe marroquí · Días 1–3",
    flag: "🇲🇦",
    color: "darija",
  },

  flashcards: [
    // Día 1 – Saludos y presentación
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

    // Día 2 – Cortesía y despedidas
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

    // Día 3 – Números y tiempo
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
        { lado: "izq", hablante: "Tú", darija: "As-salamu alaykum!", fonetica: "(as-sálamu aláikum)", traduccion: "¡Hola!" },
        { lado: "der", hablante: "Local", darija: "Wa alaykum as-salam! Labas?", fonetica: "(wa aláikum as-salám! lábas?)", traduccion: "¡Y contigo la paz! ¿Qué tal?" },
        { lado: "izq", hablante: "Tú", darija: "Labas, hamdullah. Smiti [tu nombre].", fonetica: "(lábas, hamDullah. smíti...)", traduccion: "Bien, gracias a Dios. Me llamo..." },
        { lado: "der", hablante: "Local", darija: "Mrhba bik! Ana smiti Youssef.", fonetica: "(merHba bik! ana smíti Yussef)", traduccion: "¡Bienvenido! Yo me llamo Youssef." },
        { lado: "izq", hablante: "Tú", darija: "Mezyan! Mnin nta?", fonetica: "(mezián! mnin nta?)", traduccion: "¡Genial! ¿De dónde eres?" },
        { lado: "der", hablante: "Local", darija: "Ana men Marrakech. Waxxa?", fonetica: "(ana men Marrakech. uáxa?)", traduccion: "Soy de Marrakech. ¿Ok?" },
      ],
      consejo: "Este intercambio puede durar 2 minutos con solo estas frases. Los marroquíes aprecian que digas su nombre despacio y con atención."
    },
    {
      titulo: "Escena 2 — Entrando a una tienda",
      lineas: [
        { lado: "izq", hablante: "Tú", darija: "As-salamu alaykum!", fonetica: "(as-sálamu aláikum)", traduccion: "¡Hola!" },
        { lado: "der", hablante: "Tendero", darija: "Wa alaykum as-salam, mrhba!", fonetica: "(wa aláikum as-salám, merHba!)", traduccion: "¡Y contigo la paz, bienvenido!" },
        { lado: "izq", hablante: "Tú", darija: "Shukran bzaf.", fonetica: "(shúkran bzaf)", traduccion: "Muchas gracias." },
        { lado: "der", hablante: "Tendero", darija: "Bla jemil!", fonetica: "(bla jemil!)", traduccion: "¡De nada!" },
        { lado: "izq", hablante: "Tú", darija: "Bslama!", fonetica: "(beslama!)", traduccion: "¡Adiós!" },
        { lado: "der", hablante: "Tendero", darija: "Allah ysalmek!", fonetica: "(Allah isálmek!)", traduccion: "¡Que Dios te guarde!" },
      ],
      consejo: "Aunque no compres nada, despedirse con 'bslama' es lo correcto. La respuesta 'Allah ysalmek' te hace sonar muy natural."
    },
    {
      titulo: "Escena 3 — No entender algo",
      lineas: [
        { lado: "der", hablante: "Local", darija: "Labas? Kifash nta?", fonetica: "(lábas? kifásh nta?)", traduccion: "¿Qué tal? ¿Cómo estás?" },
        { lado: "izq", hablante: "Tú", darija: "Smeh liya, ma fhemtsh.", fonetica: "(sméh liya, ma fhémtsh)", traduccion: "Perdona, no entiendo." },
        { lado: "der", hablante: "Local", darija: "Labas? — mezyan?", fonetica: "(lábas? mezián?)", traduccion: "¿Bien? ¿estás bien?" },
        { lado: "izq", hablante: "Tú", darija: "Ah! Labas, hamdullah!", fonetica: "(ah! lábas, hamDullah!)", traduccion: "¡Ah! ¡Bien, gracias a Dios!" },
      ],
      consejo: "'Ma fhemtsh' con una sonrisa lo resuelve todo. Casi siempre la gente reformula o cambia al francés para ayudarte."
    },
    {
      titulo: "Escena 4 — Preguntar el precio en el zoco",
      lineas: [
        { lado: "izq", hablante: "Tú", darija: "As-salamu alaykum! Shhal hadi?", fonetica: "(as-sálamu aláikum! shhál hadi?)", traduccion: "¡Hola! ¿Cuánto cuesta esto?" },
        { lado: "der", hablante: "Vendedor", darija: "Mia w khmsin dirhum.", fonetica: "(mia w jmsín dirhum)", traduccion: "Ciento cincuenta dírhams." },
        { lado: "izq", hablante: "Tú", darija: "Ghali bzaf! Stta w sttín?", fonetica: "(ghali bzaf! stta w sttín?)", traduccion: "¡Muy caro! ¿Sesenta y seis?" },
        { lado: "der", hablante: "Vendedor", darija: "La la... mia wahed.", fonetica: "(la la... mia uáhed)", traduccion: "No no... ciento uno." },
        { lado: "izq", hablante: "Tú", darija: "Waxxa, tmanya w sttín afak.", fonetica: "(uáxa, tmanya w sttín afak)", traduccion: "Vale, sesenta y ocho, por favor." },
        { lado: "der", hablante: "Vendedor", darija: "Wakha! Shukran.", fonetica: "(uáxa! shúkran)", traduccion: "¡Ok! Gracias." },
      ],
      consejo: "El regateo es un ritual. La primera cifra es siempre alta — contraoferta con la mitad y negocia desde ahí. Sonríe siempre."
    },
    {
      titulo: "Escena 5 — Despedirse del riad",
      lineas: [
        { lado: "izq", hablante: "Tú", darija: "Bslama! Shukran bzaf 3la kull haja.", fonetica: "(beslama! shúkran bzaf 3la kull haja)", traduccion: "¡Adiós! Gracias por todo." },
        { lado: "der", hablante: "Anfitrión", darija: "Allah ysalmek! Tbark Allah 3lik.", fonetica: "(Allah isálmek! tbárk Allah 3lik)", traduccion: "¡Que Dios te guarde! Que Dios te bendiga." },
        { lado: "izq", hablante: "Tú", darija: "Nshufek mn baad, inshallah.", fonetica: "(nshúfek mn báad, inshAllah)", traduccion: "Hasta luego, si Dios quiere." },
      ],
      consejo: "Añadir 'inshallah' a 'nshufek mn baad' es un toque muy local. Indica que respetas que el futuro es incierto."
    },
  ]
};
