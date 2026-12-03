window.DELE_DATA = window.DELE_DATA || {};
DELE_DATA.A1 = {
  spec: {
    name: "DELE A1", desc: "Người mới bắt đầu: hiểu và dùng câu rất quen thuộc về bản thân, gia đình, mua sắm, thời gian.",
    skills: {
      reading:   {min: 45, tasks: 4, items: 20, note: "Thông báo, tin nhắn, quảng cáo ngắn, email đơn giản. Có dạng chọn đáp án và ghép."},
      listening: {min: 20, tasks: 4, items: 20, note: "Hội thoại/đoạn ngắn, nghe 2 lần. Giờ, giá tiền, số điện thoại, thời tiết."},
      writing:   {min: 25, tasks: 2, items: 0,  note: "T1: điền mẫu đơn/ghi chú (~20-30 từ). T2: tin nhắn/bưu thiếp (~30-35 từ)."},
      speaking:  {min: 10, prep: 10, tasks: 4, items: 0, note: "Tự giới thiệu, nói về một chủ đề, mô tả ảnh, đối thoại tình huống ngắn."}
    }
  },
  reading: [
    { id: "a1r1", title: "Tarea 1 · Mensajes y avisos", kind: "mc",
      instr: "Đọc từng văn bản ngắn và chọn đáp án đúng (a, b hoặc c).",
      items: [
        { t: "CAFETERÍA LUNA\nAbierto de lunes a sábado: de 8:00 a 20:00.\nDomingo: cerrado.", q: "¿Qué día está cerrada la cafetería?", o: ["El sábado", "El domingo", "El lunes"], a: 1, why: "“Domingo: cerrado” = chủ nhật đóng cửa." },
        { t: "Hola, Marta:\nVoy al supermercado. Compro pan y leche. ¿Necesitas algo más? Vuelvo a las 6.\nBesos,\nPablo", q: "Pablo va a comprar…", o: ["pan y leche", "pan y agua", "leche y fruta"], a: 0, why: "“Compro pan y leche” (mua bánh mì và sữa)." },
        { t: "SE ALQUILA HABITACIÓN\nPiso compartido, cerca del metro. 250 € al mes. Llamar al 612 345 678.", q: "El anuncio es para…", o: ["alquilar una habitación", "vender un piso", "comprar un coche"], a: 0, why: "“Se alquila” = cho thuê; “habitación” = phòng." },
        { t: "¡Estás invitado a mi fiesta de cumpleaños!\nSábado 14 de mayo, a las 19:00.\nMi casa: calle del Sol, 5.\nTraed algo de beber.\nLucía", q: "¿Qué tienen que llevar los invitados?", o: ["Una tarta", "Algo de beber", "Dinero"], a: 1, why: "“Traed algo de beber” = hãy mang theo đồ uống." },
        { t: "TREN MADRID – VALENCIA\nSalida: 09:15 · Llegada: 11:50 · Vía 4", q: "El tren sale a las…", o: ["9:15", "11:50", "4:00"], a: 0, why: "“Salida” = giờ khởi hành. “Llegada” = giờ đến. “Vía 4” là đường ray số 4, không phải giờ." }
      ] },
    { id: "a1r2", title: "Tarea 2 · Anuncios (relacionar)", kind: "match",
      instr: "Ghép mỗi người (1–5) với đúng quảng cáo (A–F). Có 1 quảng cáo thừa.",
      texts: [
        { k: "A", t: "ACADEMIA SPEAK\nClases de inglés. De lunes a viernes, de 17:00 a 20:00." },
        { k: "B", t: "GIMNASIO FUERTE\nAbierto todos los días de 7:00 a 22:00. Piscina incluida." },
        { k: "C", t: "COCINA FÁCIL\nCurso de cocina española: paella y tortilla. Sábados por la mañana." },
        { k: "D", t: "CLÍNICA DENTAL SONRISA\nRevisión gratis para niños." },
        { k: "E", t: "BICICLETAS RUEDA\nVendemos y alquilamos bicicletas. Domingos cerrado." },
        { k: "F", t: "LIBRERÍA PAPEL\nLibros en español para estudiantes. 10 % de descuento." }
      ],
      items: [
        { q: "1. Ana quiere estudiar inglés después del trabajo.", a: "A", why: "Clases de 17:00 a 20:00 = sau giờ làm." },
        { q: "2. Carlos quiere nadar el domingo.", a: "B", why: "Gimnasio abierto todos los días + piscina." },
        { q: "3. Julia quiere aprender a cocinar paella los sábados.", a: "C", why: "Curso de cocina española, sábados por la mañana." },
        { q: "4. Marta busca libros para estudiar español.", a: "F", why: "Librería Papel: libros en español para estudiantes." },
        { q: "5. Pedro necesita una bicicleta para pasear.", a: "E", why: "Bicicletas Rueda: vendemos y alquilamos. (D es el anuncio sobrante)." }
      ] },
    { id: "a1r3", title: "Tarea 3 · Un correo de una amiga", kind: "mc",
      instr: "Đọc email và trả lời các câu hỏi.",
      text: "Hola, Sara:\n¿Qué tal? Yo estoy muy bien en Granada. Vivo con dos compañeros de piso, Iván y Nuria. Iván es de Sevilla y estudia Medicina. Nuria es italiana y trabaja en un restaurante. Por la mañana voy a la universidad y por la tarde estudio en la biblioteca. Los sábados salimos al cine.\n¡Ven a verme!\nUn abrazo,\nEva",
      items: [
        { q: "Eva vive…", o: ["sola", "con dos compañeros", "con su familia"], a: 1, why: "“Vivo con dos compañeros de piso”." },
        { q: "Iván estudia…", o: ["Medicina", "Italiano", "Cocina"], a: 0, why: "“Iván… estudia Medicina”." },
        { q: "Nuria trabaja en…", o: ["una biblioteca", "un restaurante", "una universidad"], a: 1, why: "“trabaja en un restaurante”." },
        { q: "Por la tarde, Eva…", o: ["va al cine", "estudia en la biblioteca", "trabaja"], a: 1, why: "“por la tarde estudio en la biblioteca”." },
        { q: "Los sábados, los amigos…", o: ["van al cine", "van a Sevilla", "estudian"], a: 0, why: "“Los sábados salimos al cine”." }
      ] }
  ],
  listening: [
    { id: "a1l1", title: "Tarea 1 · Mini-diálogos", plays: 2,
      instr: "Nghe 4 đoạn ngắn. Mỗi đoạn có một câu hỏi.",
      audios: [
        { label: "Audio 1", script: ["A: Buenos días. Un café con leche y una tostada, por favor.", "B: Muy bien. Son tres euros con cincuenta."],
          items: [{ q: "¿Cuánto paga?", o: ["3,50 €", "3,15 €", "2,50 €"], a: 0, why: "“tres euros con cincuenta” = 3,50 €." }] },
        { label: "Audio 2", script: ["A: ¿Qué hora es?", "B: Son las cuatro y media.", "A: Uf, llego tarde. Mi clase empieza a las cinco menos cuarto.", "B: Todavía tienes tiempo."],
          items: [{ q: "¿A qué hora empieza la clase?", o: ["4:15", "4:45", "5:30"], a: 1, why: "“cinco menos cuarto” = 4:45 (5:00 trừ 15 phút)." }] },
        { label: "Audio 3", script: ["Hoy en Madrid hace mucho frío y llueve por la tarde. Mañana hará sol, pero seguirá el frío."],
          items: [{ q: "¿Qué tiempo hace hoy?", o: ["Hace sol", "Llueve y hace frío", "Hace calor"], a: 1, why: "“hoy… hace frío y llueve”. “Mañana” mới có nắng." }] },
        { label: "Audio 4", script: ["Me llamo Daniel. Mi familia es pequeña: mis padres, mi hermana Elena y yo. Elena tiene diez años y yo tengo quince."],
          items: [{ q: "¿Cuántos años tiene Elena?", o: ["10", "15", "12"], a: 0, why: "“Elena tiene diez años”. 15 là tuổi của Daniel." }] }
      ] },
    { id: "a1l2", title: "Tarea 2 · Reserva de hotel", plays: 2,
      instr: "Nghe cuộc gọi đặt phòng và trả lời 3 câu hỏi.",
      audios: [
        { label: "Conversación", script: [
          "A: Hotel Mar, buenos días.",
          "B: Hola, quiero reservar una habitación doble para el viernes y el sábado.",
          "A: ¿Para cuántas personas?",
          "B: Para dos.",
          "A: Tenemos una habitación con vistas al mar. Cuesta ochenta euros por noche. El desayuno es aparte: cinco euros por persona.",
          "B: Perfecto. Me llamo Carlos Ruiz.",
          "A: ¿Su teléfono, por favor?",
          "B: Seis, cinco, cinco, dos, uno, cuatro, tres, ocho, siete."],
          items: [
            { q: "¿Cuántas noches quiere el cliente?", o: ["Una", "Dos", "Tres"], a: 1, why: "Viernes y sábado = 2 noches." },
            { q: "¿Cuánto cuesta la habitación por noche?", o: ["50 €", "80 €", "85 €"], a: 1, why: "“ochenta euros por noche”." },
            { q: "El desayuno…", o: ["está incluido", "cuesta cinco euros por persona", "no existe"], a: 1, why: "“aparte: cinco euros por persona” (tính riêng)." }
          ] }
      ] },
    { id: "a1l3", title: "Tarea 3 · El fin de semana", plays: 2,
      instr: "Ba người nói về cuối tuần của họ.",
      audios: [
        { label: "Persona 1", script: ["Los sábados voy al mercado con mi madre y compramos fruta y verdura. Los domingos descanso en casa."],
          items: [{ q: "¿Qué hace el sábado?", o: ["Descansa en casa", "Va al mercado", "Juega al fútbol"], a: 1, why: "“Los sábados voy al mercado”." }] },
        { label: "Persona 2", script: ["Me encanta el deporte. Este domingo juego al fútbol con mis amigos a las diez de la mañana."],
          items: [{ q: "¿Cuándo juega al fútbol?", o: ["El sábado a las diez", "El domingo a las diez", "El domingo a las doce"], a: 1, why: "“Este domingo… a las diez”." }] },
        { label: "Persona 3", script: ["Este fin de semana viajo a Barcelona en tren. Vuelvo el lunes por la mañana."],
          items: [{ q: "¿Cómo viaja a Barcelona?", o: ["En tren", "En avión", "En coche"], a: 0, why: "“viajo… en tren”." }] }
      ] }
  ],
  writing: [
    { id: "a1w1", title: "Tarea 1 · Formulario de inscripción", minW: 20, maxW: 30,
      instr: "Bạn đăng ký một lớp tiếng Tây Ban Nha. Điền thông tin: nombre, apellidos, nacionalidad, fecha de nacimiento, profesión, correo electrónico. Cuối cùng viết 20–30 từ: ¿Por qué estudias español?",
      points: ["Động từ chia đúng ngôi yo (estudio, quiero, me gusta)", "Có ít nhất 2 lý do (viajar, trabajo, amigos…)", "Viết hoa tên riêng và quốc tịch viết thường (vietnamita)", "Đủ 20–30 từ"],
      phrases: ["Estudio español porque…", "Quiero viajar a España.", "Me gusta la cultura española.", "Tengo amigos españoles.", "Mi trabajo lo necesita."],
      model: "Nombre: Linh\nApellidos: Nguyen Thi\nNacionalidad: vietnamita\nFecha de nacimiento: 12/04/1999\nProfesión: estudiante\nCorreo: linh.nguyen@correo.com\n\nEstudio español porque quiero viajar a España el próximo año. También me gusta mucho la música y la comida española. Tengo dos amigas en Madrid." },
    { id: "a1w2", title: "Tarea 2 · Postal de vacaciones", minW: 30, maxW: 35,
      instr: "Bạn đang đi nghỉ. Viết bưu thiếp cho một người bạn (30–35 từ): dónde estás, con quién, qué tiempo hace, qué haces.",
      points: ["Saludo (Hola, …) y despedida (Un abrazo)", "Dónde estás (Estoy en…)", "Con quién", "Tiempo (hace sol / calor)", "1–2 actividades"],
      phrases: ["Hola, Ana:", "Estoy en… con…", "Hace sol y mucho calor.", "Por la mañana voy a la playa.", "Un abrazo / Besos"],
      model: "Hola, Ana:\n¡Estoy de vacaciones en Nha Trang con mi familia! Hace mucho sol y calor. Por la mañana vamos a la playa y por la tarde comemos pescado. Es una ciudad muy bonita.\n¡Besos!\nLinh" }
  ],
  speaking: [
    { id: "a1s1", title: "Tarea 1 · Presentación personal", prep: 3, time: 2,
      prompt: "Preséntate: nombre, edad, nacionalidad, familia, trabajo o estudios, aficiones.",
      phrases: ["Me llamo… y tengo… años.", "Soy vietnamita, de Hanói.", "Vivo en… con mi familia.", "Trabajo / Estudio…", "Me gusta + infinitivo / sustantivo."],
      model: "Hola, me llamo Linh y tengo veintitrés años. Soy vietnamita y vivo en Hanói con mis padres y mi hermano. Soy estudiante de Economía y trabajo por las tardes en una tienda. Me gusta leer, escuchar música y viajar. Ahora estudio español porque quiero vivir un año en España." },
    { id: "a1s2", title: "Tarea 2 · Describe una foto", prep: 3, time: 2,
      prompt: "Imagina esta foto: una familia (padre, madre, dos niños) come en un parque. Hace sol. Hay un perro y un árbol grande. Descríbela.",
      phrases: ["En la foto hay…", "A la izquierda / a la derecha / en el centro", "Hace sol.", "Están comiendo.", "Creo que es domingo."],
      model: "En la foto hay una familia en un parque. Hay un padre, una madre y dos niños: un niño y una niña. Están comiendo. Hace sol y hace calor. A la derecha hay un árbol grande y un perro pequeño. La familia está contenta. Creo que es domingo." },
    { id: "a1s3", title: "Tarea 3 · En la cafetería (diálogo)", prep: 2, time: 2,
      prompt: "Estás en una cafetería. Pide una bebida y algo de comer, pregunta el precio y paga. El examinador es el camarero.",
      phrases: ["Hola, buenos días. ¿Qué desea?", "Quiero / Quisiera un café con leche.", "¿Cuánto es?", "¿Puedo pagar con tarjeta?", "Gracias, adiós."],
      model: "— Buenos días. ¿Qué desea?\n— Hola. Un café con leche y un bocadillo de jamón, por favor.\n— Muy bien. ¿Algo más?\n— No, gracias. ¿Cuánto es?\n— Son cuatro euros con cincuenta.\n— ¿Puedo pagar con tarjeta?\n— Sí, claro.\n— Gracias. ¡Adiós!" }
  ],
  vocab: [
    ["el desayuno", "bữa sáng", "Tomo café en el desayuno."], ["la comida", "bữa trưa / đồ ăn", "La comida española es rica."], ["la cena", "bữa tối", "La cena es a las nueve."],
    ["vivir", "sống, ở", "Vivo en Hanói."], ["trabajar", "làm việc", "Trabajo en una oficina."], ["estudiar", "học", "Estudio español."],
    ["la familia", "gia đình", "Mi familia es grande."], ["el hermano / la hermana", "anh/em trai / chị/em gái", "Tengo una hermana."], ["el amigo / la amiga", "bạn", "Mi amiga es simpática."],
    ["la casa", "nhà", "Mi casa es pequeña."], ["la habitación", "phòng", "Quiero una habitación doble."], ["la ciudad", "thành phố", "Es una ciudad grande."],
    ["caro / barato", "đắt / rẻ", "Este bolso es muy caro."], ["cerca / lejos", "gần / xa", "La estación está cerca."], ["hoy / mañana / ayer", "hôm nay / ngày mai / hôm qua", "Mañana tengo clase."],
    ["el cumpleaños", "sinh nhật", "Mi cumpleaños es en mayo."], ["el supermercado", "siêu thị", "Voy al supermercado."], ["el billete", "vé (tàu, xe)", "Un billete a Valencia, por favor."],
    ["la estación", "nhà ga / bến", "La estación está en el centro."], ["tener hambre / sed", "đói / khát", "Tengo mucha hambre."], ["¿Cuánto cuesta?", "Giá bao nhiêu?", "¿Cuánto cuesta esta camiseta?"],
    ["hacer frío / calor", "trời lạnh / nóng", "En invierno hace frío."], ["la hora", "giờ", "¿Qué hora es?"], ["por favor / gracias", "làm ơn / cảm ơn", "Un agua, por favor."]
  ],
  grammar: [
    { title: "Presente de indicativo (verbos regulares)",
      body: "<p><b>-AR</b> (hablar): hablo, hablas, habla, hablamos, habláis, hablan<br><b>-ER</b> (comer): como, comes, come, comemos, coméis, comen<br><b>-IR</b> (vivir): vivo, vives, vive, vivimos, vivís, viven</p><p>Mẹo: bỏ đuôi -ar/-er/-ir rồi thêm đuôi theo ngôi. Chủ ngữ (yo, tú…) thường được bỏ vì đuôi động từ đã cho biết ngôi.</p>",
      quiz: [
        { q: "Yo ___ (vivir) en Madrid.", o: ["vivo", "vives", "vive"], a: 0, why: "Ngôi yo → -o." },
        { q: "Ellos ___ (comer) a las dos.", o: ["come", "comen", "comemos"], a: 1, why: "Ellos → -en." },
        { q: "Nosotros ___ (hablar) español.", o: ["hablamos", "habláis", "hablan"], a: 0, why: "Nosotros -ar → -amos." }
      ] },
    { title: "SER y ESTAR",
      body: "<p><b>SER</b>: danh tính, nghề nghiệp, quốc tịch, đặc điểm, giờ giấc (<i>Soy vietnamita. Es profesora. Son las tres.</i>)<br><b>ESTAR</b>: vị trí và trạng thái tạm thời (<i>Madrid está en España. Estoy cansado.</i>)</p>",
      quiz: [
        { q: "Mi madre ___ profesora.", o: ["es", "está", "hay"], a: 0, why: "Nghề nghiệp → ser." },
        { q: "El banco ___ cerca de la plaza.", o: ["es", "está", "tiene"], a: 1, why: "Vị trí → estar." },
        { q: "Hoy ___ muy cansada.", o: ["soy", "estoy", "es"], a: 1, why: "Trạng thái tạm thời → estar (ngôi yo = estoy)." }
      ] },
    { title: "GUSTAR (me gusta / me gustan)",
      body: "<p><b>Me/Te/Le/Nos/Os/Les + gusta</b> + danh từ số ít hoặc động từ nguyên mẫu. <b>+ gustan</b> + danh từ số nhiều.<br><i>Me gusta el café. Me gusta bailar. Me gustan los gatos.</i></p>",
      quiz: [
        { q: "A mí ___ los perros.", o: ["me gusta", "me gustan", "gusto"], a: 1, why: "los perros là số nhiều → gustan." },
        { q: "A Ana ___ viajar.", o: ["le gusta", "le gustan", "se gusta"], a: 0, why: "Sau gustar là động từ nguyên mẫu → gusta." }
      ] },
    { title: "HAY vs ESTÁ",
      body: "<p><b>Hay</b> = có (giới thiệu cái chưa xác định): <i>En la plaza hay un banco.</i><br><b>Está / Están</b> = ở (cái đã xác định, có el/la/mi…): <i>El banco está en la plaza.</i></p>",
      quiz: [
        { q: "En mi ciudad ___ un museo muy bonito.", o: ["hay", "está", "es"], a: 0, why: "Un museo (chưa xác định) → hay." },
        { q: "La farmacia ___ al lado del banco.", o: ["hay", "está", "son"], a: 1, why: "La farmacia (đã xác định) → está." }
      ] }
  ]
};
