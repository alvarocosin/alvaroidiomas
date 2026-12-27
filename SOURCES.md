# Francés de Álvaro Idiomas

La selección reúne 392 entradas léxicas y 108 expresiones o construcciones. Está pensada para retomar el francés desde A1, afianzar A2 y practicar algunas estructuras de B1 en las últimas escenas. El orden responde a situaciones comunicativas. No es una clasificación estadística de las 500 palabras más frecuentes.

## Fuentes consultadas

- [Lexique](https://www.lexique.org/) de Boris New y Christophe Pallier. Se descargó [Lexique 4.15](https://www.lexique.org/databases/Lexique/Lexique415.zip) y se consultaron el fichero tabulado `Lexique4.15.txt`, el README y la licencia. La referencia indicada en el paquete es New, Pallier, Schalchli, Bourggin y Gimenes (2026), *Lexique 4: a major upgrade of the « Lexique » French Lexical Database*. El corpus de subtítulos sirve como aproximación al habla cotidiana. Incluye diálogos de ficción y puede sobrerrepresentar temas propios del cine.
- [Éduscol, tabla jerárquica de frecuencias del francés escrito](https://eduscol.education.fr/document/15655/download), Ministerio de Educación francés, lista de Étienne Brunet. Se consultó el PDF completo. Recoge textos de los siglos XIX y XX. Se usó para contrastar la presencia de las palabras en lengua escrita. No se distribuyen la tabla, su orden ni sus recuentos.

## Selección y comprobación

1. Se agruparon las formas de Lexique por `4_Lemme` y se ordenaron candidatos según `12_FreqLemme`. Para explorar grafías con varias entradas se tomó el mayor valor disponible por lema, sin sumar las frecuencias repetidas de las formas conjugadas. Se examinaron por separado los candidatos presentes y ausentes de la lista escrita de Éduscol.
2. Se dio prioridad a verbos productivos, pronombres y palabras frecuentes en ambas fuentes. Se conservaron también usos conversacionales como *merci*, *bonjour* o *boulot* y vocabulario necesario para tareas concretas como comprar un billete. La selección temática y el registro prevalecen sobre un umbral de frecuencia.
3. Para el cruce se quitaron artículos y marcas reflexivas iniciales, se normalizaron mayúsculas y la grafía œ/oe, y se consultó *parent* para *les parents*. En los ejemplos verbales se contrastaron las formas con `1_Mot` y su lema. Se revisaron los géneros en contexto, en particular cuando la misma forma admite varios sentidos.
4. Cada fila en `data/frances.js` termina con un código que se expande en `source`. Las 302 filas **LE** tienen coincidencia léxica en ambas fuentes y las 90 **L** en Lexique. La coincidencia se refiere al lema o grafía, sin atribuir a la fuente la acepción concreta, categoría didáctica ni traducción. Las 108 **P** se eligieron por su utilidad comunicativa. No se les asignó una frecuencia a partir de sus componentes.

## Elaboración y reutilización

La selección, la secuencia de lecciones, los ejemplos, las traducciones, las preguntas, las explicaciones y los diálogos se elaboraron para este proyecto. Los ejercicios reutilizan los grupos de cuatro tarjetas de cada lección, con dos preguntas gramaticales adicionales de elaboración individual. Las voces proceden del sistema de síntesis del navegador.

Lexique se publica bajo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). El material lingüístico de francés de `data/frances.js`, incluida la selección adaptada, se comparte bajo esa misma licencia. Al redistribuirlo, conserva la atribución, el enlace a la licencia e indica los cambios. Esta declaración se limita al contenido lingüístico francés.

## Mantenimiento

- Cada llamada a `leccion` aporta el número, el título, veinte filas, dos ejercicios, una escena y sus turnos alternos. Las filas contienen identificador estable, categoría, francés, español, ejemplo, traducción y procedencia. Para ampliar el curso añade nuevas lecciones con identificadores inéditos sin renumerar las anteriores. Conserva grupos de cuatro alternativas inequívocas y usa la expresión de la fila 17 literalmente en su ejemplo para el hueco.
- Una tarjeta se considera estudiada al valorarla y aprendida cuando alcanza el nivel 5 (30 días) o superior. «Aprendida» la lleva al intervalo de 90 días. «Difícil» cuenta como recuerdo con esfuerzo. «No la sé» registra un error y programa el repaso a los 10 minutos. Las fechas se guardan en milisegundos desde la época Unix.
- Una lección se completa al valorar todas sus tarjetas. Los aciertos del test incluyen todos los intentos y las repeticiones. Los diálogos se marcan manualmente. El repaso del día reúne fichas vencidas del curso y personales. Al abrir una lección se muestran sus tarjetas nuevas y vencidas en orden, del español al francés. El progreso y el vocabulario personal se guardan en localStorage, solo en ese navegador y origen.
- Ejecuta `node tests/frances.mjs` desde la raíz con Node 22.17 o posterior. Al ampliar el curso actualiza los recuentos esperados y las soluciones de gramática. Para probar en local sirve la carpeta por HTTP, por ejemplo con `python3 -m http.server 8000`. La web publicada sigue siendo estática.
