(function(){
const {R, RN, RM, LT, W, SP, G, add, V, addG} = window.DX;

/* ===== READING ===== */
add('B1', 'reading', [
  RM('Reseñas de restaurantes (relacionar)', 'Ghép 6 câu với 7 đánh giá (A–G). Có 1 đánh giá thừa.', [
    'Fui con mi pareja por su aniversario. La comida estaba rica, aunque las raciones eran pequeñas para el precio. El ambiente romántico compensó todo.',
    'Pedimos una mesa para ocho personas y nos atendieron enseguida. El camarero nos recomendó platos vegetarianos que no estaban en la carta. Volveremos.',
    'Llevamos media hora esperando y nadie nos ha traído ni el agua. Lo único bueno es la terraza, con vistas al río.',
    'Es un local pequeño y muy ruidoso, pero el menú del día es una ganga: tres platos y postre por diez euros. Ideal para comer entre semana.',
    'Fuimos con nuestros hijos y el personal fue muy amable: nos trajeron sillas altas y un menú infantil. Nos sentimos como en casa.',
    'Tuvimos una intoxicación después de cenar allí. No lo recomiendo. Además, los precios son abusivos.',
    'El restaurante ofrece cocina de autor y platos muy creativos. Se nota el cariño del chef. Recomiendo reservar con antelación.'
  ], [['1. Alaba la relación calidad–precio del menú diario.', 'D', 'Menú del día: 3 platos + postre por 10 €.'], ['2. Destaca la atención al personal con niños.', 'E', 'Sillas altas y menú infantil.'], ['3. Se queja de la espera pero valora el espacio exterior.', 'C', 'Espera + terraza.'], ['4. Alaba el ambiente aunque critica las raciones.', 'A', 'Ambiente romántico; raciones pequeñas.'], ['5. Elogia la flexibilidad para un grupo grande.', 'B', 'Mesa para ocho, platos fuera de carta.'], ['6. Aconseja anticipar la reserva y destaca la creatividad.', 'G', 'Cocina de autor; reservar con antelación. (F sobra)']]),
  RM('Viajes y excursiones (relacionar)', 'Ghép 5 người với 7 chuyến đi (A–G). Có 2 chuyến thừa.', [
    'Ruta en bici por la Vía Verde. 3 días, alojamiento en casas rurales. Nivel medio. Bicicleta incluida.',
    'Crucero por el Mediterráneo. 7 días, todo incluido. Excursiones en cada puerto. Plazas para familias.',
    'Escapada gastronómica a San Sebastián. 2 noches, visita a mercados y cena en un restaurante con estrella.',
    'Voluntariado en un parque natural de Costa Rica. 15 días. Alojamiento en cabañas. Se requiere nivel básico de inglés.',
    'Senderismo en los Picos de Europa. 5 días, nivel alto. Guía de montaña incluido.',
    'Fin de semana en Madrid: museos, teatro y tapas. Hotel céntrico. Entradas incluidas.',
    'Curso de surf y yoga en Fuerteventura. Una semana, alojamiento frente al mar.'
  ], [['1. Laura quiere ayudar en un proyecto de conservación y practicar idiomas.', 'D', 'Voluntariado en parque natural.'], ['2. Javier es un gran aficionado a la montaña y busca un reto.', 'E', 'Senderismo nivel alto.'], ['3. Marta quiere viajar en familia y no preocuparse por nada.', 'B', 'Todo incluido, familias.'], ['4. Un matrimonio mayor quiere una escapada cultural de pocos días.', 'F', 'Madrid, museos y teatro.'], ['5. Clara adora comer bien y quiere un viaje corto.', 'C', 'Escapada gastronómica. (A y G sobran)']]),
  RM('Estudiar en el extranjero (relacionar)', 'Ghép 6 câu với 4 người (A–D). Mỗi người có thể được chọn nhiều lần.', [
    'Hai, 22 años. «Estudiar un año en Valencia me cambió la vida. Al principio me costaba entender a los españoles porque hablaban muy rápido, pero ahora me defiendo mucho mejor. Eso sí, echo de menos la comida de mi país.»',
    'Sofía, 25 años. «Hice un máster en Alemania con una beca. Lo más difícil fue encontrar piso. La universidad era exigente, pero aprendí a organizarme y ahora tengo mucha más confianza.»',
    'Jorge, 20 años. «No me atrevo a irme fuera. Me da miedo sentirme solo y no entender nada. Prefiero hacer cursos en línea con profesores de otros países.»',
    'Mei, 28 años. «Trabajo y estudio a la vez en Madrid. Es duro, pero conozco a gente de todo el mundo. Recomiendo vivir en un piso compartido para mejorar el idioma.»'
  ], [['1. Piensa que compartir vivienda ayuda a aprender el idioma.', 'D', 'Piso compartido.'], ['2. Destaca el esfuerzo de buscar alojamiento.', 'B', 'Lo más difícil fue encontrar piso.'], ['3. Prefiere formarse sin salir de su país.', 'C', 'Cursos en línea.'], ['4. Cuenta cómo mejoró su comprensión oral.', 'A', 'Antes no entendía; ahora se defiende.'], ['5. Combina trabajo y estudios.', 'D', 'Trabajo y estudio a la vez.'], ['6. Admite que añora algo de su cultura.', 'A', 'Echo de menos la comida.']]),
  R('Artículo: el coche compartido', 'Đọc và chọn đáp án.', 'Cada vez más ciudadanos optan por compartir coche para ir al trabajo. Según una encuesta, el 30 % de los conductores de áreas metropolitanas ha probado esta fórmula alguna vez. Los usuarios destacan el ahorro en gasolina y aparcamiento y la reducción de atascos. Sin embargo, no todo son ventajas: compartir coche exige coordinar horarios y, para algunas personas, supone perder libertad. Las empresas empiezan a ofrecer incentivos, como plazas de aparcamiento preferentes, para fomentar esta práctica. Los expertos coinciden en que, para que el sistema funcione, hacen falta aplicaciones sencillas y un transporte público fiable como alternativa.', [['El 30 % de los conductores…', 'comparte coche siempre|lo ha probado alguna vez|nunca lo usará', 1, '“ha probado esta fórmula alguna vez”.'], ['Una desventaja es…', 'el precio|la dificultad de coordinar horarios|el ruido', 1, '“exige coordinar horarios”.'], ['Las empresas…', 'prohíben el coche compartido|ofrecen incentivos|no hacen nada', 1, '“ofrecer incentivos”.'], ['Según los expertos, hace falta…', 'más coches|aplicaciones sencillas y buen transporte público|más carreteras', 1, '“aplicaciones sencillas y un transporte público fiable”.']]),
  R('Dormir bien: consejos', 'Đọc và chọn đáp án.', 'Dormir mal no solo causa cansancio: también afecta a la memoria, al estado de ánimo y al sistema inmunitario. Los especialistas recomiendan dormir entre siete y nueve horas y mantener un horario regular, incluso los fines de semana. Es aconsejable evitar las pantallas una hora antes de acostarse, porque la luz azul reduce la producción de melatonina, la hormona del sueño. Además, conviene que el dormitorio esté oscuro, silencioso y a una temperatura fresca. El café y las comidas copiosas por la noche tampoco ayudan. Si, a pesar de todo, el problema continúa más de un mes, hay que consultar a un médico.', [['Dormir mal afecta a…', 'solo al cansancio|la memoria y el estado de ánimo|solo al peso', 1, '“la memoria, el estado de ánimo y el sistema inmunitario”.'], ['Se aconseja…', 'dormir más los fines de semana|mantener un horario regular|dormir menos', 1, '“mantener un horario regular”.'], ['La luz azul…', 'ayuda a dormir|reduce la melatonina|no tiene efecto', 1, '“reduce la producción de melatonina”.'], ['Hay que ir al médico si el problema…', 'dura una semana|continúa más de un mes|aparece una noche', 1, '“más de un mes”.']]),
  R('Carta formal de queja', 'Đọc thư và chọn đáp án.', 'Muy señores míos:\nLes escribo en relación con el portátil que compré en su tienda el pasado 3 de octubre. A las dos semanas, la pantalla empezó a parpadear y, cuando lo llevé al servicio técnico, me dijeron que la reparación no estaba cubierta por la garantía. Considero que se trata de un defecto de fábrica. Por ello, les solicito que lo reparen sin coste o, en su defecto, me devuelvan el importe íntegro. Adjunto copia de la factura. Quedo a la espera de su respuesta en un plazo de diez días.\nAtentamente, Rosa Vidal', [['¿Cuál es el problema?', 'el portátil no enciende|la pantalla parpadea|el teclado no funciona', 1, '“la pantalla empezó a parpadear”.'], ['El servicio técnico dijo que…', 'estaba en garantía|no estaba cubierto por la garantía|no tenía solución', 1, '“no estaba cubierta por la garantía”.'], ['Rosa solicita…', 'reparación gratis o devolución del dinero|un descuento|otro modelo', 0, '“lo reparen sin coste o… devuelvan el importe”.'], ['¿Qué plazo da?', '48 horas|diez días|un mes', 1, '“un plazo de diez días”.']]),
  R('Blog: mis primeros meses en España', 'Đọc blog.', 'Llevo cuatro meses en Sevilla y todavía me sorprenden algunas costumbres. Lo primero que noté fue el horario: aquí se come a las dos o tres de la tarde y se cena a las diez. Al principio me moría de hambre, pero ya me he acostumbrado. También me sorprendió que la gente hable tan alto en los bares y que las conversaciones parezcan discusiones, aunque en realidad son muy amistosas. Lo que más me gusta es la sobremesa: después de comer, la gente se queda charlando durante horas. En mi país eso sería impensable. Creo que he aprendido a vivir con menos prisa.', [['¿Qué le sorprendió primero?', 'el idioma|el horario de comidas|el clima', 1, '“Lo primero… el horario”.'], ['Las conversaciones en los bares parecen…', 'tristes|discusiones|aburridas', 1, '“parezcan discusiones”.'], ['Lo que más le gusta es…', 'la sobremesa|la siesta|el tráfico', 0, '“Lo que más me gusta es la sobremesa”.'], ['En su opinión, ha aprendido a…', 'comer más|vivir con menos prisa|hablar más alto', 1, '“vivir con menos prisa”.']]),
  R('Entrevista a una cocinera', 'Đọc đoạn phỏng vấn.', '—¿Cómo empezó su pasión por la cocina?\n—En casa de mi abuela. Con seis años ya la ayudaba a hacer croquetas. Ella decía que cocinar es una forma de querer a los demás.\n—¿Ha cambiado mucho la cocina en estos años?\n—Muchísimo. Hoy los clientes se preocupan más por el origen de los ingredientes y por el desperdicio. En mi restaurante compramos solo a productores locales.\n—¿Qué consejo da a quien empieza?\n—Que no tengan prisa. Las mejores recetas necesitan tiempo y mucha práctica. Y que no tengan miedo a equivocarse.', [['Su pasión empezó…', 'en la escuela|en casa de su abuela|en un restaurante', 1, '“En casa de mi abuela”.'], ['Según la cocinera, hoy los clientes se preocupan por…', 'el precio|el origen de los ingredientes y el desperdicio|el tamaño de las raciones', 1, '“origen… y por el desperdicio”.'], ['En su restaurante compran…', 'a supermercados|a productores locales|en el extranjero', 1, '“solo a productores locales”.'], ['Su consejo es…', 'tener prisa|no temer equivocarse|estudiar fuera', 1, '“no tengan miedo a equivocarse”.']]),
  R('Carta al director', 'Đọc thư và chọn đáp án.', 'Sr. director:\nMe dirijo a usted para expresar mi preocupación por el cierre del único cine de nuestro barrio. Durante décadas, ese lugar fue punto de encuentro para jóvenes y mayores. Entiendo que las plataformas de streaming han reducido el público, pero creo que el ayuntamiento debería apoyar estos espacios culturales con ayudas, porque la cultura no solo se mide en beneficios económicos. Sin ellos, los barrios pierden parte de su identidad. Espero que las autoridades reconsideren su decisión.\nMarta López', [['La autora escribe para…', 'felicitar al ayuntamiento|expresar preocupación por el cierre del cine|pedir un trabajo', 1, '“expresar mi preocupación por el cierre”.'], ['Según ella, el cine fue…', 'un negocio ruinoso|un punto de encuentro|un lugar peligroso', 1, '“punto de encuentro”.'], ['Propone que el ayuntamiento…', 'compre el cine|dé ayudas|construya otro', 1, '“apoyar… con ayudas”.'], ['Su idea principal es que…', 'solo importan los beneficios|la cultura da identidad al barrio|el streaming es malo', 1, '“los barrios pierden parte de su identidad”.']])
]);

/* ===== LISTENING ===== */
add('B1', 'listening', [
  LT('Tin radio ngắn', 'Nghe hai bản tin.', [
    ['Noticia 1', 'El ayuntamiento ha anunciado que el próximo sábado se cerrará el centro histórico al tráfico durante todo el día con motivo de la fiesta del libro. Se instalarán más de cincuenta casetas y habrá lecturas de autores locales. Los vecinos podrán dejar su coche en los aparcamientos de las afueras y usar autobuses gratuitos.', [['¿Por qué se cierra el centro?', 'por obras|por la fiesta del libro|por una manifestación', 1, '“con motivo de la fiesta del libro”.'], ['¿Qué ofrece el ayuntamiento a los vecinos?', 'autobuses gratuitos|aparcamiento gratis en el centro|taxis', 0, '“autobuses gratuitos”.'], ['¿Cuántas casetas habrá?', 'unas veinte|más de cincuenta|cien', 1, '“más de cincuenta”.']]],
    ['Noticia 2', 'Un estudio de la Universidad de Navarra revela que los españoles duermen de media seis horas y media, una hora menos de lo recomendado. Los investigadores atribuyen el problema al uso del móvil en la cama y a los horarios laborales largos. Proponen adelantar la hora de la cena y reducir las pantallas por la noche.', [['¿Cuánto duermen de media los españoles?', 'siete horas y media|seis horas y media|cinco horas', 1, '“seis horas y media”.'], ['Una causa del problema es…', 'el café|el uso del móvil en la cama|el calor', 1, '“uso del móvil en la cama”.'], ['Los investigadores proponen…', 'cenar más temprano|dormir la siesta|trabajar menos días', 0, '“adelantar la hora de la cena”.']]]
  ]),
  LT('Hội thoại: bạn bè lên kế hoạch', 'Nghe hội thoại.', [['Conversación', 'A: ¿Qué vamos a hacer el fin de semana? | B: Había pensado ir a la sierra, pero dicen que va a llover. | A: Entonces podríamos ir al museo de ciencias. Hay una exposición nueva. | B: Buena idea. ¿Y si luego cenamos en ese restaurante italiano? | A: Vale, pero reservo yo porque siempre está lleno. | B: Perfecto. Yo me encargo de las entradas.', [['¿Por qué cambian el plan de la sierra?', 'por el tráfico|por la lluvia prevista|por una enfermedad', 1, '“va a llover”.'], ['¿Qué van a visitar?', 'una exposición de ciencias|un parque|un concierto', 0, '“museo de ciencias… exposición nueva”.'], ['¿Quién reserva el restaurante?', 'el hombre|la mujer|los dos', 1, '“reservo yo” (A, la mujer).']]]]),
  LT('Phỏng vấn: nhà thiết kế', 'Nghe phỏng vấn.', [['Entrevista', 'A: Lucas, ¿cómo llegaste al mundo del diseño? | B: Casualmente. Estudiaba Ingeniería, pero un día me apunté a un curso de diseño gráfico y descubrí que era lo que me gustaba. | A: ¿Y cómo fueron tus comienzos? | B: Difíciles. Trabajé gratis durante un año para crear un portafolio. Sin embargo, ese esfuerzo me abrió muchas puertas. | A: ¿Qué recomendarías a los jóvenes? | B: Que sean pacientes y que no dejen de aprender. Las herramientas cambian rápido.', [['¿Qué estudiaba Lucas antes?', 'Arte|Ingeniería|Periodismo', 1, '“Estudiaba Ingeniería”.'], ['¿Qué hizo para empezar?', 'trabajó gratis un año|pidió un préstamo|viajó al extranjero', 0, '“Trabajé gratis durante un año”.'], ['Su consejo es…', 'ser pacientes y seguir aprendiendo|buscar dinero rápido|cambiar de profesión', 0, '“sean pacientes… no dejen de aprender”.']]]]),
  LT('Ý kiến: mạng xã hội', 'Nghe hai người nói.', [
    ['Hablante 1', 'Yo creo que las redes sociales nos unen más de lo que pensamos. Gracias a ellas hablo cada semana con mi hermana, que vive en Canadá. Reconozco que a veces pierdo el tiempo, pero no las cambiaría.', [['Para el hablante, las redes sociales…', 'separan a las familias|ayudan a mantener el contacto|son inútiles', 1, '“nos unen… hablo cada semana con mi hermana”.'], ['Reconoce que…', 'a veces pierde el tiempo|nunca las usa|las odia', 0, '“a veces pierdo el tiempo”.']]],
    ['Hablante 2', 'A mí me preocupa que los jóvenes comparen su vida con la de los demás. Todo el mundo muestra solo lo bueno y eso genera ansiedad. Yo he borrado mis cuentas y me siento más tranquila.', [['¿Qué le preocupa?', 'la privacidad|que los jóvenes se comparen con otros|el precio de internet', 1, '“comparen su vida con la de los demás”.'], ['¿Qué hizo ella?', 'borró sus cuentas|abrió una cuenta|compró un móvil nuevo', 0, '“he borrado mis cuentas”.']]]
  ]),
  LT('Hội thoại: ở công ty', 'Nghe hội thoại.', [['Conversación', 'A: Oye, Marta, ¿has terminado el informe? | B: Casi. Me falta la última parte, pero el cliente ha pedido cambiar los gráficos. | A: Entonces mañana no llegarás a la reunión de las nueve. | B: Sí llego, pero tendré que venir una hora antes. Si me ayudas con los datos, acabaré antes. | A: Claro, ahora termino un correo y te echo una mano.', [['¿Qué le falta a Marta?', 'la última parte del informe|los gráficos nuevos|el correo', 0, '“Me falta la última parte”.'], ['¿Qué ha pedido el cliente?', 'más datos|cambiar los gráficos|retrasar la reunión', 1, '“cambiar los gráficos”.'], ['¿Qué hará su compañero?', 'ayudarla con los datos|ir a la reunión por ella|escribir el informe', 0, '“te echo una mano”.']]]]),
  LT('Quảng cáo & thông báo', 'Nghe và chọn.', [
    ['Anuncio', 'Descubre la nueva aplicación Aprende+: lecciones de diez minutos, corrección con inteligencia artificial y un tutor que responde tus dudas las veinticuatro horas. Descárgala gratis durante el primer mes y, si te suscribes antes del treinta y uno de diciembre, obtendrás un cuarenta por ciento de descuento.', [['¿Cuánto duran las lecciones?', 'diez minutos|treinta minutos|una hora', 0, '“lecciones de diez minutos”.'], ['¿Qué hay que hacer para obtener el descuento?', 'suscribirse antes del 31 de diciembre|descargarla gratis|invitar a un amigo', 0, '“si te suscribes antes del treinta y uno de diciembre”.']]],
    ['Aviso', 'Se comunica a los usuarios de la biblioteca que, por obras de mantenimiento, la sala de estudio permanecerá cerrada del lunes al miércoles. Podrán utilizar la sala de lectura de la primera planta, que abrirá hasta las diez de la noche.', [['La sala de estudio está cerrada…', 'del lunes al miércoles|toda la semana|el fin de semana', 0, '“del lunes al miércoles”.'], ['La alternativa es…', 'la sala de lectura de la primera planta|otra biblioteca|estudiar en casa', 0, '“sala de lectura de la primera planta”.']]]
  ]),
  LT('Podcast: tiếng Tây Ban Nha ở Mỹ Latinh', 'Nghe đoạn podcast.', [['Podcast', 'Hoy hablamos de las diferencias entre el español de España y el de América Latina. Por ejemplo, en muchos países latinoamericanos se usa «ustedes» en lugar de «vosotros», y en Argentina se dice «vos» en vez de «tú». También cambia el vocabulario: el coche es «carro» en Colombia y «auto» en Chile. Aun así, todos nos entendemos, y estas variaciones enriquecen el idioma.', [['En Latinoamérica se usa «ustedes» en lugar de…', 'tú|vosotros|vos', 1, '“ustedes en lugar de vosotros”.'], ['En Argentina se dice…', 'vos|usted solo|ustedes', 0, '“vos en vez de tú”.'], ['La conclusión es que las variaciones…', 'dificultan la comunicación|enriquecen el idioma|son un error', 1, '“enriquecen el idioma”.']]]])
]);

/* ===== WRITING ===== */
add('B1', 'writing', [
  W('Thư trang trọng: xin thông tin khóa học', 90, 110, 'Bạn muốn đăng ký một khóa học tiếng Tây Ban Nha ở Madrid. Escribe un correo a la escuela: pide información sobre fechas, precio y alojamiento, y pregunta si hay descuentos.', 'Saludo formal|Presentación y motivo|Al menos 3 preguntas (fechas, precio, alojamiento)|Descuentos|Despedida formal', 'Me dirijo a ustedes para…|Quisiera saber…|¿Podrían informarme sobre…?|Les agradecería que…|Atentamente', 'Estimados señores:\nMe dirijo a ustedes porque estoy interesada en su curso intensivo de español para este verano. Quisiera saber en qué fechas empiezan los cursos de julio y cuánto cuestan. Además, ¿podrían informarme sobre las opciones de alojamiento y si ofrecen algún descuento para estudiantes? Les agradecería que me enviaran el folleto con toda la información.\nAtentamente,\nLinh Nguyen'),
  W('Bài ý kiến: du lịch bền vững', 130, 160, 'En un foro preguntan: «¿Cómo podemos viajar de forma más sostenible?». Escribe tu opinión con tres propuestas y una conclusión.', 'Introducción con postura|Tres propuestas concretas|Ejemplo personal|Conectores|Conclusión', 'En mi opinión…|En primer lugar…|Además…|Por ejemplo…|Para concluir…', 'En mi opinión, viajar de forma sostenible es posible si cambiamos algunos hábitos.\nEn primer lugar, deberíamos elegir medios de transporte menos contaminantes, como el tren, en lugar del avión para distancias cortas. Además, es importante alojarse en pequeños negocios locales, porque así el dinero se queda en la comunidad. Por último, conviene evitar los destinos masificados y visitar lugares menos conocidos.\nPor ejemplo, el año pasado recorrí el norte de Vietnam en tren y fue una experiencia mucho más auténtica.\nPara concluir, no se trata de viajar menos, sino de viajar mejor.'),
  W('Email cho bạn: kể chuyện đã xảy ra', 90, 110, 'Escribe a un amigo y cuéntale una anécdota divertida o inesperada que te pasó la semana pasada. Incluye dónde estabas, qué pasó y cómo terminó.', 'Saludo informal|Contexto (imperfecto)|Hechos (indefinido)|Final y reacción|Despedida', 'Te voy a contar algo…|Estaba…cuando…|De repente…|Al final…|¡No te lo vas a creer!', 'Hola, Álex:\n¡No te vas a creer lo que me pasó el martes! Estaba esperando el autobús bajo la lluvia cuando, de repente, un perro enorme me quitó el bocadillo de la mano. Salí corriendo detrás de él, pero resbalé y me caí en un charco. Una señora me ayudó y se rio mucho. Al final, me compró otro bocadillo. ¡Qué vergüenza!\nUn abrazo,\nLinh'),
  W('Thư trang trọng: phàn nàn về tiếng ồn', 90, 110, 'Escribe una carta al presidente de tu comunidad de vecinos: explica el problema de ruido en el edificio, desde cuándo ocurre y qué soluciones propones.', 'Saludo formal|Descripción del problema|Desde cuándo|Soluciones|Despedida', 'Le escribo para…|Desde hace… meses…|Me gustaría proponer…|Quedo a su disposición.', 'Estimado presidente:\nLe escribo para comunicarle un problema de ruido en el edificio. Desde hace dos meses, el vecino del piso superior pone música alta por las noches, y no puedo dormir. Ya hablé con él, pero no ha cambiado nada. Me gustaría proponer que se establezca un horario de silencio a partir de las diez de la noche. Quedo a su disposición para cualquier reunión.\nUn saludo cordial,\nLinh Nguyen'),
  W('Đánh giá một bộ phim/quyển sách', 130, 160, 'Escribe una reseña de una película o un libro que te gustó: de qué trata, qué te gustó y por qué lo recomiendas.', 'Presentación|Resumen sin destripar|Opinión argumentada|Recomendación', 'La película trata de…|Lo que más me gustó fue…|Es muy recomendable porque…|Sin embargo…', 'La película «Parásitos» trata de dos familias de clases sociales muy distintas cuyas vidas se cruzan. Lo que más me gustó fue la forma de mezclar humor y tensión. Los actores están excelentes y la historia sorprende a cada momento. Sin embargo, algunas escenas son duras. Es muy recomendable porque invita a reflexionar sobre la desigualdad sin ser aburrida.'),
  W('Thư động viên bạn thi', 90, 110, 'Un amigo está muy nervioso por un examen importante. Escríbele un correo para animarle, darle consejos y proponerle un plan para después.', 'Saludo|Ánimo|Dos consejos|Plan futuro|Despedida', 'No te preocupes.|Seguro que…|Te aconsejo que…|Cuando termines…|Mucho ánimo', 'Hola, Pablo:\nSé que estás muy nervioso, pero seguro que te irá muy bien porque has estudiado mucho. Te aconsejo que duermas bien la noche anterior y que repases solo lo más importante. Cuando termines el examen, te invito a cenar para celebrarlo. ¡Mucho ánimo!\nUn abrazo,\nLinh'),
  W('Bài viết: một người ảnh hưởng đến bạn', 130, 160, 'Escribe un texto sobre una persona que ha influido mucho en tu vida: quién es, cómo la conociste y qué te ha enseñado.', 'Quién es|Cómo la conociste|Qué te enseñó|Reflexión', 'Una persona que ha influido mucho en mí es…|La conocí cuando…|Me enseñó que…|Gracias a ella…', 'Una persona que ha influido mucho en mí es mi profesora de secundaria, la señora Hạnh. La conocí cuando tenía quince años y era muy tímida. Ella me animó a participar en un concurso de debate. Me enseñó que equivocarse no es un fracaso, sino parte del aprendizaje. Gracias a ella, hoy no tengo miedo de hablar en público ni de aprender idiomas.'),
  W('Phản hồi về khách sạn', 90, 110, 'Has pasado tres noches en un hotel. Escribe una opinión en una web de viajes: lo bueno, lo malo y si lo recomendarías.', 'Contexto|Aspectos positivos|Aspectos negativos|Recomendación', 'Me alojé en…|Lo mejor fue…|Lo peor fue…|Lo recomendaría porque…', 'Me alojé tres noches en el Hotel Mar con mi pareja. Lo mejor fue el desayuno, muy variado, y la amabilidad del personal. Lo peor fue el ruido de la calle por la noche y que el aire acondicionado no funcionaba bien. Aun así, lo recomendaría por su ubicación, a cinco minutos de la playa.')
]);

/* ===== SPEAKING ===== */
add('B1', 'speaking', [
  SP('Nói về nghề nghiệp mơ ước', 5, 3, 'Habla de tu trabajo ideal: qué te gustaría hacer, por qué, qué necesitas estudiar y qué dificultades imaginas.', 'Mi trabajo ideal sería…|Me gustaría…|Para eso necesito…|La dificultad principal es…', 'Mi trabajo ideal sería ser traductora porque me encantan los idiomas. Para eso necesito mejorar mi español y estudiar un máster. La dificultad principal es que hay mucha competencia, pero creo que con esfuerzo lo conseguiré.'),
  SP('Nói về một người nổi tiếng bạn ngưỡng mộ', 5, 3, 'Habla de una persona famosa que admiras: quién es, qué ha hecho y por qué es un ejemplo.', 'Admiro a…|Es conocido por…|Ha conseguido…|Es un ejemplo porque…', 'Admiro a Malala Yousafzai. Es conocida por defender el derecho de las niñas a estudiar. Ha conseguido el Premio Nobel de la Paz siendo muy joven. Es un ejemplo porque no se rindió a pesar de las amenazas.'),
  SP('Nói về lợi/hại của công nghệ', 5, 3, 'Habla de las ventajas y desventajas de la tecnología en la vida diaria y da tu opinión.', 'Por un lado…|Por otro lado…|En mi opinión…|Lo que más me preocupa…', 'Por un lado, la tecnología nos facilita la vida: podemos comprar, estudiar o hablar con familiares lejanos. Por otro lado, nos hace depender del móvil. En mi opinión, hay que usarla con equilibrio. Lo que más me preocupa es que los niños pasan demasiado tiempo en pantallas.'),
  SP('Mô tả ảnh: chợ nổi/lễ hội đường phố', 5, 3, 'Imagina una foto: un festival callejero con mucha gente, música en directo, puestos de comida y niños con globos. Descríbela, imagina qué ocurre y compara con una fiesta de tu país.', 'En la imagen aparece…|Probablemente…|Se parece a…|En mi país…', 'En la imagen aparece un festival callejero muy animado. Hay un grupo tocando en directo y muchos puestos de comida. Probablemente es una fiesta local. Se parece al Tết de mi país, donde las calles se llenan de flores y música. La diferencia es que aquí hay más puestos de comida.'),
  SP('Mô tả ảnh: văn phòng làm việc từ xa', 5, 3, 'Imagina una foto: una mujer trabaja con el portátil en la mesa de la cocina mientras un niño juega a su lado. Descríbela y di si prefieres teletrabajar o ir a la oficina.', 'En la foto…|Parece que…|Seguramente…|Yo prefiero… porque…', 'En la foto aparece una mujer que trabaja en la cocina con su portátil. A su lado un niño juega con unos bloques. Parece que intenta concentrarse, aunque el niño la distrae. Yo prefiero ir a la oficina porque me concentro mejor y puedo separar el trabajo de la vida familiar.'),
  SP('Đối thoại: thương lượng lịch họp', 0, 3, 'Con tu compañero (examinador) tenéis que organizar una reunión de equipo. Proponed día, hora y lugar, y negociad porque cada uno tiene limitaciones.', 'Propongo que…|¿Te viene bien…?|Yo no puedo porque…|¿Qué te parece si…?', '— Propongo que hagamos la reunión el jueves por la mañana.\n— El jueves no me viene bien, tengo clase hasta las doce.\n— ¿Qué te parece si la hacemos el viernes a las diez?\n— Perfecto. ¿Dónde?\n— En la sala dos, que es más grande.'),
  SP('Đối thoại: trả lại sản phẩm lỗi', 0, 3, 'Compraste un teléfono que no funciona bien. Habla con el dependiente (examinador): explica el problema, exige una solución y negocia.', 'Compré… hace una semana.|El problema es que…|Quisiera que…|Si no es posible…', '— Buenas tardes. Compré este móvil hace una semana y la batería dura solo dos horas.\n— Lo siento. ¿Tiene la factura?\n— Sí. Quisiera que me lo cambiaran por otro.\n— No tenemos ese modelo ahora. Podemos repararlo.\n— Prefiero que me devuelvan el dinero, entonces.'),
  SP('Nói về thói quen ăn uống lành mạnh', 5, 3, 'Habla de tus hábitos de alimentación: qué comes normalmente, qué cambiarías y qué consejos darías a un amigo.', 'Normalmente como…|Debería comer más…|Te aconsejo que…|Es importante…', 'Normalmente como arroz, verduras y pescado. Debería comer más fruta y menos fritos. A un amigo le aconsejaría que desayune bien y que beba más agua. Es importante no saltarse comidas.')
]);

/* ===== VOCAB ===== */
V('B1', `el ambiente|bầu không khí, môi trường|El ambiente laboral es bueno.
el entorno|môi trường xung quanh|Vivo en un entorno tranquilo.
el medio ambiente|môi trường (thiên nhiên)|Hay que cuidar el medio ambiente.
reciclar|tái chế|Reciclamos el papel.
contaminar|gây ô nhiễm|Los coches contaminan.
el cambio climático|biến đổi khí hậu|El cambio climático preocupa.
la sequía|hạn hán|Hay una sequía fuerte.
la inundación|lũ lụt|La inundación destruyó el pueblo.
el ahorro|sự tiết kiệm|El ahorro de energía es clave.
sostenible|bền vững|Un turismo sostenible.
renovable|tái tạo|Energía renovable.
el desperdicio|sự lãng phí|Hay que evitar el desperdicio de comida.
el desempleo|thất nghiệp|El desempleo ha bajado.
el empleo|việc làm|Busco empleo.
el sueldo|lương|El sueldo es justo.
la jornada|ca/giờ làm việc|Trabajo jornada completa.
la plantilla|đội ngũ nhân viên|La plantilla es joven.
el ascenso|sự thăng chức|Me dieron un ascenso.
la formación|đào tạo|Hacemos formación continua.
despedir|sa thải|Lo despidieron ayer.
renunciar a|từ bỏ|Renuncié a mi trabajo.
alcanzar|đạt được|Alcancé mi objetivo.
lograr|đạt được|Logré aprobar.
esforzarse|nỗ lực|Me esfuerzo cada día.
el esfuerzo|nỗ lực|Merece la pena el esfuerzo.
superar|vượt qua|Superé el miedo.
enfrentarse a|đối mặt với|Se enfrenta a un reto.
el reto|thử thách|Es un gran reto.
la meta|mục tiêu|Mi meta es hablar bien.
el éxito / el fracaso|thành công / thất bại|Aprendí del fracaso.
la experiencia|trải nghiệm|Fue una experiencia única.
el recuerdo|kỷ niệm|Tengo buenos recuerdos.
recordar|nhớ|Recuerdo ese día.
olvidar|quên|No lo olvidaré.
darse cuenta de|nhận ra|Me di cuenta del error.
acordarse de|nhớ ra|Me acuerdo de ti.
sorprender|làm ngạc nhiên|Me sorprendió el resultado.
decepcionar|làm thất vọng|La película me decepcionó.
preocuparse por|lo lắng về|Me preocupo por mi familia.
alegrarse de|vui mừng vì|Me alegro de verte.
estar harto de|chán ngấy|Estoy harto del ruido.
tener ganas de|muốn|Tengo ganas de descansar.
echar de menos|nhớ nhung|Echo de menos mi casa.
llevarse bien con|hòa thuận với|Me llevo bien con mis vecinos.
discutir|cãi nhau, thảo luận|Discutimos por dinero.
pelearse|đánh nhau, cãi vã|Se pelearon ayer.
confiar en|tin tưởng|Confío en ti.
apoyar|ủng hộ|Mis padres me apoyan.
la amistad|tình bạn|La amistad es importante.
la pareja|đôi, bạn đời|Vivo con mi pareja.
los parientes|họ hàng|Visito a mis parientes.
la convivencia|sự sống chung|La convivencia es difícil.
el comportamiento|hành vi|Su comportamiento es raro.
el carácter|tính cách|Tiene buen carácter.
tímido|nhút nhát|Soy un poco tímido.
sincero|chân thành|Es una persona sincera.
orgulloso|tự hào, kiêu hãnh|Estoy orgulloso de ti.
generoso|hào phóng|Es muy generoso.
perezoso|lười|No seas perezoso.
trabajador|chăm chỉ|Es muy trabajadora.
la prensa|báo chí|Leo la prensa.
el periódico|tờ báo|Compro el periódico.
la noticia|tin tức|Una buena noticia.
el titular|tít báo|Leo los titulares.
el reportaje|phóng sự|Vi un reportaje interesante.
la entrevista|phỏng vấn|La entrevista fue larga.
la cadena|kênh truyền hình|Cambio de cadena.
el telespectador|khán giả truyền hình|Los telespectadores protestan.
el presupuesto|ngân sách|El presupuesto es limitado.
la factura|hóa đơn|Pago la factura.
el impuesto|thuế|Pago impuestos.
la deuda|khoản nợ|Tengo una deuda.
el préstamo|khoản vay|Pedí un préstamo.
gastar|tiêu|Gasto mucho.
ahorrar|tiết kiệm|Ahorro cada mes.
invertir|đầu tư|Invierte en bolsa.
cobrar|nhận tiền|Cobro el viernes.
la tarifa|biểu giá|La tarifa es alta.
el seguro|bảo hiểm|El seguro cubre todo.
la garantía|bảo hành|El móvil tiene garantía.
reclamar|khiếu nại|Reclamo mi dinero.
la queja|lời phàn nàn|Presenté una queja.
el defecto|khuyết điểm, lỗi|Tiene un defecto.
averiado|hỏng|El coche está averiado.
la avería|sự hỏng hóc|Tuvimos una avería.
reparar|sửa chữa|Reparo mi bici.
funcionar|hoạt động|No funciona.
el aparato|thiết bị|Un aparato nuevo.
el cargador|dây sạc|Olvidé el cargador.
la pantalla|màn hình|La pantalla está rota.
la contraseña|mật khẩu|Olvidé la contraseña.
descargar|tải xuống|Descargo una app.
la aplicación|ứng dụng|Una aplicación útil.
la red|mạng|No hay red.
el enlace|đường dẫn|Pincha en el enlace.
el archivo|tệp|Envío el archivo.
adjuntar|đính kèm|Adjunto la factura.
el destinatario|người nhận|Escribe el destinatario.
la plataforma|nền tảng|La plataforma falla.
el alojamiento|chỗ ở|Busco alojamiento barato.
la estancia|thời gian lưu trú|Mi estancia es de una semana.
el trayecto|chặng đường|El trayecto dura dos horas.
el desplazamiento|việc di chuyển|El desplazamiento es largo.
el tráfico|giao thông|Hay mucho tráfico.
la señal|biển báo, tín hiệu|Respeta la señal.
el peatón|người đi bộ|El peatón cruza.
aparcar|đỗ xe|No puedo aparcar aquí.
adelantar|vượt|No adelantes aquí.
el atasco|tắc đường|Estoy en un atasco.
el cruce|ngã tư|En el cruce gira.
la rotonda|bùng binh|Toma la rotonda.
lo cual|điều đó (nối mệnh đề)|Llegó tarde, lo cual me molestó.
a pesar de|mặc dù|A pesar del frío, salí.
sin embargo|tuy nhiên|Sin embargo, fue útil.
por lo tanto|do đó|Por lo tanto, no voy.
en cambio|ngược lại|Yo madrugo; él, en cambio, no.
mientras que|trong khi đó|Ella canta, mientras que él baila.
dado que|bởi vì|Dado que llueve, nos quedamos.
puesto que|vì rằng|Puesto que insistes, voy.
es decir|nghĩa là|Es decir, no vienes.
por ejemplo|ví dụ|Por ejemplo, el tren.
en resumen|tóm lại|En resumen, fue genial.`);

/* ===== GRAMMAR ===== */
addG('B1', [
  G('Imperativo negativo & tương lai đơn', '<p><b>Imperativo negativo</b> dùng dạng subjuntivo: <i>No hables, no comas, no vengas; no se lo digas</i>.<br><b>Futuro simple</b>: nguyên mẫu + é, ás, á, emos, éis, án (hablaré). Bất quy tắc: <i>tendré, haré, podré, diré, saldré, vendré, sabré, pondré</i>.</p>', [
    ['No ___ (tú, decir) nada.', 'dices|digas|di', 1, 'Mệnh lệnh phủ định → subjuntivo: digas.'], ['Mañana ___ (yo, tener) una entrevista.', 'tendré|tengo yo|teneré', 0, 'tener → tendré.'], ['No ___ (vosotros, hacer) ruido.', 'hacéis|hagáis|haced', 1, 'No hagáis.']]),
  G('Subjuntivo: cuando, para que, después de que', '<p>Với hành động tương lai/mục đích: <i>Cuando llegues, llámame. Te explico para que lo entiendas. Después de que termines, descansa.</i> Hành động thường ngày/đã xảy ra → chỉ định: <i>Cuando llego, saludo.</i></p>', [
    ['Cuando ___ (tú, terminar), avísame.', 'terminas|termines|terminarás', 1, 'Tương lai → subjuntivo.'], ['Te lo explico para que lo ___ (entender).', 'entiendes|entiendas|entenderás', 1, 'para que + subj.'], ['Siempre que ___ (yo, llegar) tarde, mi madre se enfada.', 'llego|llegue|llegaré', 0, 'Thói quen → chỉ định.']]),
  G('Pretérito pluscuamperfecto', '<p><b>había/habías/había/habíamos/habíais/habían + participio</b>: hành động xảy ra trước một mốc quá khứ khác. <i>Cuando llegué, el tren ya había salido.</i></p>', [
    ['Cuando llegué, ellos ya ___ (irse).', 'se fueron|se habían ido|se iban', 1, 'Trước mốc quá khứ → pluscuamperfecto.'], ['No sabía que tú ya ___ (comer).', 'habías comido|has comido|comiste', 0, 'Quá khứ trước quá khứ.']]),
  G('Perífrasis: llevar + gerundio, acabar de, soler, seguir', '<p><b>Llevar + gerundio</b>: đã làm được bao lâu (<i>Llevo dos años estudiando</i>). <b>Acabar de + inf.</b>: vừa mới (<i>Acabo de llegar</i>). <b>Soler + inf.</b>: thường (<i>Suelo madrugar</i>). <b>Seguir + gerundio</b>: vẫn đang (<i>Sigo trabajando</i>).</p>', [
    ['___ tres años viviendo aquí.', 'Acabo|Llevo|Suelo', 1, 'Thời lượng → llevar + gerundio.'], ['Ya he llegado: ___ de entrar.', 'acabo|llevo|sigo', 0, 'vừa mới → acabar de.'], ['Los domingos ___ comer con mi familia.', 'suelo|llevo|acabo', 0, 'thói quen → soler.']]),
  G('Estilo indirecto (câu gián tiếp)', '<p>Khi động từ tường thuật ở quá khứ: lùi thì. <i>«Estoy cansado» → Dijo que estaba cansado. «Iré mañana» → Dijo que iría al día siguiente. «Compré pan» → Dijo que había comprado pan.</i> Đổi: hoy → ese día; mañana → al día siguiente; aquí → allí.</p>', [
    ['«Tengo hambre» → Dijo que ___ hambre.', 'tiene|tenía|tuvo', 1, 'presente → imperfecto.'], ['«Vendré mañana» → Dijo que ___ al día siguiente.', 'vendrá|vendría|viene', 1, 'futuro → condicional.'], ['«He terminado» → Dijo que ___ terminado.', 'ha|había|hubo', 1, 'perfecto → pluscuamperfecto.']]),
  G('Cấu trúc nhượng bộ: aunque, a pesar de, por mucho que', '<p><b>Aunque + indicativo</b> (sự thật đã biết); <b>aunque + subjuntivo</b> (giả định/không quan trọng). <b>A pesar de + sustantivo/infinitivo; a pesar de que + indicativo</b>.<br><i>Aunque hace frío, salgo. / Aunque haga frío, saldré. / A pesar del frío…</i></p>', [
    ['Aunque ___ (llover), iremos al parque. (có thể mưa)', 'llueve|llueva|lloverá', 1, 'Giả định → subjuntivo.'], ['A pesar ___ cansado, siguió corriendo.', 'de estar|que estar|a estar', 0, 'a pesar de + infinitivo.'], ['Aunque ___ mucho, no engorda. (sự thật)', 'come|coma|comerá', 0, 'Sự thật đã biết → indicativo.']])
]);
})();
