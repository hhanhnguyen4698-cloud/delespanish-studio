window.DELE_DATA = window.DELE_DATA || {};
DELE_DATA.A2 = {
  spec: {
    name: "DELE A2", desc: "Sơ cấp: giao tiếp trong tình huống quen thuộc, kể chuyện quá khứ đơn giản, kế hoạch, sở thích.",
    skills: {
      reading:   {min: 60, tasks: 4, items: 25, note: "Email, tin nhắn, quảng cáo, bài báo ngắn. Dạng chọn đáp án + ghép văn bản với người/nhu cầu."},
      listening: {min: 35, tasks: 4, items: 25, note: "Thông báo, tin nhắn thoại, hội thoại ngắn. Nghe 2 lần."},
      writing:   {min: 50, tasks: 2, items: 0,  note: "T1: tin nhắn/email ngắn (~60-70 từ). T2: kể trải nghiệm/ mô tả (~70-80 từ)."},
      speaking:  {min: 12, prep: 12, tasks: 4, items: 0, note: "Giới thiệu, mô tả ảnh, đối thoại tình huống với giám khảo."}
    }
  },
  reading: [
    { id: "a2r1", title: "Tarea 1 · Un correo desde Valencia", kind: "mc",
      instr: "Đọc email và chọn đáp án đúng.",
      text: "Querida Paula:\nTe escribo desde Valencia, donde llevo ya un mes. Al principio fue difícil porque no conocía a nadie, pero ahora tengo muchos amigos. Vivo en un piso pequeño con una chica argentina, Camila, que trabaja en un hospital. Normalmente me levanto a las siete, desayuno rápido y voy a la oficina en bicicleta. Salgo a las cinco y, tres días por semana, voy a clases de baile. El mes que viene mi hermano viene a visitarme y vamos a viajar juntos a Granada. ¿Por qué no vienes tú también en agosto? Hay una habitación libre en mi piso. Contéstame pronto.\nUn abrazo,\nLucas",
      items: [
        { q: "Al llegar a Valencia, Lucas se sentía…", o: ["muy feliz", "solo porque no conocía a nadie", "cansado del trabajo"], a: 1, why: "“Al principio fue difícil porque no conocía a nadie”." },
        { q: "Camila es…", o: ["una compañera de piso argentina", "una compañera de la oficina", "la hermana de Lucas"], a: 0, why: "“Vivo… con una chica argentina, Camila”." },
        { q: "Lucas va a la oficina…", o: ["en autobús", "a pie", "en bicicleta"], a: 2, why: "“voy a la oficina en bicicleta”." },
        { q: "Tres días por semana, Lucas…", o: ["viaja a Granada", "va a clases de baile", "trabaja en un hospital"], a: 1, why: "“tres días por semana, voy a clases de baile”." },
        { q: "Lucas invita a Paula a…", o: ["visitarlo en agosto", "viajar a Granada con su hermano", "buscar un piso"], a: 0, why: "“¿Por qué no vienes tú también en agosto?”." }
      ] },
    { id: "a2r2", title: "Tarea 2 · Actividades (relacionar)", kind: "match",
      instr: "Ghép 5 người với 5 quảng cáo (A–G). Có 2 quảng cáo thừa.",
      texts: [
        { k: "A", t: "Excursión a la sierra\nDomingo, salida a las 8:00 desde la plaza Mayor. Lleva comida y agua. Precio: 15 €." },
        { k: "B", t: "Taller de fotografía para principiantes\nJueves de 18:00 a 20:00. Trae tu cámara o tu móvil." },
        { k: "C", t: "Clases de guitarra para niños\nMartes y viernes por la tarde. Primera clase gratis." },
        { k: "D", t: "Mercadillo solidario\nSábado, de 10:00 a 14:00, en el parque. Ropa y libros desde 1 €." },
        { k: "E", t: "Cine de verano\nPelículas españolas con subtítulos en inglés. Viernes a las 22:00. Entrada: 4 €." },
        { k: "F", t: "Curso intensivo de italiano\nDel 1 al 15 de julio, por las mañanas. Inscripciones hasta el 20 de junio." },
        { k: "G", t: "Visita guiada al Museo del Prado\nSábados a las 11:00, en español. Duración: 90 minutos." }
      ],
      items: [
        { q: "1. Marta quiere aprender a hacer buenas fotos con el móvil.", a: "B", why: "Taller de fotografía: “Trae tu cámara o tu móvil”." },
        { q: "2. Tomás busca una actividad al aire libre para el domingo.", a: "A", why: "Excursión a la sierra el domingo." },
        { q: "3. Elena quiere comprar libros baratos el sábado por la mañana.", a: "D", why: "Mercadillo: sábado 10:00–14:00, libros desde 1 €." },
        { q: "4. Nora tiene una hija de ocho años y quiere que aprenda música.", a: "C", why: "Clases de guitarra para niños." },
        { q: "5. Ben es turista y quiere ver una película española con subtítulos en inglés.", a: "E", why: "Cine de verano con subtítulos en inglés. (F y G sobran)." }
      ] },
    { id: "a2r3", title: "Tarea 3 · Noticia breve", kind: "mc",
      instr: "Đọc bản tin và trả lời.",
      text: "Una biblioteca abre por la noche\nLa biblioteca municipal de Sevilla abrirá sus puertas hasta las doce de la noche durante el mes de junio. Muchos estudiantes protestaban porque, en época de exámenes, la biblioteca cerraba a las nueve y no tenían un lugar tranquilo para estudiar. El ayuntamiento ha decidido ampliar el horario, aunque solo de lunes a jueves. Los fines de semana cerrará como siempre, a las dos de la tarde. Además, habrá café gratis en la entrada.",
      items: [
        { q: "La biblioteca abrirá hasta las doce…", o: ["todo el año", "en junio", "solo los sábados"], a: 1, why: "“durante el mes de junio”." },
        { q: "Los estudiantes protestaban porque…", o: ["la biblioteca era cara", "cerraba muy temprano", "había mucho ruido"], a: 1, why: "“cerraba a las nueve”." },
        { q: "El nuevo horario es…", o: ["de lunes a jueves", "todos los días", "solo fines de semana"], a: 0, why: "“solo de lunes a jueves”." },
        { q: "Los fines de semana, la biblioteca…", o: ["cierra a las 12", "cierra a las 14:00", "no abre"], a: 1, why: "“a las dos de la tarde” = 14:00." }
      ] }
  ],
  listening: [
    { id: "a2l1", title: "Tarea 1 · Mensajes y avisos", plays: 2,
      instr: "Nghe tin nhắn thoại và thông báo ở nhà ga.",
      audios: [
        { label: "Mensaje de voz", script: ["Hola, Ana, soy Javier. Te llamo porque el sábado no puedo ir a la cena. Tengo que trabajar hasta tarde en la oficina. ¿Podemos quedar el domingo para comer? Conozco un restaurante nuevo cerca del río. Llámame cuando puedas. Un beso."],
          items: [
            { q: "Javier no puede ir a la cena porque…", o: ["está enfermo", "tiene que trabajar", "viaja a otra ciudad"], a: 1, why: "“Tengo que trabajar hasta tarde”." },
            { q: "Javier propone…", o: ["comer el domingo", "cenar el sábado", "ir al cine"], a: 0, why: "“¿Podemos quedar el domingo para comer?”." }
          ] },
        { label: "Aviso en la estación", script: ["Atención, viajeros del tren con destino Sevilla. Por obras en la vía, el tren de las diez y veinte sale con veinticinco minutos de retraso. Saldrá desde la vía seis y no desde la vía tres. Lamentamos las molestias."],
          items: [
            { q: "¿A qué hora saldrá el tren?", o: ["10:20", "10:45", "11:00"], a: 1, why: "10:20 + 25 minutos = 10:45." },
            { q: "¿Desde qué vía saldrá?", o: ["Vía 3", "Vía 6", "Vía 20"], a: 1, why: "“desde la vía seis y no desde la vía tres”." }
          ] }
      ] },
    { id: "a2l2", title: "Tarea 2 · En la tienda de ropa", plays: 2,
      instr: "Nghe hội thoại mua sắm.",
      audios: [
        { label: "Conversación", script: [
          "A: ¿Qué tal esta camisa?",
          "B: Me gusta el color, pero es demasiado grande. ¿Tiene una talla menos?",
          "A: Sí, ahora se la traigo. Pero fíjese, la azul está rebajada: cuesta veinte euros en vez de treinta.",
          "B: Entonces me llevo la azul. ¿Puedo pagar con tarjeta?",
          "A: Claro. Pase por la caja, por favor."],
          items: [
            { q: "¿Qué problema tiene la primera camisa?", o: ["Es muy cara", "Es muy grande", "Es de otro color"], a: 1, why: "“es demasiado grande”." },
            { q: "¿Qué camisa compra el cliente?", o: ["La azul, por 20 €", "La azul, por 30 €", "La primera, más pequeña"], a: 0, why: "“la azul… veinte euros en vez de treinta… me llevo la azul”." },
            { q: "¿Cómo va a pagar?", o: ["En efectivo", "Con tarjeta", "No lo dice"], a: 1, why: "“¿Puedo pagar con tarjeta?”" }
          ] }
      ] },
    { id: "a2l3", title: "Tarea 3 · Planes de vacaciones", plays: 2,
      instr: "Hai người kể về kế hoạch kỳ nghỉ.",
      audios: [
        { label: "Persona 1", script: ["Este verano voy a pasar dos semanas en la costa con mis primos. Alquilamos un apartamento muy cerca de la playa. Nos encanta bucear, así que vamos a alquilar el equipo allí. Lo malo es que el viaje en coche dura seis horas."],
          items: [
            { q: "¿Con quién va de vacaciones?", o: ["Con sus primos", "Con sus padres", "Solo"], a: 0, why: "“con mis primos”." },
            { q: "¿Qué es lo malo del viaje?", o: ["El precio", "Que dura mucho", "El clima"], a: 1, why: "“el viaje en coche dura seis horas”." }
          ] },
        { label: "Persona 2", script: ["Yo no puedo viajar este año porque estoy ahorrando para comprar un coche. Pero voy a hacer excursiones de un día a pueblos cercanos. El próximo sábado vamos a visitar un castillo, y llevaré un bocadillo para comer en el campo."],
          items: [
            { q: "¿Por qué no viaja este año?", o: ["Está ahorrando para un coche", "No tiene vacaciones", "Está enfermo"], a: 0, why: "“estoy ahorrando para comprar un coche”." },
            { q: "El sábado va a…", o: ["visitar un castillo", "ir a la playa", "trabajar"], a: 0, why: "“vamos a visitar un castillo”." }
          ] }
      ] }
  ],
  writing: [
    { id: "a2w1", title: "Tarea 1 · Responder a una invitación", minW: 60, maxW: 80,
      instr: "Un amigo te invita a su fiesta de cumpleaños el sábado. No puedes ir. Escribe un mensaje (60–80 palabras): agradece, explica por qué no puedes ir y propón otro plan.",
      points: ["Saludo y despedida", "Agradecer la invitación", "Motivo claro (trabajo, viaje, examen…)", "Proponer otro plan con día/hora", "60–80 palabras"],
      phrases: ["Muchas gracias por invitarme.", "Lo siento, pero no puedo ir porque…", "Tengo que + infinitivo", "¿Qué tal si quedamos el domingo?", "Espero que lo pases muy bien."],
      model: "Hola, Miguel:\nMuchas gracias por invitarme a tu cumpleaños. Lo siento mucho, pero no puedo ir porque el sábado tengo que trabajar hasta las nueve de la noche. Espero que lo pases muy bien con tus amigos.\n¿Qué tal si quedamos el domingo para tomar un café y te doy tu regalo? Puedo a las cinco de la tarde, en el centro.\nUn abrazo,\nLinh" },
    { id: "a2w2", title: "Tarea 2 · Mi último viaje", minW: 70, maxW: 90,
      instr: "Escribe en tu blog sobre un viaje o fin de semana que hiciste (70–90 palabras): adónde fuiste, con quién, qué hiciste y qué te gustó.",
      points: ["Pretérito indefinido (fui, comí, visité…)", "Conectores: primero, después, por la tarde, al final", "Opinión (me encantó, fue…)", "70–90 palabras"],
      phrases: ["El fin de semana pasado fui a…", "Fuimos en tren / en coche.", "Primero… después… por la tarde…", "Lo mejor fue…", "Me gustó mucho porque…"],
      model: "El fin de semana pasado fui a Đà Lạt con mis amigas. Fuimos en autobús y llegamos por la mañana. Primero desayunamos en un café pequeño y después visitamos un jardín de flores muy bonito. Por la tarde dimos un paseo en bicicleta alrededor del lago. Lo mejor fue la comida: probé una sopa deliciosa. Me gustó mucho porque hacía fresco y la gente fue muy amable. ¡Quiero volver pronto!" }
  ],
  speaking: [
    { id: "a2s1", title: "Tarea 1 · Hablar de ti y de tu ciudad", prep: 3, time: 3,
      prompt: "Habla de tu ciudad y de tu rutina: dónde vives, cómo es, qué se puede hacer, qué haces normalmente un día de la semana.",
      phrases: ["Vivo en… desde hace…", "Es una ciudad grande / tranquila.", "Se puede visitar / comer / pasear…", "Normalmente me levanto a las…", "Por la tarde suelo…"],
      model: "Vivo en Hanói desde que nací. Es una ciudad grande, ruidosa pero muy interesante. Se puede visitar el lago Hoàn Kiếm y probar comida callejera muy rica, como el phở. Normalmente me levanto a las seis y media, desayuno y voy al trabajo en moto. Por la tarde suelo estudiar español una hora. Los fines de semana quedo con mis amigos para tomar café." },
    { id: "a2s2", title: "Tarea 2 · Describir una foto", prep: 3, time: 3,
      prompt: "Imagina una foto: dos amigos montan en bicicleta por un camino junto a un río. Uno lleva una mochila roja. Hay montañas al fondo y el día es nublado. Descríbela y di qué crees que van a hacer después.",
      phrases: ["En primer plano / al fondo", "Parece que…", "Llevan / Está llevando…", "Creo que van a…", "Me gustaría hacer esto porque…"],
      model: "En la foto veo a dos amigos que van en bicicleta por un camino junto a un río. En primer plano hay un chico con una mochila roja y una camiseta blanca. Al fondo hay montañas y el cielo está nublado. Parece que están contentos y que hacen deporte. Creo que van a parar para comer algo o descansar. Me gustaría hacer esto porque me encanta estar en la naturaleza." },
    { id: "a2s3", title: "Tarea 3 · Pedir información (diálogo)", prep: 2, time: 3,
      prompt: "Estás en una agencia de viajes. Quieres ir a Granada este fin de semana. Pregunta por transporte, precio, horarios y alojamiento. El examinador es el empleado.",
      phrases: ["Buenos días, quería información sobre…", "¿A qué hora sale el tren / autobús?", "¿Cuánto cuesta el billete de ida y vuelta?", "¿Hay algún hotel barato cerca del centro?", "Me lo voy a pensar. Gracias."],
      model: "— Buenos días. ¿En qué puedo ayudarle?\n— Hola, quería información sobre viajes a Granada este fin de semana.\n— Claro. Hay un tren que sale el viernes a las 15:00.\n— ¿Cuánto cuesta el billete de ida y vuelta?\n— Ochenta euros.\n— ¿Y hay algún hotel barato cerca del centro?\n— Sí, el Hotel Sol, a sesenta euros la noche.\n— Perfecto, me lo voy a pensar. Muchas gracias." }
  ],
  vocab: [
    ["quedar con alguien", "hẹn gặp ai", "He quedado con Ana a las cinco."], ["alquilar", "thuê", "Quiero alquilar un piso."], ["el alquiler", "tiền thuê nhà", "El alquiler es caro."],
    ["el vecino / la vecina", "hàng xóm", "Mi vecino es muy amable."], ["el horario", "thời gian biểu, giờ mở cửa", "¿Cuál es el horario del museo?"], ["el retraso", "sự chậm trễ", "El tren llega con retraso."],
    ["la talla", "cỡ (quần áo)", "¿Tiene una talla más grande?"], ["rebajado", "giảm giá", "Estos zapatos están rebajados."], ["aprender", "học, học được", "Quiero aprender a cocinar."],
    ["acordarse de", "nhớ ra", "No me acuerdo de su nombre."], ["quedarse", "ở lại / còn lại", "Me quedo en casa."], ["ahorrar", "tiết kiệm", "Ahorro para un viaje."],
    ["la reunión", "cuộc họp", "Tengo una reunión a las diez."], ["el atasco", "tắc đường", "Hay mucho atasco hoy."], ["la receta", "công thức nấu ăn / đơn thuốc", "Esta receta es muy fácil."],
    ["resfriado / constipado", "bị cảm", "Estoy resfriado."], ["el dolor de cabeza", "đau đầu", "Tengo dolor de cabeza."], ["la cita (médica)", "cuộc hẹn (khám)", "Tengo cita con el médico."],
    ["recomendar", "giới thiệu, khuyên", "Te recomiendo este restaurante."], ["probar", "thử", "Prueba esta tarta."], ["la entrada", "vé vào cửa", "Las entradas cuestan diez euros."],
    ["perderse", "bị lạc", "Me he perdido."], ["la semana que viene", "tuần sau", "La semana que viene viajo."], ["de vez en cuando", "thỉnh thoảng", "De vez en cuando voy al cine."]
  ],
  grammar: [
    { title: "Pretérito perfecto vs. indefinido",
      body: "<p><b>Perfecto</b> (he/has/ha + participio): hành động trong khoảng thời gian chưa kết thúc: <i>hoy, esta semana, este año, ya, todavía no, nunca</i>. → <i>Hoy he comido paella.</i><br><b>Indefinido</b>: hành động đã xong, mốc thời gian đã qua: <i>ayer, el año pasado, en 2020</i>. → <i>Ayer comí paella.</i></p>",
      quiz: [
        { q: "Esta mañana ___ (yo, tomar) dos cafés.", o: ["he tomado", "tomé", "tomaba"], a: 0, why: "“Esta mañana” là khoảng thời gian chưa kết thúc → perfecto." },
        { q: "El año pasado ___ (nosotros, viajar) a Italia.", o: ["hemos viajado", "viajamos", "viajábamos"], a: 1, why: "“El año pasado” → indefinido." },
        { q: "Ayer ___ (ella, llegar) tarde.", o: ["ha llegado", "llegó", "llegaba"], a: 1, why: "Ayer → indefinido (llegó)." }
      ] },
    { title: "Ir a + infinitivo y estar + gerundio",
      body: "<p><b>Ir a + infinitivo</b>: kế hoạch gần: <i>Voy a estudiar esta noche.</i><br><b>Estar + gerundio</b>: đang làm: <i>Estoy estudiando.</i> Gerundio: -ando (hablar → hablando), -iendo (comer → comiendo, vivir → viviendo).</p>",
      quiz: [
        { q: "Ahora mismo mi hermano ___ la comida.", o: ["está preparando", "va a preparar", "preparó"], a: 0, why: "“Ahora mismo” → đang làm → estar + gerundio." },
        { q: "El sábado ___ visitar a mis abuelos.", o: ["estoy", "voy a", "he"], a: 1, why: "Kế hoạch → ir a + infinitivo." }
      ] },
    { title: "Imperativo afirmativo (tú / usted)",
      body: "<p>Tú: dạng <i>he/she</i> của presente: <i>habla, come, escribe</i>. Bất quy tắc: <i>ven, sal, haz, di, ve, pon, ten, sé</i>.<br>Usted: <i>hable, coma, escriba</i>. Đại từ đứng sau và dính liền: <i>Dímelo. Siéntese.</i></p>",
      quiz: [
        { q: "(Tú, venir) ___ aquí, por favor.", o: ["Viene", "Ven", "Vengas"], a: 1, why: "Bất quy tắc: ven." },
        { q: "(Usted, comer) ___ más verdura.", o: ["Come", "Coma", "Comas"], a: 1, why: "Usted → coma." }
      ] },
    { title: "Comparativos",
      body: "<p><i>más/menos + adj + que</i>, <i>tan + adj + como</i>, <i>tanto/a/os/as + sustantivo + como</i>. Bất quy tắc: <i>mejor, peor, mayor, menor</i>.<br><i>Valencia es más pequeña que Madrid. Este libro es mejor que ese.</i></p>",
      quiz: [
        { q: "Mi casa es ___ grande ___ la tuya. (bằng nhau)", o: ["tan… como", "más… que", "tanto… como"], a: 0, why: "Bằng nhau với tính từ → tan… como." },
        { q: "Esta película es ___ que la otra. (tốt hơn)", o: ["más buena", "mejor", "más mejor"], a: 1, why: "bueno → mejor (không dùng “más buena/más mejor”)." }
      ] }
  ]
};
