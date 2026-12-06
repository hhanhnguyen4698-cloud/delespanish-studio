(function(){
const {R, RN, RM, LT, W, SP, G, add, V, addG, gen} = window.DX;

/* ===== READING ===== */
add('A1', 'reading', [
  RM('Quảng cáo: hoạt động cuối tuần', 'Ghép 5 người với 5 quảng cáo (A–F). Có 1 quảng cáo thừa.', [
    'PARQUE AVENTURA. Sábados y domingos de 10:00 a 18:00. Entrada para niños: 6 €.',
    'CLUB DE LECTURA. Los jueves a las 19:00 en la biblioteca. Libros en español fáciles.',
    'ESCUELA DE BAILE. Salsa y bachata para principiantes. Lunes y miércoles por la noche.',
    'PISCINA MUNICIPAL. Abierta de lunes a viernes de 7:00 a 21:00. Cerrada el fin de semana.',
    'MERCADO DE FRUTA. Todos los días hasta las 14:00. Fruta fresca y barata.',
    'TALLER DE PINTURA. Clases para adultos los martes por la tarde. Material incluido.'
  ], [['1. A Rosa le gusta leer y quiere practicar español con otras personas.', 'B', 'Club de lectura, libros en español fáciles.'], ['2. Tomás quiere bailar salsa dos noches por semana.', 'C', 'Salsa y bachata, lunes y miércoles noche.'], ['3. Una familia quiere llevar a los niños a un parque el domingo.', 'A', 'Parque Aventura abre sábados y domingos.'], ['4. Ana quiere comprar fruta por la mañana.', 'E', 'Mercado de fruta hasta las 14:00.'], ['5. Pedro quiere aprender a pintar por la tarde.', 'F', 'Taller de pintura, martes por la tarde. (D sobra)']]),
  RM('Tìm chỗ ở', 'Ghép 5 người với 5 quảng cáo nhà/phòng (A–F). Có 1 quảng cáo thừa.', [
    'HABITACIÓN para chica estudiante. 220 € al mes. Cerca de la universidad. Cocina compartida.',
    'PISO de tres dormitorios, dos baños y terraza. 800 € al mes. Ideal para familias.',
    'ESTUDIO pequeño en el centro. 450 € al mes. Con muebles. Sin mascotas.',
    'CASA con jardín y garaje. Se vende. 180.000 €. A 10 minutos de la playa.',
    'APARTAMENTO en la playa para vacaciones. Se alquila por semanas. Aire acondicionado.',
    'HABITACIÓN en piso compartido con dos chicos. 250 €. Se admiten animales.'
  ], [['1. Una familia con dos niños busca un piso grande para vivir.', 'B', 'Tres dormitorios, dos baños, ideal para familias.'], ['2. Una estudiante busca habitación barata cerca de la universidad.', 'A', '220 €, cerca de la universidad.'], ['3. Un chico quiere alquilar una habitación y tiene un perro.', 'F', 'Se admiten animales.'], ['4. Una pareja quiere pasar una semana de vacaciones en la playa.', 'E', 'Apartamento por semanas en la playa.'], ['5. Un hombre quiere vivir solo en el centro, en un lugar con muebles.', 'C', 'Estudio en el centro, con muebles. (D sobra)']]),
  R('Email: mi nuevo trabajo', 'Đọc email và chọn đáp án.', 'Hola, Pedro:\n¡Tengo trabajo nuevo! Trabajo en una tienda de ropa en el centro de Madrid. Empiezo a las nueve y termino a las cinco. Tengo una hora para comer. Mis compañeros son simpáticos: Rosa es de Cuba y Javier es de Perú. El sábado hacemos una fiesta en el parque. ¿Vienes?\nUn abrazo,\nClara', [['Clara trabaja en…', 'un restaurante|una tienda de ropa|una oficina', 1, '“una tienda de ropa”.'], ['Termina de trabajar a las…', '5|9|1', 0, '“termino a las cinco”.'], ['Rosa es…', 'de Perú|de Cuba|de Madrid', 1, '“Rosa es de Cuba”.'], ['La fiesta es…', 'en el parque|en la tienda|en casa de Clara', 0, '“una fiesta en el parque”.']]),
  R('Mi día', 'Đọc và trả lời.', 'Me llamo Omar y soy estudiante. Me levanto a las siete y media y desayuno café con leche y pan. Voy a la universidad en autobús. Tengo clases de nueve a una. Como en casa con mi madre. Por la tarde estudio y por la noche veo la televisión. Me acuesto a las once.', [['Omar desayuna…', 'té y fruta|café con leche y pan|solo agua', 1, '“café con leche y pan”.'], ['Va a la universidad…', 'en autobús|a pie|en coche', 0, '“en autobús”.'], ['Come…', 'en la universidad|en un restaurante|en casa', 2, '“como en casa con mi madre”.'], ['Se acuesta a las…', '10|11|7:30', 1, '“a las once”.']]),
  R('Mi familia', 'Đọc và trả lời.', 'Somos cinco en mi familia: mis padres, mi hermano mayor, mi hermana pequeña y yo. Mi padre es médico y mi madre es profesora. Mi hermano tiene veinte años y estudia Informática. Mi hermana tiene seis años y va al colegio. Tenemos un gato que se llama Tigre. Los domingos comemos con mis abuelos.', [['La familia tiene…', '4 personas|5 personas|6 personas', 1, '“Somos cinco”.'], ['La madre es…', 'médica|profesora|estudiante', 1, '“mi madre es profesora”.'], ['El hermano estudia…', 'Informática|Medicina|Arte', 0, '“estudia Informática”.'], ['El gato se llama…', 'Tigre|Toby|León', 0, '“se llama Tigre”.'], ['Los domingos comen con…', 'sus primos|sus abuelos|sus amigos', 1, '“con mis abuelos”.']]),
  R('Postal desde Sevilla', 'Đọc bưu thiếp.', 'Querida Julia:\nEstoy en Sevilla con mi novio. La ciudad es preciosa y la gente es muy simpática. Hace mucho calor, treinta y ocho grados. Por las mañanas visitamos museos y por las tardes descansamos en el hotel. Comemos tapas por la noche. ¡Me encanta España!\nBesos, Nina', [['Nina está de vacaciones con…', 'su novio|su familia|sus amigas', 0, '“con mi novio”.'], ['Hace…', 'frío|calor|viento', 1, '“mucho calor”.'], ['Por las tardes, ellos…', 'visitan museos|descansan|comen tapas', 1, '“descansamos en el hotel”.'], ['Por la noche comen…', 'paella|tapas|pizza', 1, '“Comemos tapas”.']]),
  RN('Tin nhắn ngắn (viết tay) #1', 'Đọc từng tin nhắn và chọn đáp án.', [
    ['Mamá: no llego a comer. Hay pasta en la nevera. Llego a las nueve. Besos, Lucas', '¿Qué hay en la nevera?', 'pasta|pizza|arroz', 0, '“Hay pasta en la nevera”.'],
    ['Hola, Juan. La reunión es mañana a las diez en la sala 3. Trae tu ordenador. Marta', '¿Dónde es la reunión?', 'en la sala 1|en la sala 3|en la oficina de Marta', 1, '“en la sala 3”.'],
    ['AVISO: El ascensor no funciona hoy. Usar las escaleras. Gracias.', '¿Qué hay que hacer?', 'usar el ascensor|usar las escaleras|llamar al portero', 1, '“Usar las escaleras”.'],
    ['Sara: ¿Quedamos a las siete en el cine? La película empieza a las siete y media. Ana', '¿A qué hora empieza la película?', '7:00|7:30|8:00', 1, '“a las siete y media”.'],
    ['Se prohíbe fumar en todo el edificio.', 'El aviso dice que…', 'se puede fumar fuera|no se puede fumar|hay que pagar', 1, '“Se prohíbe fumar”.']
  ]),
  RN('Tin nhắn ngắn (viết tay) #2', 'Đọc từng tin nhắn và chọn đáp án.', [
    ['CLASES DE ESPAÑOL\nLunes y miércoles de 18:00 a 20:00.\nPrecio: 40 € al mes.', '¿Cuánto cuesta al mes?', '20 €|40 €|60 €', 1, '“40 € al mes”.'],
    ['Hola, Pablo. Mañana no voy a clase porque estoy enfermo. Tengo fiebre. Luis', 'Luis no va a clase porque…', 'está enfermo|tiene examen|viaja', 0, '“estoy enfermo. Tengo fiebre”.'],
    ['Carmen: Compra pan, huevos y leche. Yo compro la carne. Besos, mamá', '¿Qué tiene que comprar Carmen?', 'pan, huevos y leche|carne|solo pan', 0, '“Compra pan, huevos y leche”.'],
    ['BIBLIOTECA\nSilencio, por favor. No se puede comer.', '¿Qué no se puede hacer?', 'leer|comer|estudiar', 1, '“No se puede comer”.'],
    ['TIENDA DE BICICLETAS\nVendemos y reparamos bicicletas. Cerrado en agosto.', '¿Cuándo está cerrada?', 'en julio|en agosto|en septiembre', 1, '“Cerrado en agosto”.']
  ]),
  R('Ven a mi ciudad', 'Đọc và trả lời.', 'Vivo en Cádiz, una ciudad pequeña en el sur de España, junto al mar. Es muy antigua y tiene muchas calles estrechas. En verano hace mucho calor y vienen muchos turistas a la playa. Mi lugar favorito es la plaza de la catedral, donde hay bares y música los fines de semana. La comida típica es el pescado frito. Mi casa está cerca del centro.', [['Cádiz está…', 'en el norte|en el sur|en el centro', 1, '“en el sur de España”.'], ['Cádiz es una ciudad…', 'nueva y grande|pequeña y antigua|moderna', 1, '“pequeña… muy antigua”.'], ['En verano…', 'hace frío|hace calor|llueve mucho', 1, '“mucho calor”.'], ['La comida típica es…', 'el pescado frito|la paella|el cocido', 0, '“el pescado frito”.']])
]);
add('A1', 'reading', gen.A1R(14));

/* ===== LISTENING ===== */
add('A1', 'listening', [
  LT('Hội thoại: ở nhà hàng', 'Nghe hội thoại và trả lời.', [['Conversación', 'A: Buenas noches. ¿Qué van a tomar? | B: De primero, una sopa y, de segundo, pollo con patatas. | A: ¿Y para beber? | B: Agua con gas, por favor. | A: Muy bien. ¿Quieren postre? | B: Sí, un helado de chocolate.', [['¿Qué pide de primero?', 'una ensalada|una sopa|pescado', 1, '“una sopa”.'], ['¿Qué quiere beber?', 'agua con gas|vino|zumo', 0, '“Agua con gas”.'], ['¿Qué postre pide?', 'una tarta|fruta|un helado de chocolate', 2, '“un helado de chocolate”.']]]]),
  LT('Hội thoại: hỏi đường', 'Nghe và trả lời.', [['Conversación', 'A: Perdone, ¿dónde está la estación de tren? | B: Siga todo recto y gire a la derecha. | A: ¿Está lejos? | B: No, está a cinco minutos andando. | A: Muchas gracias. | B: De nada.', [['¿Qué debe hacer primero?', 'girar a la izquierda|seguir todo recto|coger un taxi', 1, '“Siga todo recto”.'], ['¿Cuánto tiempo hay hasta la estación?', '5 minutos|15 minutos|50 minutos', 0, '“a cinco minutos andando”.']]]]),
  LT('Gọi điện thoại', 'Nghe cuộc gọi.', [['Llamada', 'A: ¿Diga? | B: Hola, soy Marta. ¿Está Pablo? | A: No, no está. Está en el trabajo. Vuelve a las seis. | B: Vale, llamo más tarde. Gracias. | A: Adiós.', [['¿Con quién quiere hablar Marta?', 'con Pablo|con Luis|con el jefe', 0, '“¿Está Pablo?”.'], ['¿Dónde está Pablo?', 'en casa|en el trabajo|en el cine', 1, '“Está en el trabajo”.'], ['¿A qué hora vuelve?', '5:00|6:00|7:00', 1, '“a las seis”.']]]]),
  LT('Giới thiệu bản thân', 'Nghe ba người tự giới thiệu.', [
    ['Persona 1', 'Hola, me llamo Ahmed. Soy de Egipto y vivo en Madrid. Soy ingeniero y trabajo en una empresa grande.', [['¿Cuál es la profesión de Ahmed?', 'médico|ingeniero|profesor', 1, '“Soy ingeniero”.']]],
    ['Persona 2', 'Soy Laura, tengo veinticinco años. Soy colombiana. Estudio Arquitectura en Barcelona.', [['¿Qué estudia Laura?', 'Arquitectura|Medicina|Derecho', 0, '“Estudio Arquitectura”.']]],
    ['Persona 3', 'Me llamo Kenji. Soy japonés. Me gusta mucho la comida española, especialmente la paella.', [['¿Qué le gusta a Kenji?', 'el fútbol|la paella|el cine', 1, '“la paella”.']]]
  ]),
  LT('Kế hoạch cuối tuần', 'Nghe hai đoạn.', [
    ['Mensaje 1', 'Hola, Eva. El sábado voy a la playa con Luis y Ana. Salimos a las nueve de la mañana. ¿Quieres venir? Lleva comida y una toalla.', [['¿Adónde van?', 'a la montaña|a la playa|al cine', 1, '“la playa”.'], ['¿A qué hora salen?', '8:00|9:00|10:00', 1, '“a las nueve”.'], ['¿Qué debe llevar Eva?', 'comida y una toalla|bebida|dinero', 0, '“comida y una toalla”.']]],
    ['Mensaje 2', 'Buenos días. Soy Pablo. Mañana no puedo ir al gimnasio porque trabajo hasta las ocho. Voy el miércoles. Un saludo.', [['¿Por qué no va mañana al gimnasio?', 'está enfermo|trabaja hasta las ocho|viaja', 1, '“trabajo hasta las ocho”.'], ['¿Cuándo va al gimnasio?', 'el martes|el miércoles|el jueves', 1, '“Voy el miércoles”.']]]
  ]),
  LT('En la tienda', 'Nghe và trả lời.', [['Conversación', 'A: Buenos días, ¿puedo ayudarle? | B: Sí, busco una camiseta blanca. | A: ¿Qué talla usa? | B: La M. | A: Aquí tiene. Cuesta quince euros. | B: Me la llevo. ¿Puedo pagar con tarjeta? | A: Sí, claro.', [['¿Qué busca el cliente?', 'una camiseta blanca|unos pantalones|un jersey', 0, '“una camiseta blanca”.'], ['¿Qué talla usa?', 'S|M|L', 1, '“La M”.'], ['¿Cuánto cuesta?', '13 €|15 €|50 €', 1, '“quince euros”.']]]])
]);
add('A1', 'listening', gen.A1L(16));

/* ===== WRITING ===== */
add('A1', 'writing', [
  W('Biểu mẫu: câu lạc bộ thể thao', 20, 30, 'Điền mẫu đăng ký CLB thể thao: nombre, edad, país, teléfono, deporte favorito. Viết 20–30 từ: ¿Por qué quieres entrar en el club?', 'Có tên/tuổi/quốc gia/điện thoại|Có lý do (me gusta, quiero)|Động từ chia đúng ngôi yo|20–30 từ', 'Quiero entrar porque…|Me gusta mucho el…|Practico… dos veces por semana.|Quiero conocer gente.', 'Nombre: Linh\nEdad: 24\nPaís: Vietnam\nTeléfono: 612 345 678\nDeporte favorito: natación\n\nQuiero entrar en el club porque me gusta mucho nadar y quiero conocer gente nueva. Practico deporte dos veces por semana.'),
  W('Tin nhắn mời bạn đi xem phim', 30, 40, 'Viết tin nhắn mời bạn đi xem phim: ngày, giờ, nơi gặp.', 'Saludo|Invitación (¿Quieres…?)|Día y hora|Lugar de encuentro|Despedida', 'Hola, ¿qué tal?|¿Quieres venir al cine conmigo?|Quedamos a las…|Nos vemos en…|Un beso', 'Hola, Marta:\n¿Quieres venir al cine conmigo el viernes? La película empieza a las ocho. Quedamos a las siete y media delante del cine. Después podemos cenar una pizza.\nUn beso,\nLinh'),
  W('Tin nhắn cho bạn cùng phòng', 30, 40, 'Bạn đi vắng. Viết ghi chú cho bạn cùng nhà: adónde vas, a qué hora vuelves, qué hay para comer.', 'Saludo|Adónde vas|Hora de vuelta|Comida/cena|Despedida', 'Voy a…|Vuelvo a las…|En la nevera hay…|Hasta luego', 'Hola, Iván:\nVoy al supermercado y después a casa de Ana. Vuelvo a las nueve. En la nevera hay pasta y ensalada para cenar. ¡Hasta luego!\nLinh'),
  W('Giới thiệu gia đình', 30, 40, 'Viết đoạn văn ngắn giới thiệu gia đình bạn: quiénes son, cuántos años tienen, qué hacen.', 'Cuántas personas|Edad|Profesión/estudios|Verbos en 3.ª persona', 'Mi familia es…|Mi padre se llama…|Tiene… años.|Trabaja en…|Mi hermana estudia…', 'Mi familia es pequeña. Mi padre se llama Nam y tiene cincuenta años. Es profesor. Mi madre se llama Hoa y trabaja en un banco. Tengo una hermana de quince años que estudia en el colegio.'),
  W('Bưu thiếp du lịch Đà Nẵng', 30, 40, 'Bạn đi nghỉ ở Đà Nẵng. Viết bưu thiếp cho bạn: tiempo, comida, qué haces, qué tal.', 'Saludo|Lugar|Tiempo|Comida|Actividad|Despedida', 'Estoy en…|Hace mucho calor.|La comida es muy rica.|Por la tarde voy a la playa.|Besos', 'Hola, Ana:\nEstoy en Đà Nẵng con mi hermana. Hace mucho sol y calor. La comida es muy rica y barata. Por la mañana vamos a la playa y por la tarde paseamos por la ciudad. ¡Es genial!\nBesos,\nLinh'),
  W('Biểu mẫu thuê phòng khách sạn', 20, 30, 'Điền đơn đặt phòng: nombre, nacionalidad, fecha de llegada, noches, tipo de habitación. Viết 20–30 từ: ¿Qué necesitas en la habitación?', 'Dữ liệu cá nhân|Fecha y noches|Mención de necesidades (baño, wifi…)', 'Necesito…|Quiero una habitación doble.|Con baño privado.|Con wifi.', 'Nombre: Linh Nguyen\nNacionalidad: vietnamita\nLlegada: 12 de julio\nNoches: 3\nHabitación: doble\n\nNecesito una habitación con baño privado, wifi y aire acondicionado. También quiero desayuno incluido, por favor.'),
  W('Email cho bạn: kể về bản thân', 35, 45, 'Một bạn mới quen qua mạng ở Tây Ban Nha. Viết email giới thiệu: quién eres, dónde vives, qué haces, qué te gusta.', 'Saludo|Nombre y país|Trabajo/estudios|Gustos|Pregunta final|Despedida', 'Me llamo…|Vivo en…|Me gusta…|¿Y tú?|Escríbeme pronto', 'Hola, Carlos:\nMe llamo Linh, tengo veintitrés años y vivo en Hanói. Soy estudiante de Economía. Me gusta leer, bailar y la comida española. ¿Y tú? ¿Qué haces en tu tiempo libre? Escríbeme pronto.\nUn abrazo,\nLinh'),
  W('Tin nhắn xin lỗi vì không đến được', 30, 40, 'Bạn không thể đến bữa tối với bạn. Viết tin nhắn: lo siento, motivo, otro día.', 'Disculpa|Motivo|Propuesta de otro día|Despedida', 'Lo siento mucho.|No puedo ir porque…|¿Quedamos el…?|Un beso', 'Hola, Sara:\nLo siento mucho, pero no puedo ir a la cena porque tengo un examen mañana. ¿Quedamos el domingo para comer? Invito yo.\nUn beso,\nLinh')
]);

/* ===== SPEAKING ===== */
add('A1', 'speaking', [
  SP('Nói về gia đình', 3, 2, 'Habla de tu familia: cuántas personas son, cómo se llaman, qué hacen.', 'En mi familia somos…|Mi padre es…|Mi hermana tiene… años|Vivimos en…', 'En mi familia somos cuatro: mis padres, mi hermano y yo. Mi padre es ingeniero y mi madre es profesora. Mi hermano tiene dieciséis años y estudia en el instituto. Vivimos en Hanói, en un piso pequeño.'),
  SP('Nói về ngôi nhà/căn hộ', 3, 2, 'Describe tu casa: dónde está, cuántas habitaciones tiene, qué es lo que más te gusta.', 'Mi casa está en…|Tiene… habitaciones|Hay un salón, una cocina…|Lo que más me gusta es…', 'Mi casa está en el centro de la ciudad. Tiene tres habitaciones, un salón, una cocina y un baño. Lo que más me gusta es mi habitación porque tiene una ventana grande y muchos libros.'),
  SP('Nói về thói quen hằng ngày', 3, 2, 'Cuenta tu día normal: a qué hora te levantas, qué haces por la mañana, por la tarde y por la noche.', 'Me levanto a las…|Por la mañana…|Por la tarde…|Por la noche…', 'Me levanto a las seis y media. Desayuno y voy al trabajo en moto. Por la tarde estudio español una hora. Por la noche ceno con mi familia y veo una serie. Me acuesto a las once.'),
  SP('Nói về món ăn yêu thích', 3, 2, 'Habla de tu comida favorita: qué es, cuándo la comes, con quién, por qué te gusta.', 'Mi comida favorita es…|La como…|Me gusta porque…|Es muy…', 'Mi comida favorita es el phở. La como los domingos con mi familia. Me gusta porque es caliente y muy rica. Lleva carne, fideos y mucha hierba fresca.'),
  SP('Mô tả ảnh: ở chợ', 3, 2, 'Imagina una foto: un mercado con frutas, verduras y mucha gente. Una mujer compra naranjas. Hace sol. Descríbela.', 'En la foto hay…|A la izquierda…|Una mujer está comprando…|Hace…', 'En la foto hay un mercado con muchas frutas y verduras. A la izquierda hay una mujer que compra naranjas. A la derecha hay un hombre que vende tomates. Hace sol y hay mucha gente. Parece un día de verano.'),
  SP('Mô tả ảnh: sân bay', 3, 2, 'Imagina una foto: un aeropuerto, un hombre con una maleta grande mira el panel de vuelos. Hay niños y una cafetería. Descríbela.', 'En la foto hay…|El hombre lleva…|Detrás hay…|Creo que…', 'En la foto hay un aeropuerto. Un hombre lleva una maleta grande y mira el panel de vuelos. Detrás hay una cafetería y unos niños. Creo que el hombre va a viajar hoy.'),
  SP('Mô tả ảnh: quán cà phê', 3, 2, 'Imagina una foto: dos amigas toman café en una terraza. Una lleva un vestido rojo. Hay flores en la mesa. Descríbela.', 'En la foto hay dos…|Una lleva…|En la mesa hay…|Están…', 'En la foto hay dos amigas en una terraza. Una lleva un vestido rojo y otra una camiseta blanca. En la mesa hay dos cafés y flores. Están hablando y están muy contentas.'),
  SP('Đối thoại: gọi món ở nhà hàng', 2, 2, 'Estás en un restaurante con un amigo. Pide el menú: primer plato, segundo plato, bebida y la cuenta. El examinador es el camarero.', 'Quisiera…|De primero…|De segundo…|La cuenta, por favor.', '— Buenas noches. ¿Qué desean?\n— De primero, una sopa y, de segundo, pollo con patatas.\n— ¿Y para beber?\n— Un agua, por favor.\n— ¿Algo más?\n— No, gracias. La cuenta, por favor.'),
  SP('Đối thoại: mua vé tàu', 2, 2, 'Estás en la estación. Compra un billete de Madrid a Valencia: pregunta hora, precio y andén. El examinador es el empleado.', 'Un billete a…|¿A qué hora sale?|¿Cuánto cuesta?|¿De qué andén?', '— Buenos días. ¿Qué desea?\n— Un billete a Valencia, por favor.\n— ¿Para hoy?\n— Sí. ¿A qué hora sale el próximo tren?\n— A las doce y diez, andén cuatro.\n— ¿Cuánto cuesta?\n— Veinte euros.'),
  SP('Đối thoại: hỏi đường', 2, 2, 'Estás en la calle. Pregunta cómo llegar a la farmacia. El examinador te da indicaciones.', 'Perdone, ¿dónde está…?|¿Está lejos?|Gire a la izquierda|Todo recto', '— Perdone, ¿dónde está la farmacia?\n— Siga todo recto y gire a la izquierda.\n— ¿Está lejos?\n— No, a dos minutos.\n— Muchas gracias.\n— De nada.')
]);

/* ===== VOCAB (themed) ===== */
V('A1', `la mañana|buổi sáng|Por la mañana trabajo.
la tarde|buổi chiều|Por la tarde estudio.
la noche|buổi tối, đêm|Por la noche ceno.
el lunes|thứ hai|El lunes tengo clase.
el martes|thứ ba|El martes voy al gimnasio.
el miércoles|thứ tư|El miércoles estudio.
el jueves|thứ năm|El jueves trabajo.
el viernes|thứ sáu|El viernes salgo con amigos.
el sábado|thứ bảy|El sábado descanso.
el domingo|chủ nhật|El domingo como con mi familia.
enero|tháng một|Mi cumpleaños es en enero.
febrero|tháng hai|En febrero hace frío.
marzo|tháng ba|En marzo empieza la primavera.
abril|tháng tư|Abril es muy bonito.
mayo|tháng năm|En mayo hace calor.
junio|tháng sáu|En junio empiezan las vacaciones.
julio|tháng bảy|En julio voy a la playa.
agosto|tháng tám|En agosto cierran las tiendas.
septiembre|tháng chín|En septiembre empiezo las clases.
octubre|tháng mười|Octubre es otoño.
noviembre|tháng mười một|En noviembre llueve.
diciembre|tháng mười hai|En diciembre es Navidad.
el padre|bố|Mi padre trabaja mucho.
la madre|mẹ|Mi madre cocina bien.
el abuelo / la abuela|ông / bà|Mi abuela vive en el pueblo.
el tío / la tía|chú, bác / cô, dì|Mi tía vive en Madrid.
el primo / la prima|anh chị em họ|Mi primo tiene diez años.
el hijo / la hija|con trai / con gái|Tengo una hija.
el marido / la mujer|chồng / vợ|Mi marido es médico.
el novio / la novia|bạn trai / bạn gái|Mi novia es colombiana.
el niño / la niña|bé trai / bé gái|La niña juega en el parque.
el chico / la chica|chàng trai / cô gái|El chico es simpático.
rojo|đỏ|Tengo un coche rojo.
azul|xanh dương|El cielo es azul.
verde|xanh lá|La camiseta es verde.
amarillo|vàng|El sol es amarillo.
negro|đen|Llevo pantalones negros.
blanco|trắng|La casa es blanca.
grande / pequeño|to / nhỏ|Mi casa es pequeña.
nuevo / viejo|mới / cũ|Es un libro nuevo.
bonito / feo|đẹp / xấu|La ciudad es bonita.
simpático / antipático|dễ mến / khó ưa|Mi vecina es simpática.
alto / bajo|cao / thấp|Mi hermano es alto.
joven / mayor|trẻ / già|Mi abuelo es mayor.
el pan|bánh mì|Quiero pan con tomate.
la leche|sữa|Bebo leche por la mañana.
el agua|nước|Un agua, por favor.
el zumo|nước ép|Un zumo de naranja.
el arroz|cơm, gạo|Como arroz con pollo.
la carne|thịt|No como carne.
el pescado|cá|El pescado es sano.
el pollo|thịt gà|Pollo con patatas.
la fruta|trái cây|Como fruta cada día.
la verdura|rau|La verdura es buena.
el huevo|trứng|Dos huevos fritos.
el queso|phô mai|Me gusta el queso.
el jamón|giăm bông|Un bocadillo de jamón.
la sopa|súp|La sopa está caliente.
el helado|kem|Un helado de fresa.
la tarta|bánh ngọt|La tarta de chocolate.
el azúcar|đường|Un café sin azúcar.
la cuenta|hóa đơn|La cuenta, por favor.
la camisa|áo sơ mi|La camisa es blanca.
la camiseta|áo phông|Una camiseta azul.
los pantalones|quần dài|Unos pantalones negros.
el vestido|váy|Un vestido rojo.
los zapatos|giày|Los zapatos son nuevos.
el abrigo|áo khoác dày|Hace frío, ponte el abrigo.
el sombrero|mũ|Un sombrero para el sol.
la falda|chân váy|La falda es corta.
el salón|phòng khách|Veo la tele en el salón.
la cocina|nhà bếp|Cocino en la cocina.
el dormitorio|phòng ngủ|Mi dormitorio es pequeño.
el baño|phòng tắm|El baño está allí.
la mesa|cái bàn|Los libros están en la mesa.
la silla|cái ghế|Siéntate en la silla.
la cama|cái giường|La cama es cómoda.
la ventana|cửa sổ|Abro la ventana.
la puerta|cửa ra vào|Cierra la puerta.
el médico / la médica|bác sĩ|Mi madre es médica.
el profesor / la profesora|giáo viên|El profesor es joven.
el camarero / la camarera|nhân viên phục vụ|La camarera es amable.
el ingeniero / la ingeniera|kỹ sư|Soy ingeniero.
el estudiante|sinh viên|Soy estudiante.
el cocinero / la cocinera|đầu bếp|El cocinero trabaja de noche.
el taxista|tài xế taxi|El taxista habla mucho.
la tienda|cửa hàng|La tienda abre a las diez.
el banco|ngân hàng|El banco está cerca.
la farmacia|hiệu thuốc|Voy a la farmacia.
el hospital|bệnh viện|El hospital está lejos.
el colegio|trường học (phổ thông)|Los niños van al colegio.
la biblioteca|thư viện|Estudio en la biblioteca.
el parque|công viên|Paseo por el parque.
la plaza|quảng trường|La plaza es grande.
la calle|đường phố|Vivo en esta calle.
el cine|rạp phim|Voy al cine.
el museo|bảo tàng|El museo está abierto.
la playa|bãi biển|Me gusta la playa.
el aeropuerto|sân bay|Voy al aeropuerto.
el autobús|xe buýt|Voy en autobús.
el tren|tàu hỏa|El tren sale a las ocho.
el coche|ô tô|Tengo un coche.
la bicicleta|xe đạp|Voy en bicicleta.
el avión|máy bay|Viajo en avión.
llegar|đến nơi|Llego a las nueve.
salir|đi ra, khởi hành|Salgo de casa a las ocho.
abrir / cerrar|mở / đóng|La tienda cierra a las ocho.
comprar / vender|mua / bán|Compro pan.
leer|đọc|Leo un libro.
escribir|viết|Escribo un mensaje.
escuchar|nghe|Escucho música.
hablar|nói|Hablo español.
ver|xem, nhìn|Veo una película.
tener|có|Tengo dos hermanos.
ir|đi|Voy al parque.
hacer|làm|Hago deporte.
querer|muốn|Quiero un café.
poder|có thể|¿Puedo pasar?
saber|biết|No sé la respuesta.
llamarse|tên là|Me llamo Linh.
bien / mal|tốt / không tốt|Estoy muy bien.
mucho / poco|nhiều / ít|Hay mucha gente.
siempre / nunca|luôn luôn / không bao giờ|Nunca bebo café.
a veces|đôi khi|A veces voy al cine.
ahora|bây giờ|Ahora estudio.
después|sau đó|Después ceno.
antes|trước đó|Antes trabajaba aquí.
aquí / allí|ở đây / ở đó|El banco está allí.`);

/* ===== GRAMMAR ===== */
addG('A1', [
  G('Giống và số của danh từ, mạo từ', '<p>Danh từ đuôi <b>-o</b> thường giống đực, <b>-a</b> thường giống cái (el libro, la mesa). Ngoại lệ: <i>el día, el mapa, la mano</i>. Số nhiều: thêm <b>-s</b> sau nguyên âm, <b>-es</b> sau phụ âm (libro → libros, ciudad → ciudades).<br>Mạo từ xác định: el, la, los, las. Bất định: un, una, unos, unas.</p>', [
    ['___ casa es muy grande.', 'El|La|Los', 1, 'casa giống cái số ít → la.'], ['Tengo ___ hermano mayor.', 'un|una|unas', 0, 'hermano giống đực → un.'], ['Plural de “ciudad”:', 'ciudads|ciudades|ciudadas', 1, 'Tận cùng phụ âm → -es.'], ['___ problema es difícil.', 'La|El|Las', 1, 'problema là giống đực (ngoại lệ) → el.']]),
  G('Tính từ sở hữu', '<p>mi(s), tu(s), su(s), nuestro/a(s), vuestro/a(s), su(s). Chúng hòa hợp về số với <b>danh từ được sở hữu</b>: <i>mi casa, mis casas; nuestro coche, nuestras amigas</i>.</p>', [
    ['Estos son ___ libros. (của tôi)', 'mi|mis|mío', 1, 'libros số nhiều → mis.'], ['¿Dónde está ___ madre? (của bạn - tú)', 'tu|tus|tú', 0, 'madre số ít → tu (không dấu).'], ['___ casa es grande. (của chúng tôi)', 'Nuestro|Nuestra|Nuestras', 1, 'casa giống cái số ít → nuestra.']]),
  G('Động từ bất quy tắc: tener, ir, hacer, querer, poder', '<p><b>tener</b>: tengo, tienes, tiene, tenemos, tenéis, tienen<br><b>ir</b>: voy, vas, va, vamos, vais, van<br><b>hacer</b>: hago, haces, hace…<br><b>querer</b> (e→ie): quiero, quieres, quiere…<br><b>poder</b> (o→ue): puedo, puedes, puede…</p>', [
    ['Yo ___ dos hermanos.', 'tiene|tengo|tienes', 1, 'yo tengo.'], ['Nosotros ___ al cine.', 'vamos|vais|van', 0, 'nosotros vamos.'], ['¿Tú ___ venir?', 'puedes|puedas|podes', 0, 'tú puedes (o→ue).'], ['Ellos ___ una pizza.', 'queremos|quieren|quiero', 1, 'ellos quieren (e→ie).']]),
  G('Động từ phản thân', '<p>Dùng đại từ <b>me, te, se, nos, os, se</b>: <i>levantarse, ducharse, acostarse, llamarse</i>.<br>Me levanto a las siete. ¿A qué hora te acuestas? Mi hermana se llama Ana.</p>', [
    ['Yo ___ a las siete.', 'me levanto|se levanto|levanto me', 0, 'ngôi yo → me levanto.'], ['Ella ___ Lucía.', 'se llama|me llama|te llama', 0, 'ella → se llama.'], ['¿A qué hora ___ (tú, acostarse)?', 'te acuestas|se acuestas|me acuesto', 0, 'tú → te acuestas (o→ue).']]),
  G('Giới từ cơ bản: a, de, en, con, desde, hasta', '<p><b>a</b>: hướng đến (Voy a Madrid). <b>de</b>: nguồn gốc/sở hữu (Soy de Perú). <b>en</b>: ở trong/tại (Vivo en Hanói; en autobús). <b>con</b>: cùng (con mi madre). <b>desde… hasta</b>: từ… đến (de lunes a viernes).<br>a + el = <b>al</b>; de + el = <b>del</b>.</p>', [
    ['Voy ___ cine.', 'a el|al|del', 1, 'a + el = al.'], ['Soy ___ Vietnam.', 'de|en|a', 0, 'quốc gia gốc → de.'], ['Voy a la universidad ___ autobús.', 'con|en|por', 1, 'phương tiện → en.'], ['La tienda abre ___ las nueve.', 'a|en|de', 0, 'giờ → a las.']]),
  G('Từ để hỏi', '<p><b>qué</b> (cái gì), <b>quién</b> (ai), <b>dónde</b> (ở đâu), <b>cuándo</b> (khi nào), <b>cómo</b> (như thế nào), <b>cuánto/a/os/as</b> (bao nhiêu), <b>por qué</b> (tại sao), <b>cuál</b> (cái nào). Luôn có dấu và dấu ¿ ?</p>', [
    ['¿___ te llamas?', 'Cómo|Cuándo|Dónde', 0, 'hỏi tên → cómo.'], ['¿___ cuesta?', 'Cuánto|Cuántos|Quién', 0, 'giá → cuánto.'], ['¿___ vives?', 'Qué|Dónde|Quién', 1, 'nơi ở → dónde.'], ['¿___ llegas a casa?', 'Cuándo|Cómo|Quién', 0, 'thời gian → cuándo.']])
]);
})();
