# Documentación del proyecto · Psicopatología clínica de infancia y adolescencia

Qué se construyó, con qué criterios, qué falta y cómo verificarlo. Sirve para retomar el trabajo sin reconstruir el contexto.

## Qué es

Una guía de estudio de una sola página para la unidad curricular **Psicopatología clínica de infancia y adolescencia** (Facultad de Psicología, Udelar), 5.º semestre. Lectores: estudiantes de grado que ya vieron a Freud y no conocen la clínica con niños. Objetivo: entender los temas y poder responder las evaluaciones, que son preguntas abiertas y viñetas.

**Programa.** El de 2026. Cuando se publique otro, hay que comparar módulos, bibliografía y evaluación, y actualizar la portada, `#evaluacion` y `#bibliografia`.

URL: `https://pasquinell.github.io/psicopatologia-clinica-de-infancia-y-adolescencia/` (repo `Pasquinell/psicopatologia-clinica-de-infancia-y-adolescencia`, Pages desde `main` / raíz).

## Archivos

| Ruta | Qué es |
|---|---|
| `index.html` | El sitio completo: HTML, CSS y JS inline. **Se genera** con `trabajo/build.py`. |
| `img/` | 21 obras de Wikimedia Commons, en dominio público o CC0. Créditos en `README.md` y en el pie de la página. |
| `doc/tools/check.py` | Chequeos estáticos. |
| `doc/tools/cdp.mjs` | Pruebas en Chrome headless: diagramas, scroll real y estabilidad en tablet. |
| `trabajo/` | **Fuente de edición, fuera de git.** Conviene tener copia de respaldo. |

### Cómo se arma

`python3 -I trabajo/build.py` concatena `parts/00_head.html` (CSS y `--vh`), `parts/10_intro.html`, `blocks/*.html` en orden alfabético, `parts/95_*.html` (cierre) y `parts/99_tail.html` (JS). Rellena el mapa desde los atributos de los bloques y el glosario desde `lex/*.tsv`. Las obras salen de `arte.tsv`: portada, una por módulo, una en el cierre y seis pausas. Con `units=6 out=RUTA` arma un módulo solo. `trabajo/SPEC.md` es la especificación de los bloques.

`python3 trabajo/mk_readme.py` arma este archivo.

**Regla.** Mientras exista `trabajo/`, se edita ahí y se regenera. Si se pierde, `index.html` pasa a ser la fuente única y se edita directamente.

## Estructura

Los módulos llevan el número del programa, que pasa del IX al XI: **no hay módulo X**. Ids: módulo `uN`, bloque `bKK` (01 a 56, numeración global), repaso `rN`. El cierre es `#cierre`, con `data-u="c"`.

