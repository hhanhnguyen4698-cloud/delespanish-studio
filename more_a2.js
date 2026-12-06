(function(){
const {R, RN, RM, LT, W, SP, G, add, V, addG, gen} = window.DX;

/* ===== READING ===== */
add('A2', 'reading', [
  RM('Ofertas de trabajo (relacionar)', 'Ghép 5 người với 5 tin tuyển dụng (A–G). Có 2 tin thừa.', [
    'Camarero/a para restaurante en el centro. Jornada de tarde y noche. No hace falta experiencia. Contrato de 6 meses.',
    'Se necesita profesor/a de inglés para niños. Lunes a viernes de 16:00 a 19:00. Se valora experiencia.',
    'Recepcionista para hotel. Se piden idiomas (inglés y francés). Turnos rotativos, fines de semana incluidos.',
    'Repartidor/a con moto propia. Horario flexible. Pago por entrega. Ideal para estudiantes.',
    'Dependiente/a en tienda de ropa. Jornada completa por la mañana. Se ofrece formación.',
    'Cuidador/a para persona mayor. Jornada de noche. Se requiere experiencia y referencias.',
    'Programador/a web. Trabajo desde casa. Se exige título universitario.'
  ], [['1. Carlos es estudiante y busca algo flexible, tiene moto.', 'D', 'Repartidor con moto propia, horario flexible.'], ['2. Ana habla inglés y francés y quiere trabajar con turistas.', 'C', 'Recepcionista, idiomas.'], ['3. Marta es profesora de inglés y solo puede trabajar por las tardes.', 'B', 'Profesor de inglés, tardes.'], ['4. Luis nunca ha trabajado y busca un empleo de tarde.', 'A', 'Camarero, sin experiencia, tarde y noche.'], ['5. Eva quiere trabajar por las mañanas y aprender el oficio.', 'E', 'Dependienta, mañana, formación. (F y G sobran)']]),
  RM('Cursos y talleres (relacionar)', 'Ghép 5 người với 5 khóa học (A–G). Có 2 khóa thừa.', [
    'Curso de cocina vegetariana. Martes y jueves de 19:00 a 21:00. Duración: 6 semanas. Precio: 90 €.',
    'Taller de teatro para jóvenes (16–25 años). Sábados por la mañana. Primera clase gratuita.',
    'Curso intensivo de alemán. De lunes a viernes, 4 horas diarias, durante un mes.',
    'Yoga para embarazadas. Lunes y miércoles a las 10:00. Se requiere certificado médico.',
    'Curso de informática para mayores de 60 años. Viernes por la tarde. Grupos pequeños.',
    'Clases de natación para adultos principiantes. Todos los días de 7:00 a 9:00.',
    'Taller de escritura creativa online. Domingos de 11:00 a 13:00. Plazas limitadas.'
  ], [['1. Ana tiene 20 años y le gusta actuar.', 'B', 'Teatro 16–25 años.'], ['2. Pedro tiene 65 años y no sabe usar el ordenador.', 'E', 'Informática para mayores de 60.'], ['3. María está embarazada y quiere hacer ejercicio suave.', 'D', 'Yoga para embarazadas.'], ['4. Tom quiere aprender alemán rápidamente este verano.', 'C', 'Curso intensivo, un mes.'], ['5. Laura no sabe nadar y solo puede por la mañana temprano.', 'F', 'Natación 7:00–9:00. (A y G sobran)']]),
  RM('Tiendas y servicios (relacionar)', 'Ghép 5 nhu cầu với 5 thông báo (A–G). Có 2 thông báo thừa.', [
    'Lavandería Burbuja. Servicio de tinte y planchado en 24 horas. Recogida a domicilio.',
    'Óptica Visión. Revisión de la vista gratuita. 2x1 en gafas de sol.',
    'Taller Mecánico Veloz. Cambio de aceite y revisión de frenos. Cita previa.',
    'Peluquería Estilo. Corte, color y peinado. Descuento del 20 % para estudiantes.',
    'Floristería Rosa. Ramos y plantas. Entrega a domicilio los sábados.',
    'Academia de Conducción Sur. Teórico y práctico. Clases por la tarde.',
    'Clínica Veterinaria Amigo. Urgencias 24 horas. Vacunas para perros y gatos.'
  ], [['1. Quiero que alguien recoja mi ropa y la lave en casa.', 'A', 'Recogida a domicilio.'], ['2. Mi coche hace un ruido extraño al frenar.', 'C', 'Revisión de frenos.'], ['3. Soy estudiante y quiero cortarme el pelo más barato.', 'D', '20 % para estudiantes.'], ['4. Mi perro está enfermo y es de noche.', 'G', 'Urgencias 24 horas.'], ['5. Necesito unas gafas de sol y quiero que me revisen la vista.', 'B', 'Revisión gratuita y gafas. (E y F sobran)']]),
  R('Un blog de viajes', 'Đọc blog và chọn đáp án.', 'El mes pasado viajé a Perú con dos amigos. Primero estuvimos tres días en Lima, donde probamos el ceviche, un plato de pescado crudo con limón que me encantó. Después volamos a Cusco y subimos a Machu Picchu en tren. Allí tuvimos mala suerte: llovió toda la mañana y no pudimos ver bien las ruinas, pero por la tarde salió el sol y las vistas fueron increíbles. Lo peor fue el mal de altura: Marcos se mareó mucho y tuvo que descansar un día. Aun así, fue el mejor viaje de mi vida.', [['El autor viajó a Perú…', 'solo|con dos amigos|con su familia', 1, '“con dos amigos”.'], ['El ceviche es…', 'un postre|un plato de pescado crudo|una bebida', 1, '“un plato de pescado crudo con limón”.'], ['En Machu Picchu…', 'hizo sol todo el día|llovió por la mañana|nevó', 1, '“llovió toda la mañana”.'], ['¿Qué problema tuvo Marcos?', 'perdió el tren|se mareó por la altura|se perdió', 1, '“el mal de altura: Marcos se mareó”.'], ['Su opinión final del viaje es…', 'negativa|muy positiva|neutral', 1, '“el mejor viaje de mi vida”.']]),
  R('Aviso: cambios en el gimnasio', 'Đọc thông báo.', 'Estimados socios:\nLes informamos de que, a partir del 1 de septiembre, el gimnasio cambiará su horario: abriremos a las 7:00 y cerraremos a las 22:00 de lunes a viernes. Los sábados abriremos de 9:00 a 14:00 y los domingos permaneceremos cerrados. Además, las clases de yoga se trasladan a la sala 2 y habrá una nueva clase de baile los jueves a las 20:00. La cuota mensual no sube: seguirá siendo de 35 euros.\nGracias por su comprensión.\nLa dirección', [['¿Cuándo empieza el nuevo horario?', 'el 1 de septiembre|el 1 de agosto|el lunes', 0, '“a partir del 1 de septiembre”.'], ['Los domingos, el gimnasio…', 'abre de 9 a 14|está cerrado|abre todo el día', 1, '“permaneceremos cerrados”.'], ['La nueva clase de baile es…', 'los lunes|los jueves a las 20:00|los sábados', 1, '“los jueves a las 20:00”.'], ['La cuota…', 'sube a 40 €|no cambia|baja', 1, '“no sube: seguirá siendo de 35 euros”.']]),
  R('Correo a un amigo: me mudo', 'Đọc email.', 'Querido Álex:\n¡Te escribo con noticias! La semana que viene me mudo a otro piso. El actual es muy pequeño y no tiene ascensor, y vivo en el cuarto piso. El nuevo está más lejos del centro, pero tiene tres habitaciones, una terraza y está al lado de un parque. Pago cien euros más al mes, pero creo que vale la pena. La mudanza es el sábado por la mañana. ¿Podrías ayudarme? Necesito dos o tres personas para mover los muebles. Te invitaré a comer después.\nUn abrazo, Nuria', [['¿Por qué se muda Nuria?', 'por su trabajo|porque el piso es pequeño y sin ascensor|por el precio', 1, '“muy pequeño y no tiene ascensor”.'], ['El nuevo piso está…', 'más cerca del centro|más lejos del centro|en el centro', 1, '“más lejos del centro”.'], ['¿Cuánto más paga?', '10 €|100 €|1000 €', 1, '“cien euros más al mes”.'], ['¿Qué pide a su amigo?', 'dinero|ayuda con la mudanza|un piso', 1, '“¿Podrías ayudarme?”.']]),
  R('Noticia: festival de cine', 'Đọc tin.', 'El Festival de Cine de Málaga comienza el viernes con la proyección de una película colombiana. Durante diez días se proyectarán más de cien películas en cinco cines de la ciudad. Las entradas cuestan seis euros, pero los estudiantes pagan la mitad. Este año, por primera vez, habrá también proyecciones gratuitas al aire libre en la playa por las noches. Los organizadores esperan más de cincuenta mil visitantes.', [['El festival dura…', 'tres días|diez días|un mes', 1, '“Durante diez días”.'], ['Los estudiantes pagan…', '6 €|3 €|nada', 1, '“la mitad” de 6 € = 3 €.'], ['La novedad de este año es…', 'más películas|proyecciones gratuitas en la playa|entradas más baratas', 1, '“por primera vez… gratuitas al aire libre en la playa”.'], ['¿Cuántas personas esperan?', '5.000|más de 50.000|100', 1, '“más de cincuenta mil”.']]),
  R('Receta: tortilla de patatas', 'Đọc công thức.', 'Ingredientes: cuatro patatas, seis huevos, una cebolla, aceite y sal.\nPrimero, pela las patatas y la cebolla y córtalas en trozos pequeños. Después, fríelas en aceite caliente durante veinte minutos, a fuego medio. Mientras tanto, bate los huevos con un poco de sal. Cuando las patatas estén blandas, escúrrelas y mézclalas con los huevos. Por último, echa la mezcla a la sartén y cocínala unos cinco minutos por cada lado.', [['¿Cuántos huevos se necesitan?', '4|6|8', 1, '“seis huevos”.'], ['¿Cuánto tiempo se fríen las patatas?', '5 minutos|20 minutos|1 hora', 1, '“durante veinte minutos”.'], ['¿Qué se hace con los huevos?', 'se baten con sal|se fríen solos|se hierven', 0, '“bate los huevos con un poco de sal”.'], ['¿Cuándo se echa la mezcla a la sartén?', 'al principio|al final|nunca', 1, '“Por último”.']]),
  R('Opinión: bici o coche', 'Đọc và trả lời.', 'En mi ciudad hay cada vez más bicicletas. Yo voy al trabajo en bici desde hace dos años y estoy encantado. Es más rápido que el coche en hora punta, es gratis y además hago ejercicio. Por supuesto, tiene inconvenientes: cuando llueve, me mojo, y en invierno hace frío por la mañana. También hay calles sin carril bici y a veces me da miedo. Aun así, nunca volvería al coche.', [['El autor va en bici desde hace…', 'dos meses|dos años|veinte años', 1, '“desde hace dos años”.'], ['Una ventaja es que…', 'es más caro|es gratis|es más lento', 1, '“es gratis”.'], ['Un inconveniente es…', 'el ejercicio|la lluvia|el precio', 1, '“cuando llueve, me mojo”.'], ['Al final, el autor…', 'volvería al coche|no volvería al coche|vende su bici', 1, '“nunca volvería al coche”.']])
]);
add('A2', 'reading', gen.A2R(8));

/* ===== LISTENING ===== */
add('A2', 'listening', [
  LT('Lời nhắn thoại: đổi lịch hẹn', 'Nghe và trả lời.', [
    ['Mensaje 1', 'Hola, Marta, soy el dentista. Tengo que cambiar tu cita del martes. ¿Puedes venir el jueves a las cuatro y media? Si no puedes, llámame al teléfono de la clínica.', [['¿Por qué llama el dentista?', 'para cancelar la cita|para cambiar la cita|para dar el resultado', 1, '“cambiar tu cita”.'], ['¿Cuál es la nueva hora?', '4:15|4:30|5:30', 1, '“las cuatro y media”.']]],
    ['Mensaje 2', 'Hola, soy Paco. Te llamo para decirte que el viernes la fiesta es en casa de Luis, no en el bar. Es en la calle Mayor, número doce, a las nueve. Lleva algo de bebida.', [['¿Dónde es la fiesta?', 'en un bar|en casa de Luis|en casa de Paco', 1, '“en casa de Luis”.'], ['¿Qué hay que llevar?', 'comida|bebida|un regalo', 1, '“algo de bebida”.']]]
  ]),
  LT('Hội thoại: ở ga/ở khách sạn', 'Nghe hai hội thoại.', [
    ['Conversación 1', 'A: Buenos días. Quería un billete a Granada para mañana. | B: Hay un tren a las nueve y otro a las doce. | A: El de las doce, por favor. ¿Cuánto cuesta? | B: Treinta y cinco euros. | A: ¿Hay descuento para estudiantes? | B: Sí, con el carné pagas un veinte por ciento menos.', [['¿Qué tren elige?', 'el de las nueve|el de las doce|el de la noche', 1, '“El de las doce”.'], ['¿Qué descuento tienen los estudiantes?', '10 %|20 %|50 %', 1, '“un veinte por ciento menos”.']]],
    ['Conversación 2', 'A: Hotel Sol, buenas tardes. | B: Hola, tengo una reserva a nombre de Ortega. | A: Sí, una habitación individual por tres noches. El desayuno es de siete a diez en la planta baja. | B: ¿Hay wifi? | A: Sí, la contraseña está en la tarjeta. La habitación es la trescientos cuatro, en el tercer piso.', [['¿Cuántas noches se queda?', '2|3|4', 1, '“por tres noches”.'], ['¿Dónde se sirve el desayuno?', 'en la planta baja|en el tercer piso|en la habitación', 0, '“en la planta baja”.']]]
  ]),
  LT('Hội thoại: bác sĩ & hiệu thuốc', 'Nghe và trả lời.', [
    ['Consulta', 'A: Buenos días. ¿Qué le pasa? | B: Me duele la garganta y tengo tos desde hace tres días. | A: ¿Tiene fiebre? | B: Un poco, treinta y siete y medio. | A: Tome este jarabe tres veces al día y beba mucha agua. Si no mejora en cuatro días, vuelva.', [['¿Qué le duele al paciente?', 'la cabeza|la garganta|el estómago', 1, '“la garganta”.'], ['¿Cuántas veces debe tomar el jarabe?', 'una|dos|tres', 2, '“tres veces al día”.'], ['¿Cuándo debe volver si no mejora?', 'en dos días|en cuatro días|en una semana', 1, '“en cuatro días”.']]]
  ]),
  LT('Ba người nói về công việc', 'Nghe ba đoạn.', [
    ['Persona 1', 'Soy enfermera. Trabajo en un hospital por turnos. Esta semana trabajo de noche, así que duermo por el día. Me gusta mi trabajo, pero es muy cansado.', [['¿Cómo es su trabajo?', 'aburrido|cansado|fácil', 1, '“muy cansado”.'], ['Esta semana trabaja…', 'de mañana|de noche|de tarde', 1, '“de noche”.']]],
    ['Persona 2', 'Trabajo en una oficina desde hace cinco años. Mi jefe es muy exigente, pero mis compañeros son geniales. Lo mejor es que puedo trabajar desde casa dos días a la semana.', [['Lo mejor de su trabajo es…', 'el sueldo|poder trabajar desde casa|su jefe', 1, '“puedo trabajar desde casa dos días”.'], ['¿Cómo es su jefe?', 'simpático|exigente|joven', 1, '“muy exigente”.']]],
    ['Persona 3', 'Tengo un pequeño restaurante en un pueblo. Abro de martes a domingo. Los fines de semana vienen muchos turistas, pero entre semana hay poca gente.', [['¿Cuándo hay más clientes?', 'entre semana|los fines de semana|los lunes', 1, '“los fines de semana”.'], ['¿Qué día cierra?', 'el lunes|el martes|el domingo', 0, 'Abre de martes a domingo → cierra el lunes.']]]
  ]),
  LT('Quá khứ: kỳ nghỉ', 'Nghe và trả lời.', [
    ['Relato 1', 'El verano pasado fui a Mallorca con mi familia. Alquilamos un coche y visitamos varias playas. Un día perdimos las llaves del coche y tuvimos que esperar tres horas. Sin embargo, la isla es preciosa y lo pasamos muy bien.', [['¿Cómo se desplazaron por la isla?', 'en tren|en un coche alquilado|en bicicleta', 1, '“Alquilamos un coche”.'], ['¿Qué problema tuvieron?', 'perdieron las llaves|perdieron el pasaporte|hizo mal tiempo', 0, '“perdimos las llaves”.'], ['¿Cuál es su opinión del viaje?', 'negativa|positiva|no la da', 1, '“lo pasamos muy bien”.']]]
  ])
]);
add('A2', 'listening', gen.A2L(10));

/* ===== WRITING ===== */
add('A2', 'writing', [
  W('Email: xin lỗi vì đến muộn và hẹn lại', 60, 80, 'Hôm qua bạn không đến buổi hẹn với một người bạn vì bị ốm. Viết email: pedir disculpas, explicar y proponer otro día.', 'Saludo|Disculpas|Motivo en pasado (estaba enfermo/a)|Propuesta de nuevo plan|Despedida', 'Siento mucho no haber podido ir.|Ayer tuve fiebre y…|Estuve en cama todo el día.|¿Qué te parece si quedamos…?|Un abrazo', 'Hola, Daniel:\nSiento mucho no haber podido ir ayer a nuestra cita. Por la mañana me desperté con fiebre y dolor de cabeza y estuve en cama todo el día. No tenía batería en el móvil y no pude avisarte. ¿Qué te parece si quedamos este sábado por la tarde? Te invito a un café.\nUn abrazo,\nLinh'),
  W('Mô tả thành phố của bạn', 70, 90, 'Một bạn nước ngoài sắp đến thăm. Viết email mô tả thành phố bạn: dónde está, cómo es, qué visitar, qué comer y cuándo es mejor venir.', 'Ubicación|Descripción|Qué visitar|Comida|Mejor época|Invitación', 'Mi ciudad está en…|Es una ciudad…|Te recomiendo visitar…|Tienes que probar…|La mejor época es…', 'Hola, Tom:\nMi ciudad, Huế, está en el centro de Vietnam. Es tranquila y muy histórica. Te recomiendo visitar la Ciudad Imperial y dar un paseo en barco por el río Perfume. Tienes que probar el bún bò Huế, un plato de fideos con carne muy rico. La mejor época para venir es la primavera porque hace buen tiempo. ¡Te espero!\nLinh'),
  W('Kể về một ngày đáng nhớ', 70, 90, 'Escribe en tu diario sobre un día muy especial: qué pasó, con quién estabas y cómo te sentiste.', 'Pretérito indefinido e imperfecto|Con quién|Secuencia (primero, luego, al final)|Sentimientos', 'Ese día…|Estaba con…|Primero…, luego…, al final…|Me sentí muy…|Nunca lo olvidaré.', 'El día de mi graduación fue inolvidable. Estaba con mi familia y mis mejores amigos. Por la mañana fuimos a la ceremonia y después comimos en un restaurante. Mi madre lloró de emoción y mi padre me dio un regalo. Por la tarde hicimos fotos en el jardín. Me sentí muy feliz y orgullosa. Nunca lo olvidaré.'),
  W('Phản hồi cho nhà hàng', 70, 90, 'Cenaste en un restaurante y no te gustó el servicio. Escribe un correo al restaurante: qué pasó, qué problemas hubo y qué quieres.', 'Saludo formal|Fecha y qué pasó|Problemas (comida fría, espera)|Petición|Despedida', 'Le escribo para quejarme de…|El sábado cené en su restaurante…|Esperamos una hora.|Me gustaría que…|Atentamente', 'Estimados señores:\nLe escribo para quejarme del servicio. El sábado cené en su restaurante con mi familia. Esperamos una hora para pedir y la comida llegó fría. Además, el camarero fue poco amable. Me gustaría que me devolvieran parte del dinero. Espero su respuesta.\nAtentamente,\nLinh Nguyen'),
  W('Tin nhắn: đổi lịch với giáo viên', 60, 80, 'No puedes ir a clase el lunes. Escribe un mensaje a tu profesor: explica por qué y pregunta cómo recuperar la clase.', 'Saludo formal (usted)|Motivo|Pregunta|Agradecimiento', 'Estimado profesor:|No podré asistir a clase porque…|¿Podría decirme…?|Muchas gracias', 'Estimado profesor:\nLe escribo porque el lunes no podré asistir a clase. Tengo que ir al médico por la mañana. ¿Podría decirme qué tarea tengo que hacer y cómo puedo recuperar la clase? Muchas gracias por su ayuda.\nUn saludo,\nLinh'),
  W('Kế hoạch cuối tuần', 70, 90, 'Escribe a un amigo y propón un plan para el fin de semana: qué, dónde, cuándo y cómo ir.', 'Propuesta|Lugar|Hora|Transporte|Pregunta', 'Este fin de semana voy a…|¿Te apetece…?|Podemos ir en…|Quedamos a las…', 'Hola, Pablo:\nEste fin de semana voy a hacer una excursión a la montaña. ¿Te apetece venir? Salimos el sábado a las ocho de la mañana. Podemos ir en mi coche y comer allí. Después, por la tarde, podemos tomar algo. Dime si puedes.\nUn abrazo,\nLinh'),
  W('Mô tả người bạn thân', 70, 90, 'Describe a tu mejor amigo/a: cómo es físicamente, su carácter, qué hacéis juntos.', 'Descripción física|Carácter|Actividades|Opinión', 'Es alto/a…|Tiene el pelo…|Es muy…|Siempre/A veces…|Lo que más me gusta es…', 'Mi mejor amiga se llama Mai. Es baja, tiene el pelo largo y negro y siempre lleva gafas. Es muy simpática y divertida, aunque a veces es un poco impuntual. Los fines de semana vamos al cine o a tomar café. Lo que más me gusta de ella es que siempre me escucha.'),
  W('Thông báo mất đồ', 60, 80, 'Perdiste una mochila en el tren. Escribe un correo a objetos perdidos: describe la mochila, cuándo y dónde la perdiste y tus datos de contacto.', 'Saludo formal|Descripción del objeto|Fecha y lugar|Contenido|Contacto', 'He perdido…|Es de color…|Dentro había…|Mi teléfono es…', 'Estimados señores:\nHe perdido una mochila negra en el tren de Madrid a Sevilla el lunes por la tarde. Es grande y tiene una etiqueta roja. Dentro había un portátil y unos libros. Mi teléfono es el 612 345 678. Gracias.\nAtentamente,\nLinh Nguyen')
]);

/* ===== SPEAKING ===== */
add('A2', 'speaking', [
  SP('Nói về kỳ nghỉ gần nhất', 3, 3, 'Cuenta tus últimas vacaciones: adónde fuiste, con quién, qué hiciste y qué te gustó más.', 'El año pasado fui a…|Fuimos en…|Lo mejor fue…|Me gustó…', 'El año pasado fui a Đà Lạt con mis amigas. Fuimos en autobús y nos quedamos tres días. Visitamos jardines y probamos comida local. Lo mejor fue el paseo en bicicleta alrededor del lago. Me gustó mucho porque hacía fresco.'),
  SP('Nói về sở thích', 3, 3, 'Habla de tus aficiones: qué haces en tu tiempo libre, con qué frecuencia y por qué te gusta.', 'En mi tiempo libre…|Suelo + infinitivo|Una vez por semana|Me relaja…', 'En mi tiempo libre suelo leer y cocinar. Cocino casi todos los fines de semana y a veces invito a mis amigos. Me relaja mucho porque puedo desconectar del trabajo. También juego al badminton una vez por semana.'),
  SP('Nói về công việc/học tập', 3, 3, 'Habla de tu trabajo o tus estudios: qué haces, qué te gusta y qué no te gusta.', 'Trabajo / Estudio…|Lo que más me gusta es…|Lo que menos me gusta es…|Mis compañeros…', 'Trabajo en una empresa de tecnología. Lo que más me gusta es que aprendo cosas nuevas. Lo que menos me gusta es que a veces tengo mucho trabajo y salgo tarde. Mis compañeros son muy amables.'),
  SP('Mô tả ảnh: gia đình ở nhà', 3, 3, 'Imagina una foto: una familia cena en casa. Hay abuelos, padres y niños. Hay mucha comida en la mesa y todos sonríen. Descríbela.', 'En la foto…|En el centro / a la izquierda…|Parece que…|Creo que están celebrando…', 'En la foto veo una familia grande cenando en casa. En el centro de la mesa hay mucha comida. A la izquierda están los abuelos y a la derecha los niños. Parece que están celebrando algo porque todos sonríen. Creo que es una fiesta familiar.'),
  SP('Mô tả ảnh: trời mưa trong thành phố', 3, 3, 'Imagina una foto: una calle con gente con paraguas. Llueve. Una mujer corre. Hay un autobús rojo. Descríbela y cuenta qué haces tú cuando llueve.', 'En la foto…|Al fondo hay…|Una mujer está…|Cuando llueve yo…', 'En la foto veo una calle muy mojada. Llueve y la gente lleva paraguas. Una mujer corre para coger el autobús rojo que está al fondo. Cuando llueve yo me quedo en casa, leo y tomo un té caliente.'),
  SP('Đối thoại: đổi hàng', 2, 3, 'Compraste una camisa que es pequeña. Vas a la tienda: explica el problema y pide cambiarla. El examinador es el dependiente.', 'Compré esta camisa ayer.|Es demasiado pequeña.|¿Tienen una talla más grande?|Aquí tiene el ticket.', '— Buenas tardes, ¿en qué puedo ayudarle?\n— Compré esta camisa ayer y es demasiado pequeña. ¿Puedo cambiarla?\n— Claro. ¿Tiene el ticket?\n— Sí, aquí tiene.\n— ¿Qué talla necesita?\n— Una talla más grande, por favor.'),
  SP('Đối thoại: đặt bàn qua điện thoại', 2, 3, 'Llamas a un restaurante para reservar mesa para cuatro personas el sábado. Pregunta hora, menú vegetariano y precio. El examinador es el restaurante.', 'Quería reservar una mesa…|Para cuatro personas.|¿Tienen menú vegetariano?|¿Cuánto cuesta el menú?', '— Restaurante Sol, dígame.\n— Buenas tardes. Quería reservar una mesa para cuatro personas el sábado.\n— ¿A qué hora?\n— A las nueve. ¿Tienen menú vegetariano?\n— Sí, cuesta veinticinco euros.\n— Perfecto. A nombre de Linh.'),
  SP('Đối thoại: thuê xe đạp', 2, 3, 'Estás en una ciudad turística. Quieres alquilar una bici: pregunta precio, horario y qué documentos necesitas. El examinador es el empleado.', 'Quería alquilar…|¿Cuánto cuesta por hora?|¿Hasta qué hora puedo…?|¿Necesito…?', '— Buenos días. ¿Qué desea?\n— Quería alquilar una bicicleta para todo el día.\n— Son quince euros.\n— ¿Hasta qué hora puedo devolverla?\n— Hasta las ocho.\n— ¿Necesito algún documento?\n— Sí, el pasaporte.')
]);

/* ===== VOCAB ===== */
V('A2', `la salud|sức khỏe|La salud es lo más importante.
el dolor|cơn đau|Tengo dolor de estómago.
la fiebre|sốt|Tengo fiebre.
la tos|ho|Tengo tos desde ayer.
el resfriado|cảm lạnh|Estoy resfriado.
la medicina|thuốc|Tome esta medicina.
la receta|đơn thuốc|El médico me da una receta.
la pastilla|viên thuốc|Una pastilla cada ocho horas.
el jarabe|siro|Tome el jarabe tres veces.
mejorar|khá lên|Ya me siento mejor.
doler|đau|Me duele la cabeza.
cansado|mệt|Estoy muy cansado.
el estómago|dạ dày|Me duele el estómago.
la garganta|cổ họng|Me duele la garganta.
la espalda|lưng|Me duele la espalda.
la entrada|vé vào cửa|Dos entradas, por favor.
la reserva|đặt chỗ|Tengo una reserva.
el equipaje|hành lý|Mi equipaje es pequeño.
la maleta|vali|Hago la maleta.
el pasaporte|hộ chiếu|No olvides el pasaporte.
el vuelo|chuyến bay|Mi vuelo sale a las diez.
la puerta de embarque|cửa ra máy bay|Puerta de embarque 12.
el retraso|sự chậm trễ|El tren sale con retraso.
cancelar|hủy|Cancelan el vuelo.
la salida / la llegada|khởi hành / đến|La llegada es a las cinco.
el andén|sân ga|El tren sale del andén 3.
el billete de ida y vuelta|vé khứ hồi|Un billete de ida y vuelta.
alojarse|ở lại (khách sạn)|Me alojo en un hotel.
la planta|tầng|Vivo en la tercera planta.
el ascensor|thang máy|El ascensor no funciona.
las escaleras|cầu thang|Subo por las escaleras.
el alquiler|tiền thuê|El alquiler cuesta 500 €.
el vecino|hàng xóm|Mi vecino toca la guitarra.
la mudanza|chuyển nhà|La mudanza es el sábado.
los muebles|đồ nội thất|Compro muebles nuevos.
la lavadora|máy giặt|La lavadora está rota.
la nevera|tủ lạnh|Hay leche en la nevera.
el horno|lò nướng|Pongo el pollo en el horno.
la sartén|chảo|Frío huevos en la sartén.
la receta|công thức|Es una receta fácil.
cortar|cắt|Corta la cebolla.
freír|chiên|Fríe las patatas.
hervir|luộc, đun sôi|Hierve el agua.
mezclar|trộn|Mezcla los huevos.
añadir|thêm vào|Añade un poco de sal.
la cebolla|hành tây|La cebolla me hace llorar.
la patata|khoai tây|Patatas fritas.
el tomate|cà chua|Ensalada de tomate.
el aceite|dầu ăn|Aceite de oliva.
la sal|muối|Falta sal.
el trabajo|công việc|Busco trabajo.
el sueldo|lương|El sueldo es bajo.
el jefe / la jefa|sếp|Mi jefa es exigente.
el compañero|đồng nghiệp|Mis compañeros son geniales.
la reunión|cuộc họp|Tengo una reunión.
el horario|giờ làm việc|Mi horario es flexible.
el contrato|hợp đồng|Firmo el contrato.
la entrevista|buổi phỏng vấn|Mañana tengo una entrevista.
el currículum|sơ yếu lý lịch|Envío mi currículum.
la experiencia|kinh nghiệm|Tengo experiencia.
las vacaciones|kỳ nghỉ|Estoy de vacaciones.
el turno|ca làm việc|Trabajo en turno de noche.
cobrar|nhận lương, thu tiền|Cobro a fin de mes.
dimitir|từ chức|Voy a dimitir.
la tarjeta|thẻ|Pago con tarjeta.
el efectivo|tiền mặt|Pago en efectivo.
la oferta|khuyến mãi|Hay una oferta.
las rebajas|đợt giảm giá|En enero hay rebajas.
la talla|cỡ|Mi talla es la M.
probarse|thử (quần áo)|Me pruebo la camisa.
devolver|trả lại|Quiero devolver esto.
cambiar|đổi|¿Puedo cambiarlo?
barato / caro|rẻ / đắt|Es muy barato.
el descuento|giảm giá|Un descuento del 20 %.
el recibo / el ticket|hóa đơn|Guarda el ticket.
el cajero|máy ATM|Voy al cajero.
el cumpleaños|sinh nhật|Mi cumpleaños es hoy.
la fiesta|bữa tiệc|Hay una fiesta.
la boda|đám cưới|Voy a una boda.
el regalo|món quà|Un regalo para ti.
invitar|mời|Te invito a cenar.
quedar|hẹn gặp|Quedamos a las seis.
celebrar|ăn mừng|Celebramos mi cumpleaños.
la Navidad|Giáng sinh|En Navidad como con mi familia.
las uvas|nho|En Nochevieja comemos doce uvas.
conocer|biết, quen|Conozco a tu hermano.
presentar|giới thiệu|Te presento a mi amiga.
la costumbre|phong tục, thói quen|Es una costumbre antigua.
la tradición|truyền thống|Es una tradición familiar.
el tiempo libre|thời gian rảnh|En mi tiempo libre leo.
la afición|sở thích|Mi afición es la fotografía.
el deporte|thể thao|Practico deporte.
correr|chạy bộ|Corro por el parque.
nadar|bơi|Nado los lunes.
montar en bicicleta|đạp xe|Monto en bicicleta.
la montaña|núi|Subimos la montaña.
el paisaje|phong cảnh|El paisaje es precioso.
el clima|khí hậu|El clima es suave.
la temperatura|nhiệt độ|La temperatura es de 20 grados.
el viento|gió|Hace mucho viento.
la tormenta|bão, giông|Hay tormenta.
la nieve|tuyết|Hay nieve en la montaña.
en seguida|ngay lập tức|Voy en seguida.
todavía|vẫn, chưa|Todavía no he comido.
ya|đã, rồi|Ya he terminado.
mientras|trong khi|Mientras cocino, escucho música.
por eso|vì vậy|Estaba cansada; por eso me acosté.
sin embargo|tuy nhiên|Es caro; sin embargo, es bueno.
además|hơn nữa|Además, es muy barato.
aunque|mặc dù|Voy aunque llueva.
solo / sólo|chỉ|Solo quiero agua.
demasiado|quá|Es demasiado caro.
bastante|khá|Es bastante grande.`);

/* ===== GRAMMAR ===== */
addG('A2', [
  G('Pretérito indefinido (regular & bất quy tắc phổ biến)', '<p>-AR: -é, -aste, -ó, -amos, -asteis, -aron. -ER/-IR: -í, -iste, -ió, -imos, -isteis, -ieron.<br>Bất quy tắc quan trọng: <b>ser/ir</b> (fui, fuiste, fue…), <b>hacer</b> (hice, hiciste, hizo…), <b>tener</b> (tuve…), <b>estar</b> (estuve…), <b>poder</b> (pude…), <b>decir</b> (dije…), <b>venir</b> (vine…).</p>', [
    ['Ayer yo ___ (hacer) la compra.', 'hice|hací|hizo', 0, 'hacer → hice.'], ['El verano pasado ellos ___ (ir) a Perú.', 'iron|fueron|vieron', 1, 'ir → fueron.'], ['Ella ___ (tener) un accidente.', 'tuvo|tenió|tuvió', 0, 'tener → tuvo.'], ['Nosotros ___ (comer) paella.', 'comimos|comemos|comimos a', 0, 'comer → comimos.']]),
  G('Pretérito imperfecto', '<p>-AR: -aba, -abas, -aba, -ábamos, -abais, -aban. -ER/-IR: -ía, -ías, -ía, -íamos, -íais, -ían. Chỉ 3 động từ bất quy tắc: <b>ser</b> (era), <b>ir</b> (iba), <b>ver</b> (veía).<br>Dùng cho thói quen quá khứ, mô tả, bối cảnh: <i>De niño vivía en un pueblo. Hacía frío.</i></p>', [
    ['De pequeño ___ (yo, jugar) en la calle.', 'jugué|jugaba|jugo', 1, 'Thói quen quá khứ → imperfecto.'], ['Antes ___ (nosotros, ir) a la playa cada verano.', 'íbamos|fuimos|vamos', 0, 'ir → íbamos.'], ['Cuando llegué, ___ (llover).', 'llovía|llovió|llueve', 0, 'Bối cảnh → imperfecto.']]),
  G('Đại từ tân ngữ trực tiếp: lo, la, los, las', '<p>Thay cho danh từ đã nhắc: <i>—¿Compraste el pan? —Sí, lo compré. —¿Ves a María? —Sí, la veo.</i> Đặt trước động từ chia; có thể dính sau nguyên mẫu: <i>Voy a comprarlo / Lo voy a comprar.</i></p>', [
    ['—¿Tienes las llaves? —Sí, ___ tengo.', 'las|los|les', 0, 'las llaves → las.'], ['—¿Conoces a Pablo? —Sí, ___ conozco.', 'lo|la|le', 0, 'Pablo (nam) → lo.'], ['Quiero ver la película. Voy a ___ esta noche.', 'verlo|verla|verle', 1, 'la película (nữ) → verla.']]),
  G('POR và PARA', '<p><b>Para</b>: mục đích, người nhận, hạn chót, đích đến (<i>Estudio para aprender. Es para ti. Salgo para Madrid.</i>).<br><b>Por</b>: nguyên nhân, phương tiện, khoảng thời gian, trao đổi, đi qua (<i>Gracias por todo. Por la mañana. Pago por tarjeta. Paseo por el parque.</i>).</p>', [
    ['Este regalo es ___ ti.', 'por|para|de', 1, 'Người nhận → para.'], ['Trabajo ___ la mañana.', 'por|para|en', 0, 'Khoảng thời gian trong ngày → por la mañana.'], ['Gracias ___ tu ayuda.', 'para|por|a', 1, 'Cảm ơn vì… → por.'], ['Estudio español ___ trabajar en España.', 'por|para|a', 1, 'Mục đích → para.']]),
  G('Nghĩa vụ: tener que, hay que, deber', '<p><b>Tener que + inf.</b>: nghĩa vụ cá nhân (<i>Tengo que estudiar</i>). <b>Hay que + inf.</b>: nghĩa vụ chung (<i>Hay que llegar pronto</i>). <b>Deber + inf.</b>: lời khuyên/nghĩa vụ (<i>Debes descansar</i>). <b>Es necesario/importante + inf.</b></p>', [
    ['Mañana ___ levantarme temprano. (tôi)', 'hay que|tengo que|tienes que', 1, 'Nghĩa vụ cá nhân → tengo que.'], ['___ respetar las normas. (chung)', 'Tienes que|Hay que|Debemos de', 1, 'Nghĩa vụ chung → hay que.'], ['Si estás enfermo, ___ descansar.', 'debes|debe de|debías', 0, 'Lời khuyên → debes.']]),
  G('Pretérito perfecto: phân từ bất quy tắc', '<p>he/has/ha/hemos/habéis/han + participio. Bất quy tắc: <b>hacer → hecho, decir → dicho, ver → visto, escribir → escrito, volver → vuelto, poner → puesto, abrir → abierto, romper → roto, morir → muerto</b>.</p>', [
    ['Hoy he ___ (hacer) mucho ejercicio.', 'hacido|hecho|hizo', 1, 'hacer → hecho.'], ['¿Has ___ (ver) esa serie?', 'visto|veído|vido', 0, 'ver → visto.'], ['Ya he ___ (escribir) el correo.', 'escribido|escrito|escribo', 1, 'escribir → escrito.']])
]);
})();
