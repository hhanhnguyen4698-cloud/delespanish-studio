window.DELE_DATA = window.DELE_DATA || {};
DELE_DATA.B2 = {
  spec: {
    name: "DELE B2", desc: "Trung - cao cấp: hiểu ý chính văn bản phức tạp, giao tiếp trôi chảy, viết văn bản rõ ràng, lập luận.",
    skills: {
      reading:   {min: 70, tasks: 4, items: 36, note: "4 tareas (36 ítems): bài báo dài, ghép ý kiến–tác giả, điền đoạn còn thiếu, chọn đáp án. Văn bản trừu tượng, giọng điệu, ẩn ý."},
      listening: {min: 40, tasks: 5, items: 30, note: "5 tareas × 6 ítems: phỏng vấn, thảo luận, hội thoại, bản tin. Nhiều giọng (Tây Ban Nha & Mỹ Latin). Nghe 2 lần."},
      writing:   {min: 80, tasks: 2, items: 0,  note: "2 bài ~150-180 từ: thư/email trang trọng, bài ý kiến, bài báo, báo cáo. Đánh giá đúng thể loại + đăng ký ngôn ngữ."},
      speaking:  {min: 20, prep: 20, tasks: 3, items: 0, note: "T1 thuyết trình chủ đề (~3 phút); T2 mô tả ảnh + trao đổi; T3 đàm thoại/tranh luận."}
    }
  },
  reading: [
    { id: "b2r1", title: "Tarea 1 · Artículo de opinión", kind: "mc",
      instr: "Đọc bài và chọn đáp án đúng (a, b, c).",
      text: "El silencio como lujo\nHace unos años, nadie habría imaginado que el silencio se convertiría en un producto de consumo. Hoy, sin embargo, proliferan los retiros en monasterios, las cabinas insonorizadas en oficinas y los hoteles que prometen «cero ruido». La paradoja es evidente: vivimos rodeados de tecnología diseñada para ahorrarnos esfuerzo y, aun así, pagamos por escapar de ella.\nLos especialistas atribuyen este fenómeno al exceso de estímulos. Según un estudio de la Universidad de Granada, una persona recibe, de media, más de un centenar de notificaciones al día, lo cual fragmenta la atención y eleva los niveles de estrés. Aunque algunos defienden que nos estamos adaptando a este ritmo, la evidencia sugiere lo contrario: cuanto más nos interrumpen, más tiempo necesitamos para retomar la tarea.\nNo obstante, sería injusto culpar únicamente a los dispositivos. Como señala la psicóloga Marta Íñiguez, «el problema no es el móvil, sino nuestra incapacidad para tolerar el aburrimiento». En su opinión, el silencio incomoda porque nos obliga a escuchar nuestros propios pensamientos, y de ahí que muchos prefieran llenar cada pausa con algo de ruido. Quizás, concluye, el verdadero lujo no sea el silencio en sí, sino poder elegir cuándo desconectarnos.",
      items: [
        { q: "¿Qué paradoja plantea el autor?", o: ["La tecnología cuesta cada vez más", "Pagamos por escapar de la tecnología que nos facilita la vida", "El silencio es gratis pero nadie lo quiere"], a: 1, why: "“tecnología diseñada para ahorrarnos esfuerzo y, aun así, pagamos por escapar de ella”." },
        { q: "Según el estudio mencionado, las notificaciones…", o: ["mejoran la concentración", "fragmentan la atención y aumentan el estrés", "solo afectan a los jóvenes"], a: 1, why: "“fragmenta la atención y eleva los niveles de estrés”." },
        { q: "Sobre la adaptación al ritmo actual, la evidencia sugiere que…", o: ["nos adaptamos sin problemas", "no nos adaptamos: las interrupciones nos cuestan tiempo", "es imposible medirla"], a: 1, why: "“la evidencia sugiere lo contrario”." },
        { q: "Para Marta Íñiguez, el origen del problema es…", o: ["el uso del móvil en sí", "la dificultad para soportar el aburrimiento", "la falta de lugares tranquilos"], a: 1, why: "“no el móvil, sino nuestra incapacidad para tolerar el aburrimiento”." },
        { q: "El silencio incomoda porque…", o: ["nos obliga a afrontar nuestros pensamientos", "nos da miedo la oscuridad", "no estamos acostumbrados a los hoteles"], a: 0, why: "“nos obliga a escuchar nuestros propios pensamientos”." },
        { q: "La conclusión de la psicóloga es que el verdadero lujo es…", o: ["viajar a un monasterio", "poder decidir cuándo desconectar", "vivir sin tecnología"], a: 1, why: "“poder elegir cuándo desconectarnos”." }
      ] },
    { id: "b2r2", title: "Tarea 2 · Opiniones (relacionar)", kind: "match",
      instr: "Có 4 người nói về mạng xã hội và thanh thiếu niên (A–D). Ghép mỗi câu với người phù hợp. Một người có thể được chọn nhiều lần.",
      texts: [
        { k: "A", t: "Raúl, profesor. «Veo a diario cómo mis alumnos se distraen con el móvil. No quiero prohibirlo del todo, pero creo que las normas claras en el aula son imprescindibles. Lo que me preocupa es que cada vez leen menos textos largos.»" },
        { k: "B", t: "Inés, madre de dos adolescentes. «Prefiero hablar con mis hijos antes que controlarlos. Les enseñé que lo que publican no desaparece. Aun así, a veces me cuesta entender por qué necesitan tantos «me gusta» para sentirse bien.»" },
        { k: "C", t: "Daniel, creador de contenido, 19 años. «Gracias a las redes he montado un pequeño negocio. Está de moda criticarlas, pero para mí han sido una oportunidad. Eso sí, reconozco que hay que desconectar de vez en cuando para no agobiarse.»" },
        { k: "D", t: "Dra. Pardo, psicóloga. «Los estudios muestran que el problema no es el tiempo de uso, sino el tipo de uso: compararse constantemente con otros perjudica la autoestima. Recomiendo limitar las redes por la noche y fomentar actividades presenciales.»" }
      ],
      items: [
        { q: "1. Opina que las redes sociales han tenido un efecto positivo en su vida profesional.", a: "C", why: "Daniel: “han sido una oportunidad… un pequeño negocio”." },
        { q: "2. Defiende que el diálogo es mejor que la vigilancia.", a: "B", why: "Inés: “Prefiero hablar con mis hijos antes que controlarlos”." },
        { q: "3. Señala que compararse con los demás tiene consecuencias negativas.", a: "D", why: "Dra. Pardo: “compararse… perjudica la autoestima”." },
        { q: "4. Aboga por establecer reglas en un entorno concreto sin prohibir el móvil.", a: "A", why: "Raúl: “No quiero prohibirlo… normas claras en el aula”." },
        { q: "5. Admite que no comprende del todo el comportamiento de los jóvenes.", a: "B", why: "Inés: “me cuesta entender por qué necesitan tantos ‘me gusta’”." },
        { q: "6. Pese a valorar las redes, reconoce que hay que desconectarse de vez en cuando.", a: "C", why: "Daniel: “hay que desconectar de vez en cuando para no agobiarse”." }
      ] },
    { id: "b2r3", title: "Tarea 3 · Fragmentos (rellenar huecos)", kind: "match",
      instr: "Mỗi chỗ trống [1]–[4] cần một đoạn (A–F). Có 2 đoạn thừa.",
      text: "Un pueblo que revive\nHace una década, el pueblo de Ruesca, en el interior de Aragón, tenía menos de cien habitantes y su escuela estaba a punto de cerrar. [1] El alcalde, convencido de que había que actuar, ofreció casas casi gratis a familias jóvenes que se comprometieran a vivir allí al menos cinco años.\nLa iniciativa tuvo un éxito inesperado. [2] Hoy, la población ha ascendido a casi trescientas personas, y la escuela, que se salvó por poco, tiene dos clases completas.\nSin embargo, no todo ha sido sencillo. [3] Los nuevos vecinos reclaman, por ejemplo, un servicio de internet más rápido y una línea de autobús estable. El ayuntamiento reconoce estas carencias, pero advierte de que los recursos son limitados.\nA pesar de ello, los vecinos se muestran optimistas. [4] «Aquí hay algo que no encuentras en la ciudad: comunidad», resume Clara, una de las recién llegadas.",
      texts: [
        { k: "A", t: "La llegada de tantas familias en tan poco tiempo ha puesto a prueba los servicios básicos del pueblo." },
        { k: "B", t: "Los jóvenes se iban a las ciudades en busca de empleo y apenas quedaban niños." },
        { k: "C", t: "Recibieron más de doscientas solicitudes de diferentes partes del país en solo dos meses." },
        { k: "D", t: "El ayuntamiento planea construir un polideportivo el próximo año." },
        { k: "E", t: "Muchos aseguran que, pese a las dificultades, volverían a tomar la misma decisión." },
        { k: "F", t: "La mayoría de los habitantes prefiere pasar el invierno en la costa." }
      ],
      items: [
        { q: "Hueco [1]", a: "B", why: "Explica por qué se estaba despoblando: los jóvenes se iban." },
        { q: "Hueco [2]", a: "C", why: "“éxito inesperado” → muchas solicitudes." },
        { q: "Hueco [3]", a: "A", why: "“no todo ha sido sencillo” → servicios básicos puestos a prueba; conecta con “reclaman… internet… autobús”." },
        { q: "Hueco [4]", a: "E", why: "“optimistas… volverían a tomar la misma decisión”. (D y F sobran)." }
      ] }
  ],
  listening: [
    { id: "b2l1", title: "Tarea 1 · Conversaciones breves", plays: 2,
      instr: "Nghe 2 hội thoại ngắn và chọn đáp án.",
      audios: [
        { label: "Conversación 1", script: [
          "A: Oye, ¿has pensado ya qué vas a hacer con lo del piso?",
          "B: La verdad es que sí. Al principio me atraía la idea de mudarme al centro, pero entre el alquiler y el ruido, creo que me quedo en las afueras. Además, con el teletrabajo ya no necesito estar tan cerca de la oficina.",
          "A: Tiene sentido. Aunque yo echaría de menos poder ir andando a todas partes.",
          "B: Lo sé, pero prefiero ahorrar y tener un poco más de tranquilidad."],
          items: [
            { q: "El hombre ha decidido…", o: ["mudarse al centro", "quedarse en las afueras", "cambiar de trabajo"], a: 1, why: "“creo que me quedo en las afueras”." },
            { q: "¿Qué motivo NO menciona para su decisión?", o: ["El precio del alquiler", "El teletrabajo", "La falta de transporte público"], a: 2, why: "Menciona alquiler, ruido y teletrabajo; no habla del transporte público." }
          ] },
        { label: "Conversación 2", script: [
          "A: Qué raro que Julia no haya venido a la reunión.",
          "B: Me ha dicho por mensaje que se le había estropeado el coche, pero me suena a excusa. Es la tercera vez este mes.",
          "A: No seas tan duro. Quizá de verdad tiene problemas.",
          "B: Puede ser, pero si no avisa con tiempo, nos deja a todos en una situación complicada."],
          items: [
            { q: "El hombre piensa que Julia…", o: ["tiene un problema real", "probablemente pone excusas", "está enferma"], a: 1, why: "“me suena a excusa”." },
            { q: "Lo que le molesta es que…", o: ["no avisa con tiempo", "llegue tarde siempre", "no trabaje bien"], a: 0, why: "“si no avisa con tiempo, nos deja… en una situación complicada”." }
          ] }
      ] },
    { id: "b2l2", title: "Tarea 2 · Entrevista radiofónica", plays: 2,
      instr: "Nghe phỏng vấn trên radio.",
      audios: [
        { label: "Entrevista", script: [
          "A: Hoy nos acompaña Lucía Navarro, bióloga y autora del libro «Ciudades salvajes». Lucía, ¿es cierto que cada vez más animales viven en las ciudades?",
          "B: Sí, y es una tendencia que me fascina. Zorros en Londres, jabalíes en Barcelona… Lo que ocurre es que la urbanización destruye sus hábitats y, a la vez, las ciudades les ofrecen comida fácil.",
          "A: ¿Eso supone un peligro para las personas?",
          "B: En general, no. El riesgo aparece cuando alguien les da de comer, porque pierden el miedo a los humanos. Mi recomendación es no alimentarlos, aunque parezca un gesto simpático.",
          "A: ¿Y qué pueden hacer los ayuntamientos?",
          "B: Crear corredores verdes, es decir, zonas con vegetación que conecten los parques. Así los animales se desplazan sin cruzar carreteras, lo cual reduce los atropellos."],
          items: [
            { q: "Según Lucía, los animales llegan a las ciudades porque…", o: ["hay menos depredadores", "pierden su hábitat y encuentran comida fácil", "los humanos los invitan"], a: 1, why: "“destruye sus hábitats… comida fácil”." },
            { q: "El peligro aparece cuando…", o: ["los animales están enfermos", "las personas les dan de comer", "hay demasiados animales"], a: 1, why: "“cuando alguien les da de comer… pierden el miedo”." },
            { q: "Los corredores verdes sirven para…", o: ["decorar la ciudad", "reducir atropellos conectando parques", "atraer turistas"], a: 1, why: "“se desplazan sin cruzar carreteras, lo cual reduce los atropellos”." }
          ] }
      ] },
    { id: "b2l3", title: "Tarea 3 · Programa: la dieta mediterránea", plays: 2,
      instr: "Nghe chương trình và chọn đáp án.",
      audios: [
        { label: "Reportaje", script: ["La dieta mediterránea, declarada patrimonio inmaterial de la humanidad, no es solo una lista de alimentos, sino un estilo de vida: se basa en el consumo de verduras, legumbres y aceite de oliva, pero también en comer despacio y en compañía. Sin embargo, los nutricionistas alertan de que cada vez menos jóvenes la siguen, sobre todo en los países donde nació. En España, por ejemplo, el consumo de comida precocinada se ha duplicado en dos décadas. Los expertos proponen devolver las clases de cocina a las escuelas y fomentar los mercados locales, y subrayan que no se trata de prohibir nada, sino de recuperar hábitos."],
          items: [
            { q: "Según el reportaje, la dieta mediterránea es…", o: ["solo una lista de productos", "un estilo de vida que incluye comer en compañía", "una dieta para adelgazar"], a: 1, why: "“no es solo una lista de alimentos, sino un estilo de vida… en compañía”." },
            { q: "Los nutricionistas están preocupados porque…", o: ["los jóvenes la siguen cada vez menos", "los mercados desaparecen", "es muy cara"], a: 0, why: "“cada vez menos jóvenes la siguen”." },
            { q: "La propuesta de los expertos es…", o: ["prohibir la comida precocinada", "recuperar hábitos con cocina en las escuelas y mercados locales", "cambiar los menús de los restaurantes"], a: 1, why: "“no se trata de prohibir nada, sino de recuperar hábitos”." }
          ] }
      ] }
  ],
  writing: [
    { id: "b2w1", title: "Tarea 1 · Carta formal de reclamación", minW: 150, maxW: 180,
      instr: "Contrataste un curso de idiomas en línea, pero la plataforma falla con frecuencia y el servicio de atención al cliente no responde. Escribe una carta formal a la empresa (150–180 palabras): explica el problema, expresa tu queja y exige una solución (reembolso o clases de recuperación).",
      points: ["Fórmula de saludo y despedida formal (Estimados señores / Atentamente)", "Contexto: qué contrataste y cuándo", "Descripción detallada del problema con ejemplos", "Petición concreta y plazo", "Registro formal constante (usted, subjuntivo)", "150–180 palabras"],
      phrases: ["Me dirijo a ustedes con motivo de…", "Hace X semanas contraté…", "Lamentablemente, no han dado respuesta a mis correos.", "Les ruego que me reembolsen…", "En caso contrario, me veré obligado a acudir a…", "Quedo a la espera de su respuesta."],
      model: "Estimados señores:\nMe dirijo a ustedes con motivo del curso de español en línea que contraté en octubre y por el que abonué 240 euros. Desde el primer mes, la plataforma ha presentado numerosos fallos: las videollamadas se interrumpen constantemente y, en dos ocasiones, perdí clases completas sin que se me ofreciera ninguna alternativa.\nHe escrito en tres ocasiones al servicio de atención al cliente y, lamentablemente, no he recibido respuesta alguna. Considero que esta situación es inaceptable, dado que el servicio no se corresponde con lo que se anunciaba en su página web.\nPor ello, les ruego que me reembolsen el importe de los dos últimos meses o, en su defecto, que me ofrezcan clases de recuperación en un plazo máximo de diez días. En caso contrario, me veré obligado a presentar una reclamación formal.\nQuedo a la espera de su respuesta.\nAtentamente,\nLinh Nguyen" },
    { id: "b2w2", title: "Tarea 2 · Texto de opinión", minW: 150, maxW: 180,
      instr: "Un periódico invita a sus lectores a opinar sobre este tema: «¿Deberían los móviles estar prohibidos en los colegios?». Escribe un texto de opinión (150–180 palabras) con argumentos a favor y en contra y tu conclusión.",
      points: ["Introducción clara con el tema y tu postura", "Al menos 2 argumentos y 1 contraargumento refutado", "Conectores variados (no obstante, por un lado, de ahí que, en definitiva)", "Uso de subjuntivo (es probable que, aunque + subj., para que)", "Conclusión", "150–180 palabras"],
      phrases: ["Cada vez se debate más sobre…", "A mi juicio…", "Si bien es cierto que…, no lo es menos que…", "No obstante,…", "De ahí que + subjuntivo", "En definitiva,…"],
      model: "Cada vez se debate más sobre si los móviles deberían estar prohibidos en las aulas. A mi juicio, una prohibición total no es la mejor solución, aunque sí es necesario regular su uso.\nPor un lado, quienes apoyan la prohibición sostienen que el móvil distrae y que reduce la capacidad de concentración. Si bien es cierto que muchos estudiantes lo utilizan para jugar o chatear, no lo es menos que puede ser una herramienta útil para buscar información o aprender idiomas.\nPor otro lado, prohibirlo por completo no enseña a los jóvenes a usarlo con responsabilidad, de ahí que muchos expertos propongan normas claras: móviles guardados durante las explicaciones y permitidos solo cuando el profesor lo autorice.\nEn definitiva, más que prohibir, hay que educar para que los alumnos aprendan a desconectar cuando sea necesario." }
  ],
  speaking: [
    { id: "b2s1", title: "Tarea 1 · Exposición de un tema (monólogo)", prep: 10, time: 3,
      prompt: "Tema: «Aprender idiomas en la era digital». Habla 3 minutos. Incluye: a) cómo han cambiado los métodos de aprendizaje; b) ventajas y límites de las aplicaciones; c) tu experiencia personal y una recomendación.",
      phrases: ["Voy a centrarme en tres aspectos…", "En primer lugar… en segundo lugar…", "Lo que más me llama la atención es que…", "Si bien… , también hay que tener en cuenta que…", "En mi caso concreto…", "Para terminar, quisiera recomendar…"],
      model: "Voy a centrarme en tres aspectos. En primer lugar, los métodos de aprendizaje han cambiado radicalmente: antes dependíamos de libros y clases presenciales y, hoy, podemos practicar en cualquier lugar con una aplicación o viendo vídeos. En segundo lugar, si bien las aplicaciones son cómodas y motivan con juegos y rachas diarias, tienen límites claros: no siempre corrigen bien los errores ni sustituyen la conversación real. En mi caso concreto, empecé con una app, pero no hablé con confianza hasta que me uní a un intercambio de idiomas. Para terminar, quisiera recomendar combinar ambos recursos: usar la tecnología para el vocabulario y la gramática, y buscar siempre interlocutores reales." },
    { id: "b2s2", title: "Tarea 2 · Foto y conversación", prep: 0, time: 4,
      prompt: "Imagina una foto: una multitud camina por una estación de metro a hora punta; casi todos miran el móvil; un anciano, sentado, lee un libro. Describe la imagen, interpreta qué transmite y conversa con el examinador sobre el uso del móvil en espacios públicos.",
      phrases: ["La imagen transmite la idea de que…", "Lo que más me llama la atención es el contraste entre…", "Es posible que el fotógrafo quiera criticar…", "Desde mi punto de vista…", "No estoy del todo de acuerdo porque…"],
      model: "La imagen muestra una estación de metro llena de gente en hora punta. Lo que más me llama la atención es el contraste entre la multitud, casi toda con la cabeza baja mirando el móvil, y un anciano que lee un libro tranquilamente. Es posible que el fotógrafo quiera criticar la dependencia de la tecnología o, al menos, sugerir que hemos perdido la costumbre de observar lo que nos rodea. Desde mi punto de vista, el móvil en sí no es el problema, pero sí lo es no saber cuándo guardarlo. No estoy del todo de acuerdo con quienes lo prohibirían en espacios públicos: lo ideal sería educar en el uso responsable." },
    { id: "b2s3", title: "Tarea 3 · Debate: teletrabajo", prep: 0, time: 4,
      prompt: "Con el examinador, debatís si las empresas deberían obligar a volver a la oficina cinco días a la semana. Defiende tu postura, rebate argumentos y llega a un acuerdo parcial.",
      phrases: ["Entiendo tu postura, pero…", "Eso depende de…", "No creo que sea tan sencillo.", "Estoy de acuerdo hasta cierto punto.", "Podríamos llegar a un punto intermedio: …"],
      model: "— En mi opinión, volver a la oficina cinco días mejora la cooperación entre compañeros.\n— Entiendo tu postura, pero no creo que sea tan sencillo: muchos empleados ahorran tiempo y dinero en transporte y son igual de productivos desde casa.\n— Eso depende del tipo de trabajo. Los equipos creativos necesitan reunirse.\n— Estoy de acuerdo hasta cierto punto. Podríamos llegar a un punto intermedio: dos o tres días presenciales para reuniones importantes y el resto en casa.\n— Me parece razonable, siempre que haya flexibilidad según las tareas." }
  ],
  vocab: [
    ["a pesar de que", "mặc dù (+ ind./subj.)", "A pesar de que llovía, salimos."], ["no obstante", "tuy nhiên (trang trọng)", "No obstante, el resultado fue positivo."], ["de ahí que", "do đó (+ subjuntivo)", "Es caro; de ahí que pocos lo compren."],
    ["en definitiva", "tóm lại", "En definitiva, hay que actuar."], ["por consiguiente", "vì vậy, do đó", "Por consiguiente, cancelamos el viaje."], ["así pues", "như vậy thì", "Así pues, empezamos mañana."],
    ["el desarrollo sostenible", "phát triển bền vững", "Apoyan el desarrollo sostenible."], ["el reto", "thách thức", "Es un gran reto."], ["la brecha", "khoảng cách, chênh lệch", "La brecha digital preocupa."],
    ["fomentar", "thúc đẩy, khuyến khích", "Fomentan la lectura."], ["suponer", "giả định / đồng nghĩa với", "Esto supone un riesgo."], ["afrontar", "đối mặt", "Hay que afrontar los problemas."],
    ["en cuanto a", "về, liên quan đến", "En cuanto a precio, es razonable."], ["hacer hincapié en", "nhấn mạnh", "El ponente hizo hincapié en la salud."], ["plantear", "đặt ra (vấn đề)", "Plantea una cuestión interesante."],
    ["la desigualdad", "bất bình đẳng", "La desigualdad crece."], ["el rendimiento", "hiệu suất", "Mejora el rendimiento escolar."], ["cabe destacar que", "đáng chú ý là", "Cabe destacar que ha aumentado."],
    ["agobiarse", "bị quá tải, stress", "Me agobio con tantos correos."], ["el desafío", "thách thức", "El desafío es enorme."], ["ceñirse a", "bám sát, tuân theo", "Ceñíos al tema."],
    ["la tendencia", "xu hướng", "Es una tendencia actual."], ["perjudicar", "gây hại", "Fumar perjudica la salud."], ["alcanzar", "đạt được", "Alcanzó sus metas."]
  ],
  grammar: [
    { title: "Subjuntivo en subordinadas adverbiales",
      body: "<p><b>Aunque + indicativo</b> (dato real) / <b>+ subjuntivo</b> (hipótesis, no importa): <i>Aunque llueve, salgo. / Aunque llueva, saldré.</i><br><b>Cuando / en cuanto / hasta que + subjuntivo</b> cho tương lai: <i>Cuando llegues, llámame.</i><br><b>Para que, a menos que, con tal de que, sin que</b> + subjuntivo luôn.</p>",
      quiz: [
        { q: "Te llamaré en cuanto ___ (yo, llegar).", o: ["llego", "llegue", "llegaré"], a: 1, why: "Tương lai + en cuanto → subjuntivo." },
        { q: "Te explico esto para que lo ___ (entender).", o: ["entiendes", "entiendas", "entenderás"], a: 1, why: "Para que + subjuntivo." },
        { q: "Aunque ___ mucho dinero, no sería feliz. (giả định)", o: ["tengo", "tuviera", "tendré"], a: 1, why: "Giả định không thực: aunque + imperfecto de subjuntivo." }
      ] },
    { title: "Condicionales irreales: si + imperfecto de subjuntivo",
      body: "<p><b>Si + imperfecto de subjuntivo, condicional</b>: giả định không có thật ở hiện tại/tương lai. <i>Si tuviera tiempo, viajaría más.</i><br><b>Si + pluscuamperfecto de subjuntivo, condicional compuesto</b>: giả định đã không xảy ra. <i>Si hubiera estudiado, habría aprobado.</i></p>",
      quiz: [
        { q: "Si ___ (yo, ser) tú, aceptaría el trabajo.", o: ["fuera", "soy", "seré"], a: 0, why: "Si + imperfecto de subjuntivo." },
        { q: "Si no hubieras llegado tarde, ___ el tren.", o: ["has cogido", "habrías cogido", "cogerías habiendo"], a: 1, why: "Si + pluscuamperfecto subj. → condicional compuesto." }
      ] },
    { title: "Pasiva y se impersonal",
      body: "<p><b>Pasiva con ser</b>: <i>La ley fue aprobada por el Congreso.</i> (hay agente).<br><b>Pasiva refleja</b> (se + 3ª persona): <i>Se venden pisos. Se aprobó la ley.</i> (no hay agente).<br><b>Impersonal</b>: <i>Se vive bien aquí.</i></p>",
      quiz: [
        { q: "En este restaurante ___ platos típicos.", o: ["se sirven", "se sirve", "son servir"], a: 0, why: "Platos (số nhiều) → se sirven." },
        { q: "El edificio ___ por un arquitecto famoso.", o: ["fue diseñado", "se diseñó", "diseñó"], a: 0, why: "Có tác nhân (por…) → pasiva con ser." }
      ] },
    { title: "Conectores del discurso",
      body: "<p><b>Contraste</b>: sin embargo, no obstante, en cambio, ahora bien.<br><b>Causa</b>: dado que, puesto que, debido a que.<br><b>Consecuencia</b>: por lo tanto, así que, de ahí que (+ subj.), por consiguiente.<br><b>Concesión</b>: aunque, a pesar de (que), si bien.<br><b>Conclusión</b>: en definitiva, en resumen, para concluir.</p>",
      quiz: [
        { q: "___ el mal tiempo, el partido se jugó.", o: ["A pesar del", "Debido al", "Por lo tanto el"], a: 0, why: "Nhượng bộ: a pesar de + danh từ." },
        { q: "Es muy caro; ___ pocos lo compran.", o: ["por eso", "a pesar de", "aunque"], a: 0, why: "Hệ quả + động từ chỉ định (compran) → por eso. (“de ahí que” đòi hỏi subjuntivo: de ahí que pocos lo compren.)" }
      ] }
  ]
};