- **Inicio:** `portada`, `como-usar`, `evaluacion`, `mapa`.
- **Módulo I · Fundamentos** (`u1`): b01 Un campo propio ★ · b02 Fenómeno, síndrome y síntoma · b03 Sufrimiento, diagnóstico y patologización ★ · b04 Tres maneras de mirar · r1
- **Módulo II · Constitución psíquica y subjetividad** (`u2`): b05 ¿Qué es «eso» llamado infancia? · b06 Constitución psíquica y producción de subjetividad ★ · b07 Cómo se arma un psiquismo con otros ★ · b08 Época, vínculos y sufrimiento ★ · r2
- **Módulo III · Diagnóstico** (`u3`): b09 Diagnosticar no es etiquetar ★ · b10 Síntoma y trastorno ★ · b11 Padres, escuela y medio · b12 Medicar, medicalizar y mirar los recursos · r3
- **Módulo IV · Patologías graves** (`u4`): b13 Qué quiere decir «grave» ★ · b14 Autismo: la lógica de las defensas ★ · b15 Autismo y otras psicosis infantiles ★ · b16 Con qué se confunde y de qué depende ★ · r4
- **Módulo V · Neurosis** (`u5`): b17 Angustia, miedo, terror y fobia · b18 Fobias arcaicas y edípicas ★ · b19 Inhibición, obsesión e histeria · b20 Pensar una viñeta: la nena que ordena ★ · r5
- **Módulo VI · Depresión en la infancia** (`u6`): b21 Una palabra, dos cosas ★ · b22 Separación, sufrimiento y duelo · b23 Los dinamismos de la depresión ★ · b24 Cómo se muestra según la edad · r6
- **Módulo VII · Aprendizaje** (`u7`): b25 Aprender es un trabajo psíquico ★ · b26 Simbolizar: ausencia y presencia ★ · b27 De la constitución psíquica al pensamiento ★ · b28 Cuando no se aprende: vertientes y escuela · r7
- **Módulo VIII · Inquietud y atención** (`u8`): b29 Cuerpos inquietos · b30 Atender y moverse ★ · b31 De la pregunta al rótulo ★ · b32 Diagnosticar, medicar, intervenir · r8
- **Módulo IX · Cuerpo, vínculo y ley** (`u9`): b33 El control de esfínteres · b34 Encopresis ★ · b35 Enuresis · b36 Niños desafiantes ★ · r9
- **Módulo XI · Violencias** (`u11`): b37 Qué es maltrato · b38 Las marcas en la constitución psíquica ★ · b39 Confusión de lenguas y desmentida ★ · b40 Abuso y explotación sexual · b41 Bullying: una escena con cuatro lugares · r11
- **Módulo XII · Adolescencia I: cuerpo, depresión y alimentación** (`u12`): b42 El cuerpo como escenario · b43 Reorganización subjetiva ★ · b44 ¿No hay adolescencia sin depresión? ★ · b45 Cómo se muestra la depresión adolescente ★ · b46 Bulimia y anorexia nerviosa ★ · r12
- **Módulo XIII · Adolescencia II: patologías del acto** (`u13`): b47 Actuar: qué dice y qué evita un acto ★ · b48 Conductas de riesgo · b49 Autolesiones ★ · b50 Adicciones y desarrollo ★ · r13
- **Módulo XIV · Riesgo suicida** (`u14`): b51 Ideación, intento y suicidio · b52 Cómo interactúan los factores de riesgo ★ · b53 Del pensamiento al acto · b54 Infancia: cuando el accidente se repite · b55 Señales y sostén ★ · r14
- **Cierre:** b56 taller · `simulacro` · `glosario-s` · `bibliografia`.

Anatomía de un bloque: contexto y problema (`.cols2`), uno o más `.scrolly`, desarrollo, ficha de cinco campos (`.ficha`, obligatoria con `data-cuadro`), caso ficticio (`.call.caso` con `.tri`), recuadros, `.errores`, `.practica`, `.fuentes`. `check.py` la controla.

## Decisiones

