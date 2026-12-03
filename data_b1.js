window.DELE_DATA = window.DELE_DATA || {};
DELE_DATA.B1 = {
  spec: {
    name: "DELE B1", desc: "Trung cấp: xử lý hầu hết tình huống khi đi du lịch/làm việc, mô tả kinh nghiệm, nêu ý kiến và lý do.",
    skills: {
      reading:   {min: 70, tasks: 5, items: 30, note: "5 tareas × 6 ítems: ghép văn bản–câu, đọc bài dài chọn đáp án, tin nhắn, bài báo…"},
      listening: {min: 40, tasks: 5, items: 30, note: "5 tareas × 6 ítems: ý chính, thông tin chi tiết, thái độ/ý kiến. Nghe 2 lần."},
      writing:   {min: 60, tasks: 2, items: 0,  note: "T1: trả lời email/tin nhắn (~100 từ). T2: kể chuyện/ nêu ý kiến (~150 từ)."},
      speaking:  {min: 15, prep: 15, tasks: 4, items: 0, note: "Giới thiệu ngắn, nói một chủ đề, mô tả ảnh, đối thoại tình huống."}
    }
  },
  reading: [
    { id: "b1r1", title: "Tarea 1 · Artículo: el teletrabajo", kind: "mc",
      instr: "Đọc bài báo và chọn đáp án đúng (a, b, c).",
      text: "Trabajar desde casa: ¿una moda pasajera?\nDurante los últimos años, el teletrabajo ha pasado de ser una excepción a convertirse en una opción habitual para miles de empresas. Según una encuesta reciente, el 60 % de los empleados que trabajan desde casa afirma ser más productivo, sobre todo porque no pierde tiempo en desplazamientos. Sin embargo, no todo son ventajas. Muchos trabajadores confiesan que les cuesta separar la vida personal de la profesional y que echan de menos la relación con sus compañeros.\nPor eso, cada vez más empresas apuestan por un modelo mixto: dos o tres días en la oficina y el resto en casa. Los expertos recomiendan, además, mantener un horario fijo y crear un espacio de trabajo en casa, aunque sea pequeño, para evitar distracciones. Lo que está claro es que, aunque el debate continúa, la mayoría de las personas no quiere volver a trabajar cinco días a la semana en la oficina.",
      items: [
        { q: "Según el texto, el teletrabajo…", o: ["es solo una moda pasajera", "es ahora habitual en muchas empresas", "solo existe en grandes empresas"], a: 1, why: "“ha pasado de ser una excepción a convertirse en una opción habitual”." },
        { q: "Muchos empleados se sienten más productivos porque…", o: ["trabajan menos horas", "no pierden tiempo viajando al trabajo", "tienen mejor ordenador"], a: 1, why: "“no pierde tiempo en desplazamientos”." },
        { q: "Un inconveniente que mencionan los trabajadores es…", o: ["el exceso de reuniones", "la dificultad para separar trabajo y vida personal", "el precio de internet"], a: 1, why: "“les cuesta separar la vida personal de la profesional”." },
        { q: "El modelo mixto consiste en…", o: ["trabajar siempre en casa", "alternar días en casa y en la oficina", "trabajar en otra ciudad"], a: 1, why: "“dos o tres días en la oficina y el resto en casa”." },
        { q: "Los expertos aconsejan…", o: ["tener un horario fijo", "trabajar de noche", "evitar a los compañeros"], a: 0, why: "“mantener un horario fijo”." },
        { q: "El autor concluye que…", o: ["todos volverán a la oficina", "la mayoría prefiere no trabajar cinco días en la oficina", "el teletrabajo desaparecerá"], a: 1, why: "“la mayoría… no quiere volver a trabajar cinco días a la semana en la oficina”." }
      ] },
    { id: "b1r2", title: "Tarea 2 · Alojamientos (relacionar)", kind: "match",
      instr: "Mỗi người (1–5) cần một chỗ ở. Ghép với văn bản A–G. Có 2 văn bản thừa.",
      texts: [
        { k: "A", t: "Hostal Plaza Vieja. Habitaciones individuales desde 25 € con baño compartido. Recepción 24 horas. Desayuno no incluido." },
        { k: "B", t: "Apartamento Mirador. Dos habitaciones, cocina equipada y terraza con vistas al mar. Alquiler mínimo: una semana. Admitimos mascotas." },
        { k: "C", t: "Casa Rural El Olivo. Entre montañas, a 40 minutos del pueblo más cercano. Se necesita coche. Chimenea y huerto propio." },
        { k: "D", t: "Hotel Business Centro. Wifi de alta velocidad y sala de reuniones. A cinco minutos de la estación de tren. Desayuno buffet incluido." },
        { k: "E", t: "Albergue Camino. Literas desde 12 € la noche. Ambiente joven y actividades de grupo. Cocina compartida." },
        { k: "F", t: "Camping Playa Azul. Parcelas para tiendas y caravanas. Piscina y zona de juegos para niños. Abierto de mayo a septiembre." },
        { k: "G", t: "Residencia Universitaria San Marcos. Habitaciones para estudiantes por curso completo. Comedor y biblioteca." }
      ],
      items: [
        { q: "1. Una pareja viaja con su perro y quiere cocinar sus propias comidas, con vistas al mar.", a: "B", why: "Cocina equipada, terraza al mar, admite mascotas." },
        { q: "2. Un empresario viaja por trabajo y necesita internet rápido y estar cerca del tren.", a: "D", why: "Wifi de alta velocidad + cerca de la estación." },
        { q: "3. Un estudiante extranjero busca un lugar barato para conocer a gente joven.", a: "E", why: "Albergue: barato, ambiente joven." },
        { q: "4. Una familia con tres niños quiere vacaciones en verano con piscina.", a: "F", why: "Camping con piscina y zona de juegos (verano)." },
        { q: "5. Un viajero con presupuesto muy limitado, sin coche, quiere una habitación propia en la ciudad.", a: "A", why: "Habitación individual desde 25 €, recepción 24h. (C y G sobran)." }
      ] },
    { id: "b1r3", title: "Tarea 3 · Texto personal", kind: "mc",
      instr: "Đọc đoạn văn và chọn đáp án.",
      text: "Cuando llegué a Barcelona hace tres años, no hablaba casi nada de español. Estudiaba en una academia por las mañanas y trabajaba en un bar por las noches. Al principio me daba vergüenza hablar, porque cometía muchos errores y tenía miedo de que se rieran de mí. Un día, una clienta me dijo: «No te preocupes, así se aprende». Esa frase cambió mi actitud. Empecé a hablar con todo el mundo, aunque me equivocara, y en pocos meses noté un progreso enorme. Hoy trabajo como traductora y, cuando conozco a estudiantes de español, siempre les digo lo mismo: lo importante no es hablar perfecto, sino comunicarse.",
      items: [
        { q: "Cuando llegó a Barcelona, la autora…", o: ["hablaba español bastante bien", "casi no hablaba español", "ya trabajaba como traductora"], a: 1, why: "“no hablaba casi nada de español”." },
        { q: "Al principio no hablaba mucho porque…", o: ["no tenía tiempo", "le daba vergüenza cometer errores", "sus compañeros no la entendían"], a: 1, why: "“me daba vergüenza… cometía muchos errores”." },
        { q: "¿Qué cambió su actitud?", o: ["Un curso nuevo", "Un comentario de una clienta", "Un cambio de trabajo"], a: 1, why: "“una clienta me dijo: ‘No te preocupes, así se aprende’”." },
        { q: "Su consejo para los estudiantes es…", o: ["hablar perfectamente", "comunicarse sin miedo", "estudiar solo por las noches"], a: 1, why: "“lo importante no es hablar perfecto, sino comunicarse”." }
      ] }
  ],
  listening: [
    { id: "b1l1", title: "Tarea 1 · Mensajes y noticias breves", plays: 2,
      instr: "Nghe và chọn đáp án đúng.",
      audios: [
        { label: "Radio · Carril bici", script: ["Y ahora una noticia local. El ayuntamiento ha anunciado que, a partir del mes que viene, la avenida de la Constitución tendrá un nuevo carril bici de tres kilómetros. Las obras comenzarán el lunes y durarán unos dos meses, por lo que se recomienda a los conductores usar rutas alternativas. Los comerciantes de la zona se muestran preocupados, ya que temen perder clientes durante las obras."],
          items: [
            { q: "Según la noticia, las obras…", o: ["ya han terminado", "durarán unos dos meses", "empiezan el mes que viene"], a: 1, why: "“durarán unos dos meses”. Empiezan el lunes." },
            { q: "Los comerciantes están…", o: ["contentos con el carril bici", "preocupados por perder clientes", "organizando una protesta"], a: 1, why: "“temen perder clientes”." }
          ] },
        { label: "Mensaje · Reunión cancelada", script: ["Hola, Laura, soy Sergio, de administración. Te llamo para avisarte de que la reunión de mañana a las diez queda cancelada, porque el director está de viaje. La hemos pasado al jueves a la misma hora. Por favor, confírmame si te va bien y, si no, dime qué día puedes."],
          items: [
            { q: "La reunión se cancela porque…", o: ["el director no está", "hay huelga", "la sala está ocupada"], a: 0, why: "“el director está de viaje”." },
            { q: "La nueva reunión será…", o: ["mañana a las diez", "el jueves a las diez", "el jueves por la tarde"], a: 1, why: "“al jueves a la misma hora” (10:00)." }
          ] }
      ] },
    { id: "b1l2", title: "Tarea 2 · Entrevista de trabajo", plays: 2,
      instr: "Nghe cuộc phỏng vấn xin việc.",
      audios: [
        { label: "Conversación", script: [
          "A: Buenos días, Elena. Cuéntame un poco sobre tu experiencia.",
          "B: Buenos días. Trabajé durante cuatro años en una agencia de viajes en Valencia, donde me ocupaba de atender a clientes extranjeros. Hablo inglés y alemán con bastante fluidez.",
          "A: ¿Y por qué quieres cambiar de empresa?",
          "B: Mi agencia cerró el año pasado y, desde entonces, he trabajado de forma independiente. Me gustaría volver a un equipo, porque echo de menos compartir ideas.",
          "A: ¿Cuáles dirías que son tus puntos fuertes?",
          "B: Soy muy organizada y me adapto rápido. Mi punto débil es que a veces me cuesta decir que no cuando me piden trabajo extra.",
          "A: Perfecto. Te llamaremos la semana que viene."],
          items: [
            { q: "Elena trabajó antes en…", o: ["un hotel", "una agencia de viajes", "una escuela de idiomas"], a: 1, why: "“una agencia de viajes en Valencia”." },
            { q: "Quiere cambiar de empresa porque…", o: ["no le gustaba su jefe", "su agencia cerró y quiere volver a un equipo", "busca más dinero"], a: 1, why: "“mi agencia cerró… echo de menos compartir ideas”." },
            { q: "Su punto débil es…", o: ["no hablar idiomas", "que le cuesta decir que no", "llegar tarde"], a: 1, why: "“me cuesta decir que no cuando me piden trabajo extra”." }
          ] }
      ] },
    { id: "b1l3", title: "Tarea 3 · Opinión: moda rápida", plays: 2,
      instr: "Nghe người nói và chọn đáp án.",
      audios: [
        { label: "Monólogo", script: ["Yo antes compraba ropa constantemente porque estaba muy barata. Pero un día calculé cuánto gastaba al año y me asusté. Además, leí que la industria textil contamina muchísimo. Desde entonces, intento comprar menos y mejor. Voy a tiendas de segunda mano y arreglo la ropa que tengo. No digo que sea fácil, porque a veces me tienta una oferta, pero me siento mucho mejor así."],
          items: [
            { q: "¿Qué la hizo cambiar de hábitos?", o: ["Un regalo", "Calcular cuánto gastaba y leer sobre contaminación", "Perder su trabajo"], a: 1, why: "“calculé cuánto gastaba… leí que la industria textil contamina”." },
            { q: "Ahora la hablante…", o: ["no compra nada", "compra ropa de segunda mano y arregla la que tiene", "compra solo ofertas"], a: 1, why: "“tiendas de segunda mano y arreglo la ropa”." },
            { q: "Sobre su nuevo hábito, opina que…", o: ["es muy fácil", "no es fácil pero se siente mejor", "es una pérdida de tiempo"], a: 1, why: "“no digo que sea fácil… me siento mucho mejor”." }
          ] }
      ] }
  ],
  writing: [
    { id: "b1w1", title: "Tarea 1 · Responder a un correo", minW: 90, maxW: 110,
      instr: "Has recibido un correo de tu casero: te dice que va a hacer obras en el piso la próxima semana y te pregunta cuándo te viene mejor. Responde (90–110 palabras): di qué días te van bien, explica un problema que tienes en el piso y pide una solución.",
      points: ["Saludo formal/semiformal y despedida", "Responder a la pregunta (días y horas)", "Describir un problema (calefacción, ruido, humedad…)", "Pedir solución con cortesía", "90–110 palabras"],
      phrases: ["Le escribo en respuesta a su correo…", "Me vendría mejor el martes por la mañana.", "Además, quería comentarle que…", "¿Sería posible que alguien viniera a arreglarlo?", "Quedo a la espera de su respuesta."],
      model: "Estimado Sr. Ortega:\nLe escribo en respuesta a su correo sobre las obras. Me vendría mejor que vinieran el martes o el miércoles por la mañana, porque esos días trabajo desde casa y puedo abrirles la puerta.\nAdemás, quería comentarle que desde hace dos semanas la calefacción del salón no funciona bien y hace mucho frío por las noches. ¿Sería posible que el técnico la revisara durante las obras?\nQuedo a la espera de su respuesta. Muchas gracias por su atención.\nUn saludo cordial,\nLinh Nguyen" },
    { id: "b1w2", title: "Tarea 2 · Texto de opinión", minW: 130, maxW: 160,
      instr: "En un foro de estudiantes preguntan: «¿Es mejor vivir en una ciudad grande o en un pueblo?». Escribe tu opinión (130–160 palabras): ventajas y desventajas de ambas opciones y tu preferencia con razones.",
      points: ["Introducción con tu postura", "2 ventajas + 1 desventaja de cada opción", "Conectores: en primer lugar, además, sin embargo, por eso", "Conclusión personal", "130–160 palabras"],
      phrases: ["En mi opinión / Creo que…", "Por un lado… por otro lado…", "Sin embargo,…", "Por eso prefiero…", "En conclusión,…"],
      model: "En mi opinión, vivir en una ciudad grande es mejor cuando eres joven, aunque un pueblo también tiene sus encantos.\nPor un lado, en la ciudad hay más oportunidades de trabajo y de estudio, y además puedes ir al cine, a conciertos o a museos casi todos los días. Sin embargo, es más caro vivir allí y hay mucho tráfico y ruido.\nPor otro lado, en un pueblo la vida es más tranquila, el aire es más limpio y todos se conocen. El problema es que hay pocos servicios y, a veces, es difícil encontrar trabajo.\nPor eso, yo prefiero la ciudad ahora, porque estoy estudiando y necesito conocer gente. En conclusión, creo que mi elección puede cambiar cuando tenga familia y busque más calma." }
  ],
  speaking: [
    { id: "b1s1", title: "Tarea 1 · Presentación breve", prep: 0, time: 2,
      prompt: "Preséntate brevemente con unas preguntas de contacto: ¿Cómo te llamas? ¿A qué te dedicas? ¿Qué haces en tu tiempo libre? ¿Por qué estudias español?",
      phrases: ["Me dedico a…", "En mi tiempo libre suelo…", "Llevo X años estudiando español.", "Lo necesito para…", "Mi sueño es…"],
      model: "Me llamo Linh y trabajo como diseñadora gráfica en una empresa de Hanói. En mi tiempo libre suelo dibujar y salir en bicicleta con mis amigos. Llevo dos años estudiando español porque me gustaría trabajar con clientes de España. Además, me fascina su cultura y quiero poder leer sus libros sin traducción." },
    { id: "b1s2", title: "Tarea 2 · Exposición de un tema", prep: 5, time: 3,
      prompt: "Elige UNO: A) Una experiencia de viaje que recuerdas bien. B) Un hábito saludable que tienes o quieres tener. Habla 2–3 minutos: qué, cuándo, con quién, cómo te sentiste, por qué es importante.",
      phrases: ["Voy a hablar de…", "Hace dos años, cuando…", "Me acuerdo de que…", "Lo que más me gustó fue…", "Por eso creo que…"],
      model: "Voy a hablar de un viaje que hice hace dos años a Hội An con mi familia. Fuimos en tren y llegamos por la noche. Me acuerdo de que la ciudad estaba llena de farolillos de colores, y fue un momento mágico. Durante el viaje visitamos casas antiguas, montamos en bicicleta y probamos platos típicos. Lo que más me gustó fue pasear sin prisa por las calles pequeñas. Por eso creo que viajar con la familia es importante: compartimos recuerdos que duran para siempre." },
    { id: "b1s3", title: "Tarea 3 · Describir una foto", prep: 5, time: 3,
      prompt: "Imagina: tres jóvenes estudian en una cafetería con portátiles y tazas. Una chica sonríe y señala la pantalla. Fuera llueve. Describe la escena, imagina qué relación tienen y cuenta si tú estudias o trabajas en lugares así.",
      phrases: ["En la imagen aparecen…", "Supongo que son…", "Seguramente están…", "Probablemente…", "A mí también me gusta estudiar en… porque…"],
      model: "En la imagen aparecen tres jóvenes sentados en una cafetería. Tienen portátiles y tazas de café en la mesa. Una chica sonríe y señala la pantalla, así que supongo que están trabajando en un proyecto juntos. Fuera llueve, y probablemente han decidido quedarse allí porque hace mal tiempo. A mí también me gusta estudiar en cafeterías porque el ambiente es agradable y me concentro mejor que en casa." },
    { id: "b1s4", title: "Tarea 4 · Situación simulada", prep: 0, time: 3,
      prompt: "Has comprado unos auriculares que no funcionan. Vas a la tienda: explica el problema, di qué quieres (cambio o dinero) y negocia con el dependiente (examinador).",
      phrases: ["Compré estos auriculares hace tres días y…", "No funcionan: no se oye nada.", "Quisiera que me los cambiaran / me devolvieran el dinero.", "Tengo aquí el ticket.", "Entiendo, pero…"],
      model: "— Buenas tardes, ¿en qué puedo ayudarle?\n— Buenas tardes. Compré estos auriculares hace tres días y no funcionan: no se oye nada por el lado izquierdo. Tengo aquí el ticket.\n— Vaya, lo siento. ¿Prefiere cambiarlos?\n— Preferiría que me devolvieran el dinero, porque no me gusta ese modelo.\n— Entiendo. Si quiere, puedo darle una tarjeta regalo.\n— Bueno, entonces prefiero cambiarlos por otros modelos. ¿Puedo verlos?" }
  ],
  vocab: [
    ["echar de menos", "nhớ (ai/cái gì)", "Echo de menos a mi familia."], ["a pesar de", "mặc dù", "A pesar del frío, salimos."], ["sin embargo", "tuy nhiên", "Es caro; sin embargo, vale la pena."],
    ["conseguir", "đạt được, kiếm được", "Conseguí un buen trabajo."], ["el desplazamiento", "việc đi lại", "El desplazamiento es largo."], ["acostumbrarse a", "quen với", "Me acostumbro al clima."],
    ["darse cuenta de", "nhận ra", "Me di cuenta de mi error."], ["ocuparse de", "đảm nhiệm, lo", "Me ocupo de los clientes."], ["tener ganas de", "muốn, thèm", "Tengo ganas de viajar."],
    ["el alojamiento", "chỗ ở", "El alojamiento incluye desayuno."], ["la mascota", "thú cưng", "Admiten mascotas."], ["el presupuesto", "ngân sách", "Mi presupuesto es limitado."],
    ["quejarse de", "phàn nàn về", "Se queja del ruido."], ["la sugerencia", "gợi ý", "Tengo una sugerencia."], ["el plazo", "thời hạn", "El plazo termina el viernes."],
    ["entrenar / el entrenamiento", "tập luyện", "Entreno tres veces por semana."], ["la solicitud", "đơn xin", "Envié la solicitud ayer."], ["la experiencia laboral", "kinh nghiệm làm việc", "Tengo dos años de experiencia laboral."],
    ["mejorar", "cải thiện", "Quiero mejorar mi español."], ["el ambiente", "bầu không khí / môi trường", "Hay muy buen ambiente."], ["se trata de", "vấn đề là, nói về", "Se trata de un proyecto nuevo."],
    ["en cambio", "ngược lại", "Yo madrugo; ella, en cambio, se acuesta tarde."], ["por lo tanto", "do đó", "Llovía; por lo tanto, no salimos."], ["cada vez más", "ngày càng", "Cada vez más gente teletrabaja."]
  ],
  grammar: [
    { title: "Subjuntivo presente: formación y usos básicos",
      body: "<p>Hình thành: ngôi yo của presente, bỏ -o, đảo nguyên âm: -ar → <i>-e, -es, -e, -emos, -éis, -en</i>; -er/-ir → <i>-a, -as, -a, -amos, -áis, -an</i>. (hablar → hable; comer → coma; hacer → haga).<br>Dùng sau: <b>quiero que, espero que, es importante que, me gusta que, ojalá</b> khi chủ ngữ 2 vế khác nhau. <i>Quiero que vengas.</i> Cùng chủ ngữ → nguyên mẫu: <i>Quiero venir.</i></p>",
      quiz: [
        { q: "Espero que (tú) ___ pronto.", o: ["vienes", "vengas", "vienas"], a: 1, why: "Espero que + subjuntivo: vengas." },
        { q: "Es importante que ellos ___ la verdad.", o: ["saben", "sepan", "sabrán"], a: 1, why: "saber → sepan." },
        { q: "Quiero ___ a España.", o: ["que viajo", "viajar", "que viaje"], a: 1, why: "Cùng chủ ngữ (yo) → nguyên mẫu viajar." }
      ] },
    { title: "Pretérito imperfecto vs. indefinido",
      body: "<p><b>Imperfecto</b>: bối cảnh, thói quen quá khứ, mô tả (<i>Llovía. De niño jugaba al fútbol.</i>).<br><b>Indefinido</b>: sự kiện xong, chuỗi hành động (<i>Llegué, abrí la puerta y vi una carta.</i>).<br>Thường kết hợp: <i>Cuando llegué (indef.), llovía (imperf.).</i></p>",
      quiz: [
        { q: "Cuando era pequeño, ___ (yo, vivir) en un pueblo.", o: ["viví", "vivía", "he vivido"], a: 1, why: "Thói quen/giai đoạn quá khứ → imperfecto." },
        { q: "Ayer ___ (yo, ver) una película muy buena.", o: ["veía", "vi", "veo"], a: 1, why: "Sự kiện đã hoàn tất → indefinido." },
        { q: "Mientras ___ (ella, cocinar), sonó el teléfono.", o: ["cocinó", "cocinaba", "cocina"], a: 1, why: "Hành động đang diễn ra làm bối cảnh → imperfecto." }
      ] },
    { title: "Condicional y oraciones con si",
      body: "<p><b>Si + presente, futuro/presente/imperativo</b>: <i>Si llueve, me quedo en casa.</i><br><b>Condicional</b> (-ía, -ías…): lời khuyên, lịch sự, giả định: <i>Yo que tú, hablaría con él. ¿Podría ayudarme?</i></p>",
      quiz: [
        { q: "Si ___ mañana, no iremos a la playa.", o: ["llueve", "lloviera", "lloverá"], a: 0, why: "Si + presente (không dùng futuro trong mệnh đề si)." },
        { q: "Yo que tú, ___ al médico.", o: ["voy", "iría", "iré"], a: 1, why: "Lời khuyên → condicional." }
      ] },
    { title: "Pronombres de OD y OI",
      body: "<p>OD: <i>lo, la, los, las</i>. OI: <i>me, te, le, nos, os, les</i>. Khi cả hai: <i>le/les → se</i>: <i>Se lo di (a él).</i> Đứng trước động từ chia hoặc dính sau nguyên mẫu/gerundio/imperativo: <i>Voy a dártelo / Te lo voy a dar.</i></p>",
      quiz: [
        { q: "—¿Le diste el regalo a Ana? —Sí, ___ di ayer.", o: ["le lo", "se lo", "lo se"], a: 1, why: "le + lo → se lo." },
        { q: "—¿Has visto mis llaves? —Sí, ___ he dejado en la mesa.", o: ["las", "los", "les"], a: 0, why: "Llaves: nữ số nhiều, OD → las." }
      ] }
  ]
};