- **Un bloque por problema**, no por autor ni por texto. El orden es el del programa.
- **Ficha con cinco campos** (cómo se presenta, edad y evolución, cómo se entiende, con qué se confunde, qué mirar en el entorno) en los bloques que presentan un cuadro o un motivo de consulta, para poder compararlos.
- **Comparaciones** con los mismos criterios en las dos columnas, para los pares que se preguntan: constitución psíquica y producción de subjetividad, diagnóstico y etiqueta, síntoma y trastorno, las dos lecturas del autismo, fobias arcaicas y edípicas, depresión del desarrollo y patológica.
- **Procedencia** en cada afirmación importante, con autor y página (`.fte`). Los autores que se conocen a través de otro texto se citan así.
- **Casos** propios y ficticios, con lo observado, lo inferido y lo que falta saber.
- **Práctica** con las consignas conservadas de evaluaciones anteriores. Las que no salen de ahí dicen «Para practicar». Del módulo IX no se conserva ninguna.
- **Bloques con ★**: temas que se repiten en esas consignas o que sostienen a otros. Son pocas consignas: el énfasis es orientativo.
- **Temas sensibles**: sin métodos, sin detalles, sin cifras. En b38, b40, b49, b52 y b55 hay un recuadro con teléfonos de ayuda, tomados de páginas oficiales en diciembre de 2026 ([Línea Vida](https://www.gub.uy/tramites/campana-nacional-prevencion-suicidio-vivir-importa-hagamos-red) y su [horario](https://www.gub.uy/presidencia/comunicacion/noticias/estado-uruguayo-brinda-atencion-telefonica-especializada-para-prevencion-del), [Línea Azul](https://www.gub.uy/tramites/linea-azul)). Hay que revisarlos cada año.
- **Ley.** Solo se cita el Código de la Niñez y la Adolescencia, cap. XI, en el texto oficial de [IMPO](https://www.impo.com.uy/bases/codigo-ninez-adolescencia/17823-2004), leído en diciembre de 2026.
- **«La madre».** Los textos clásicos la nombran como única responsable del cuidado. La guía habla de quien cumple la función, y conserva «madre» cuando expone a un autor.

## Material pendiente

Bibliografía obligatoria que todavía no está incorporada. En la página se ve como un recuadro; en el código, entre los comentarios `PENDIENTE:INICIO` y `PENDIENTE:FIN` con el mismo ID.

| ID | Referencia | Bloque | Qué cubre hoy el sitio | Qué falta |
|---|---|---|---|---|
| `janin-avatares` | Janin, B. (2011), *El sufrimiento psíquico en los niños*, Noveduc: Introducción (pp. 9-14) y Avatares de la constitución psíquica (pp. 15-18) | b03 | Qué estudia la psicopatología infantil y las vías para pensarla, con Janin (2003, 2007 y 2011, caps. 3, 6 y 7), Muniz y Punta Rodulfo | Cómo presenta Janin el sufrimiento psíquico y la psicopatología infantil al abrir su libro |
| `janin-avatares-2` | La misma obra: Avatares de la constitución psíquica y psicopatología infantil (pp. 18-32) | b07 | La constitución psíquica con Bleichmar (1996 y 2001) y con Janin (2002, 2003 y 2011, pp. 64, 150 y 224) | El recorrido de Janin por la constitución psíquica |
| `pinto-depresion` | León Pinto, S. (2007), *Depresión infantil y psicoanálisis*, VIII Congreso Chileno de Psicoterapia, Viña del Mar | b21 | La comparación entre depresión del desarrollo y patológica, con Marcelli y De Ajuriaguerra, Donzino, Casas de Pereda, y Bruno y Sosa | Cómo ordena el autor las dos depresiones y a qué autores acude |

Para incorporar un texto:

1. Leerlo y tomar nota de las páginas de cada idea y de cada cita.
2. En `trabajo/blocks/` (o en `index.html` si `trabajo/` no existe), buscar `PENDIENTE:INICIO` con su ID y reemplazar todo hasta `PENDIENTE:FIN`, comentarios incluidos, por el contenido nuevo.
3. Si queda solo una parte pendiente, dejar el recuadro con la referencia que falta y el mismo ID.
4. Actualizar `.fuentes` del bloque, la tabla de `#bibliografia`, el aviso de la portada (`#faltan-textos`, en `parts/10_intro.html`) y esta tabla.
5. Regenerar, correr las verificaciones y publicar.

Un hueco nuevo usa el mismo formato con otro ID. `check.py` controla que los tres lugares coincidan.

## Banco de consignas

Consignas de parciales y exámenes de años anteriores, agrupadas, y el bloque donde está la respuesta desarrollada. `check.py` exige que las 38 tengan respuesta (`data-q` en cada `details.preg`).

| Código | Consigna (año) | Se responde en |
|---|---|---|
| Q01 | Defina psicopatología de la infancia y la adolescencia (sin fecha, lista de examen 2026) | b01 |
| Q02 | Por qué se hace foco en el sufrimiento psíquico cuando hablamos de psicopatología de infancia y adolescencia (2023-2024, lista de examen 2026) | b03 |
| Q03 | Cómo se puede observar el sufrimiento psíquico en el niño (sin fecha) | b03 |
| Q04 | A qué se llama patologización de la infancia y la adolescencia (sin fecha) | b03 |
| Q05 | Diferencia entre constitución psíquica y producción de subjetividad (sin fecha, lista de examen 2026) | b06 |
| Q06 | Según Silvia Bleichmar, qué papel juega la asimetría en los vínculos padre/madre-hijes en la producción subjetiva (parcial 2020) | b07 |
| Q07 | Enumere características actuales de la infancia y explicite las condiciones que generan sufrimiento (sin fecha) | b08 |
| Q08 | Explique los indicadores de riesgo de patología en la infancia que se observan a nivel vincular (sin fecha) | b08 |
| Q09 | Desarrolle la noción de diagnóstico psicopatológico, alcances y limitaciones (examen 2022) | b09 |
| Q10 | Diferencias entre diagnóstico y etiqueta psicodiagnóstica (2023-2024) | b09 |
| Q11 | Diferencia y conceptualización de síntoma y trastorno (sin fecha, lista de examen 2026) | b10 |
| Q12 | Viñeta de un niño de 10 años: incidencia de los discursos institucionales en su sufrimiento y su posición subjetiva (parcial 2020) | b11 |
| Q13 | Indicadores de patología grave en la primera infancia, enumere y fundamente (sin fecha) | b13 |
| Q14 | Formulación psicodinámica del autismo grave y sus características (sin fecha, lista de examen 2026) | b14 |
| Q15 | Por qué los autismos son considerados una patología grave (2023-2024) | b13 |
| Q16 | Importancia del proceso de simbolización en el desarrollo de los niños autistas (2023-2024) | b14 |
| Q17 | El autismo, entre «un ser inerte sin deseo» y «una máquina que resiste a significar»: distinga y desarrolle (2023-2024) | b14 |
| Q18 | De qué depende la evolución clínica de un niño con indicadores de patología grave (2023-2024) | b16 |
| Q19 | Con qué cuadros psicopatológicos u orgánicos puede confundirse el autismo a temprana edad (2023-2024) | b16 |
| Q20 | Viñeta de una niña de 4 años: caracterice, desarrolle hipótesis y fundamente (examen 2022) | b20 |
| Q21 | Diferencie las fobias del período edípico de las más arcaicas (2023-2024) | b18 |
| Q22 | Explique los dinamismos que subyacen a la depresión en la infancia (sin fecha, lista de examen 2026) | b23 |
| Q23 | Diferencie la depresión como signo del desarrollo emocional de la depresión como desorden psicopatológico (2023-2024) | b21 |
| Q24 | Qué son las dificultades de aprendizaje (sin fecha) | b28 |
| Q25 | Importancia de la simbolización para el aprendizaje y qué dificultades trae su alteración (sin fecha, lista de examen 2026) | b26 |
| Q26 | Cómo está relacionado el aprendizaje con la constitución psíquica (sin fecha, lista de examen 2026) | b27 |
| Q27 | Qué condiciones psíquicas son necesarias para el aprendizaje escolar y por qué aprender es un trabajo psíquico (2023-2024) | b25 |
| Q28 | Fundamente metapsicológicamente, según Beatriz Janin, por qué la hiperactividad se asocia a la desatención (parcial 2020, sin fecha, lista de examen 2026) | b30 |
| Q29 | Qué consecuencias acarrea tomar la desatención como categoría diagnóstica ignorando otras problemáticas (sin fecha) | b31 |
| Q30 | Distintos autores plantean la atención como una función del yo: explique y fundamente (2023-2024) | b30 |
| Q31 | Qué impacto genera el maltrato infantil en la constitución psíquica (2023-2024, lista de examen 2026) | b38 |
| Q32 | Marcelli y Braconnier afirman que no hay adolescentes sin depresión: explique con cuatro elementos del desarrollo esperable (2023-2024) | b44 |
| Q33 | A qué se llama reorganización subjetiva en la adolescencia (2023-2024) | b43 |
| Q34 | Signos y síntomas de la bulimia nerviosa (sin fecha, lista de examen 2026) | b46 |
| Q35 | Mencione manifestaciones de la depresión adolescente y fundamente (lista de examen 2026) | b45 |
| Q36 | De qué forma se asocian los aspectos evolutivos de la adolescencia con las adicciones (examen 2022) | b50 |
| Q37 | Por qué las patologías del acto no deben entenderse solo como conductas impulsivas (lista de examen 2026) | b47 |
| Q38 | Cómo interactúan los factores de riesgo en los intentos de autoeliminación y suicidios adolescentes (2023-2024, lista de examen 2026) | b52 |

## Decisiones de contenido por módulo

Qué se decidió cuando las fuentes no coinciden, usan un vocabulario de época o no desarrollan lo que pide el programa.

- **b01–b04, perspectivas**
  - *Definición de psicopatología infantil (b01).* Ningún texto obligatorio trae una de manual. La que se da es de la guía, y el bloque lo dice.
  - *Seis vías (b03).* El orden es propio, armado con Muniz (2013, 2015) y Janin (2007; 2011, caps. 3, 6 y 7).
  - *Tres modelos (b04).* La tríada es del programa. La tabla y los riesgos de cada mirada son de la guía. El modelo médico está descrito sobre todo por sus críticos.
  - *Pereña.* El programa da 2010, 31(10), 255-262. El artículo es de 2011, 31(110), 255-269, y así se cita.
- **b05–b08, constitución psíquica y subjetividad**
  - *Constitución y producción (b06).* La distinción es de Bleichmar (2001). No se proyecta sobre su texto de 1996.
  - *Indicadores (b08).* Ningún obligatorio trae la lista. Se armó con Bleichmar (1996), Janin (2002, 2003, 2011), Muniz (2013) y Marcelli y De Ajuriaguerra (pp. 292-293).
- **b09–b12, diagnóstico**
  - *Medicar y medicalizar (b12).* La distinción es del programa. Medicalizar se apoya en Muniz y Punta Rodulfo; las condiciones para medicar, en Tallis (2004). Sin nombres de fármacos ni dosis.
  - *Dos textos de Bleichmar de 1995.* Uno está en Schlemenson (comp.) y otro en Sigal de Rosenberg (comp.). En b11 y b12 se usa el segundo; en b10 y b27, el primero.
- **b13–b16, autismo y psicosis**
  - La lectura psicoanalítica se presenta fechada. «Condición del neurodesarrollo» se apoya en Press (2014, p. 71), sin criterios ni cifras.
  - La vivencia de los padres se da como observación clínica y no como causa. El quinto factor de pronóstico (Bender, en Marcelli, p. 312) se da como asociación.
  - Prevalencias, tasas genéticas y porcentajes de evolución del manual: omitidos por ser de época.
- **b17–b20, neurosis**
  - *Fobias arcaicas y edípicas (b18).* La comparación es propia, sobre Marcelli y De Ajuriaguerra (pp. 339-343). Janin no usa «arcaicas».
  - *Contrainvestidura (b18).* Se usa en lugar de «contracatexis», con aclaración.
  - Se omite la edad de inicio de la fobia de Juanito, porque los textos no coinciden. Tampoco se repite el pasaje de Marcelli y De Ajuriaguerra que une el cambio de teoría de la angustia (1926) con el abandono de la teoría de la seducción, muy anterior.
- **b21–b24, depresiones**
  - *Depresión estructural (b21).* Ningún texto leído usa esa expresión: se define con el sentido del título del programa. La comparación con la patológica es propia.
- **b25–b28, simbolización y aprendizaje**
  - Las tres consignas ★ se reparten así: condiciones y trabajo psíquico (b25), simbolización y su alteración (b26), aparato que piensa, inhibición y trastorno (b27). El repaso las compara.
- **b29–b32, movimiento y atención**
  - *Excitación y atención (b30).* El orden de ocho pasos es de la guía; el nexo central es de Janin (2007, p. 4). La comparación entre Janin y Tallis (b31) es propia.
  - Las afirmaciones farmacológicas de Tallis son de 2004, y se dice.
- **b33–b36, conducta y esfínteres**
  - Casi todo el módulo sale de un solo libro (Janin, 2011, caps. 4 y 7). b35 avisa que la bibliografía leída no trae otra postura sobre el tratamiento.
  - *Enuresis primaria (b35).* Janin la ubica entre los trastornos en la estructuración (p. 180) y también dice que aparece a menudo en niños sin problemas severos (p. 173). Se sostienen las dos afirmaciones.
- **b37–b41, violencia**
  - Sin ficha en b37 y b40: «Cómo se presenta» se leería como una lista de indicadores, y los signos no prueban un abuso (Save the Children, 2012, p. 16).
  - *Desmentida (b39).* La palabra no está en la traducción de Ferenczi (1933). Se atribuye a Osmo y Kupermann.
  - *Ley (b40).* Solo se afirma lo que dicen los arts. 123, 124 y 126 del Código. No se afirma un deber general de denuncia, porque el capítulo leído no lo enuncia.
  - No se publican los factores de riesgo «por parte del niño» de Alarcón y otros.
- **b42–b46, adolescencia**
  - *Reorganización subjetiva (b43).* La expresión está en Almagro y Caporale (2018, pp. 15 y 17), sin definición. La definición es de la guía.
  - *Frase del examen sobre la depresión (b45).* La consigna afirma lo que en Marcelli y Braconnier (p. 264) es una hipótesis. Se conserva como se tomó y la respuesta lo corrige.
  - Se escribe «Russell», aunque la edición leída imprime «Russel» (p. 169).
  - Sin cifras de peso, calorías ni mortalidad, y sin conductas compensatorias.
- **b47–b50, actos, cuerpo y tecnologías**
  - *Acting out y paso al acto (b47).* La comparación es de la guía. Marcelli y Braconnier usan «acting out» también fuera del tratamiento (pp. 103 y 105), y se avisa.
  - Se escribe «autolesión» en lugar de «automutilación», con aviso.
  - *Tecnologías (b50).* Las cuatro áreas son de Ortiz Frágola (p. 341). La función asignada a cada una es de la guía. Los datos de Hernanz son de 2015.
- **b51–b55, suicidio**
  - Preguntar por la ideación no la induce: se atribuye siempre a Pérez Barrero (1999, pp. 197 y 214).
  - *Identidad sexual (b52).* La lista de Casullo (p. 175) la menciona como factor. Se reformula como rechazo y marginación, según su p. 178.
  - Omitidos: medios, porcentajes, puntajes de guías, casos con desenlace y frases culpabilizantes.

## Afirmaciones no contrastadas con el original

Se apoyan en otro texto, en conocimiento general o en una elaboración propia. En la página van sin ⚑ y, si hace falta, con reserva.

- **Autores leídos a través de otros.** Freud, Husserl, Jones, Castel, Lacan y Ricardo Rodulfo (módulo I); Ariès y deMause (II); Kanner, Tustin, Meltzer, Bick, Bion, Mahler, Bender, Lebovici, Ribas y Soler (IV); Aulagnier (V); Freud y Klein (VI); Winnicott (VII); Abraham, Ferenczi, Fain, Diatkine, Hersov, Kreisler y otros (IX); Anna Freud, Frankel y Sabourin (XI); Blos, Erikson, Aberastury y Knobel (XII); Lacan (XIII).
- **Definiciones generales, sin página.** Pulsión, complejo de Edipo, castración, conversión, aislamiento, anulación, formación reactiva, superyó y su fecha (1923), procesos primario y secundario, metapsicología, objeto y espacio transicional, «objeto acompañante», moratoria, segundo proceso de individuación, depresividad y ordalía.
- **Definiciones de la guía.** Normalización, recursos psíquicos, discurso institucional, posición subjetiva, motivo de consulta, patologías del acto, uso y abuso de tecnologías.
- **Otros manuales.** Los cambios del DSM-5 (2013) que se mencionan en b31 y en el módulo XII.
- **Pautas de cuidado.** No prometer secreto, avisar a otro adulto, que un compañero lo cuente y no pedir detalles (b49 y b55) son criterios de la guía. La red y la contención salen de Flechner.
- **Explotación sexual (b40).** Una sola fuente general (Save the Children, 2012) y el Código.
- **Datos bibliográficos.** Editoriales de los dos libros de 1995, número de *Cuestiones de Infancia* de los textos de 2002 y 2003 (se toma del programa) y edición del capítulo de Marcelli y De Ajuriaguerra (se cita 2005).
- **Consigna Q20.** La viñeta se parafraseó a partir de sus datos, sin cotejar con el texto completo del examen.

## Ediciones y páginas

- Marcelli y Braconnier: se leyó la 2.ª edición (2005) y no la de 1992 que cita el programa.
- Punta Rodulfo: edición digital, pp. 13-34. No coincide con las páginas del programa.
- Janin (2007), Cristóforo (2015), Ferenczi (1933), Osmo y Kupermann, Flechner, Rozenbaum y Varela: páginas de la versión en línea o del archivo digital.
- Minnicelli (2013) y Roitenberg (2019): páginas web, sin numeración.

## Citas literales ⚑

Todas se cotejaron con el original, por texto o en la imagen de la página. Las ≈ son fieles al sentido.

b01 (Punta Rodulfo (2016), ed. digital, p. 13); b02 (Pereña (2011), p. 261); b03 (Janin (2003), p. 11); b03 (Muniz (2013), p. 149); b05 (Bleichmar (2001), ed. en línea, p. 1); b06 (Bleichmar (2001), ed. en línea, p. 4); b06 (Bleichmar (2001), ed. en línea, p. 5); b07 (Bleichmar (2001), ed. en línea, p. 6); b08 (Janin (2011), p. 64); b09 (Muniz (2015), p. 25); b09 (Punta Rodulfo (2016), ed. digital, p. 24); b10 (Bleichmar (1988), sobre el síntoma, versión digital, p. 3); b11 (Bleichmar (1988), versión digital, p. 5); b12 (Muniz (2013), p. 149); b13 (Janin (2003), p. 11); b14 (Press (2014), p. 78, al retomar a Colette Soler); b14 (Ferrari (1997), p. 19); b16 (Janin (2003), p. 34); b17 (Janin (2011), p. 131); b18 (Marcelli y De Ajuriaguerra (2005), p. 341, sobre las fobias arcaicas); b18 (Janin (2011), p. 148); b19 (Marcelli y De Ajuriaguerra (2005), p. 350); b20 (Janin (2011), p. 135, sobre los niños que dominan al otro para no perderlo); b21 (Marcelli y De Ajuriaguerra (2005), p. 360, al exponer a Klein); b22 (Donzino (2003), p. 50); b23 (Rozenbaum de Schvartzman, sobre las depresiones, citada por Bruno y Sosa (2019), p. 14); b24 (Marcelli y De Ajuriaguerra (2005), p. 362, al exponer a Sandler y Joffe); b25 (Beatriz Janin (2002), p. 24); b25 (Patricia Álvarez (2002), p. 101); b26 (Beatriz Janin (2002), p. 30. La frase sigue: también por la presencia); b27 (Silvia Bleichmar (1995), p. 34); b27 (Silvia Bleichmar (1995), p. 21, entre comillas en el original); b28 (José Barreiro (2007), p. 226); b29 (Cristóforo (2015), versión digital, p. 1); b30 (Janin (2007), ed. en línea, p. 3); b30 (Janin (2007), ed. en línea, p. 4, sobre los trastornos de atención y la hiperkinesia con impulsividad); b31 (Janin (2007), ed. en línea, p. 1); b31 (Tallis (2004), p. 201); b33 (Janin (2011), p. 151); b33 (Janin (2011), p. 170); b34 (Janin (2011), p. 162, sobre los expulsivos pasivos); b35 (Janin (2011), p. 173, sobre la enuresis); b36 (Janin (2011), p. 76); b36 (Janin (2011), p. 77); b37 (Galán (2010), p. 28, sobre lo que cambia al hablar de maltrato); b38 (Janin (2011), p. 236, sobre el maltrato que viene de la propia familia); b38 (Janin (2011), p. 237); b39 (Osmo y Kupermann (2012), ed. en línea, p. 7); b39 (Ferenczi (1933), ed. en línea, p. 4, sobre el niño agredido); b41 (Ubieto (2021), p. 269); b42 (Jeammet (1980), citado por Marcelli y Braconnier (2005), p. 137); b43 (Rojas (versión 2013), p. 3); b44 (Haim, citado por Marcelli y Braconnier (2005), p. 268); b44 (Marcelli y Braconnier (2005), p. 268, sobre igualar la adolescencia con el duelo o la depresión); b46 (Varela (1999), ed. en línea, p. 15, sobre la anorexia nerviosa); b47 (Marcelli y Braconnier (2005), p. 107, sobre la actuación como defensa y como obstáculo del pensamiento); b48 (Le Breton (2007), sobre las conductas de riesgo, citado por Fernández Raone (2014), p. 197); b50 (Ortiz Frágola (2009), p. 354); b50 (Flechner (2009), p. 211, sobre los objetos adictivos); b52 (Casullo (2004), p. 174); b53 (Rozenbaum (2017), ed. en línea, p. 7); b53 (Flechner (2000), ed. en línea, p. 7); b54 (Freidin (2020), p. 511, sobre maltrato, suicidio y lesiones no intencionales); b55 (Pérez Barrero (1999), p. 197).

## Diseño

- **Paleta** de papel y tinta, en `:root`: papel `--paper`, `--paper2`, `--card`; tinta `--ink`, `--ink2`; cuatro acentos con su versión `-soft`: laguna `--lag` (principal), frambuesa `--fra`, miel `--mie`, helecho `--hel`. El color de cada módulo (`--uc`) sale de esos cuatro. Contraste mínimo 5:1 en claro y oscuro. Modo oscuro por `prefers-color-scheme` y por `data-theme`, guardado en `localStorage` (`pcia-theme`).
- **Obras.** Acompañan la lectura y no ilustran cuadros. Criterios: dominio público o licencia libre en Wikimedia Commons; nada que muestre sufrimiento, encierro o niños presentados como casos. Se priorizó a artistas uruguayos (Laborde, Sáez, Torres García, De Simone, Beretta, Barradas, Figari, Laroche). No se repite ninguna de la guía de adultos. Las imágenes llevan `width` y `height` para que la página no salte. *Lugar fortificado* está recortada para sacar los márgenes de la hoja.
- **Tipografías:** Alegreya (títulos y cuerpo), Figtree (etiquetas y diagramas), con alternativas del sistema.
- **SVG:** ancho 520, texto de 13 px o más. Cajas `box boxs bl bf bm bh`; líneas `ln lnd ll lf lm lh`; rellenos `fl ff fm fh fi fi2`; textos `ti sm ser tl tf tm th`. Flechas `#ar #arl #arf #arm #arh`, definidas una vez al inicio del `<body>`. `data-s="N"` aparece desde el paso N; `.fade` con `data-off="N"` se atenúa; `.draw` con `pathLength="1"` dibuja el trazo.
- **Motor:** el de `psicopatologia-clinica-de-adultos`. Paso activo = última tarjeta con el borde superior por encima del 58 % de la pantalla (78 % en móvil).
- **Alturas en `--vh`.** Se fija en el `<head>` y solo se recalcula si cambia el ancho. Vive en `trabajo/parts/00_head.html` (CSS y script) y `trabajo/parts/99_tail.html` (`resize`). Nunca usar `vh` directo: en iPad y iPhone la página «salta».

## Cómo verificar

Desde la raíz. `cdp.mjs` necesita Node 22 o más y `google-chrome`.

```bash
python3 -I trabajo/build.py                              # si existe trabajo/
python3 -I doc/tools/check.py                            # etiquetas, ids, enlaces, scrollies, anatomía, banco, pendientes, texto prohibido
node doc/tools/cdp.mjs index.html figs claro             # todos los diagramas en estado final y textos encimados
node doc/tools/cdp.mjs index.html figs oscuro
node doc/tools/cdp.mjs index.html scroll 1400 900 b21:900   # recorre todo: errores de JS, desborde, scrollies completos
node doc/tools/cdp.mjs index.html scroll 390 844 b21:900
node doc/tools/cdp.mjs index.html tablet                 # 820×1180 menos 60 px: la última sección se mueve 0 px
```

El control de texto prohibido usa una lista que no está en git. Si falta, `check.py` avisa y sigue.

## Formulario de sugerencias

La portada y el pie enlazan a un formulario de Google. Se publica el enlace de respuesta (`/viewform`), nunca el de edición (`/edit`). Tiene que estar abierto a cualquiera que tenga el enlace; si no, pide iniciar sesión.

## Publicación

Ver `../CLAUDE.md` en la carpeta que contiene los repos. Remoto: `git@github-pasquinell:Pasquinell/psicopatologia-clinica-de-infancia-y-adolescencia.git`. Antes de cada commit, `git config user.email` tiene que mostrar la cuenta personal. `.gitignore` solo deja pasar lo publicado.
