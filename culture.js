/* Khám phá văn hóa các nước nói tiếng Tây Ban Nha */
window.CULTURE = [];
(function(){
const CATS = {custom:'Phong tục & lễ hội', food:'Món ăn', story:'Truyện lạ & lịch sử', cool:'Điều hay ho'};
window.CULTURE_CATS = CATS;
const C = (cat, country, title, lv, es, vi, words) => window.CULTURE.push({id:'c'+(window.CULTURE.length+1), cat, country, title, lv, es, vi, words: words.split(';').map(x => x.split('='))});

C('custom','México','El Día de Muertos','A2',
 'El primer y el dos de noviembre, los mexicanos celebran el Día de Muertos. No es una fiesta triste: es una forma de recordar con cariño a los familiares que ya no están. En casa se prepara un altar con fotos, velas, flores de cempasúchil y la comida favorita de los difuntos. También se comen panes especiales y calaveras de azúcar. Esta tradición es Patrimonio Cultural Inmaterial de la Humanidad desde 2008.',
 'Ngày 1–2/11, người Mexico tưởng nhớ người đã khuất bằng bàn thờ có ảnh, nến, hoa cúc vạn thọ (cempasúchil), bánh và sọ đường. Không buồn mà tràn đầy yêu thương; được UNESCO công nhận năm 2008.',
 'el altar=bàn thờ;el difunto=người đã khuất;la vela=cây nến;la calavera=đầu lâu;recordar=nhớ lại');
C('custom','España','La Tomatina de Buñol','A2',
 'Cada año, el último miércoles de agosto, el pequeño pueblo de Buñol, en Valencia, se llena de gente para una gran batalla de tomates. Durante una hora, miles de personas se lanzan tomates unas a otras. Después, los camiones de agua limpian las calles y todo el mundo se ducha. Nadie sabe exactamente cómo empezó la tradición, pero se celebra desde los años cuarenta.',
 'Tomatina: ngày thứ tư cuối tháng 8 ở Buñol (Valencia), hàng nghìn người ném cà chua vào nhau trong khoảng một giờ. Lễ hội có từ những năm 1940.',
 'lanzar=ném;la batalla=trận chiến;el camión=xe tải;limpiar=dọn dẹp;la ducha=vòi tắm');
C('custom','España','San Fermín y el encierro','B1',
 'Del seis al catorce de julio, Pamplona celebra los Sanfermines. Todos los días, a las ocho de la mañana, seis toros corren por las calles del casco antiguo hasta la plaza, y cientos de personas corren delante de ellos. Es un recorrido de unos novecientos metros que dura apenas unos minutos y es muy peligroso. Los participantes visten de blanco con un pañuelo rojo. La fiesta se hizo mundialmente famosa gracias a un escritor norteamericano, Ernest Hemingway.',
 'Sanfermines (6–14/7, Pamplona): mỗi sáng 8h, những con bò tót chạy qua phố cổ tới đấu trường, nhiều người chạy trước chúng. Trang phục trắng, khăn đỏ. Nổi tiếng thế giới nhờ Hemingway.',
 'el toro=con bò tót;el casco antiguo=khu phố cổ;el pañuelo=khăn quàng;peligroso=nguy hiểm;el recorrido=lộ trình');
C('custom','España','Las Fallas de Valencia','B1',
 'En marzo, Valencia construye cientos de enormes figuras de cartón y madera que se llaman «fallas». Durante unos días se exponen en las calles y la ciudad se llena de música, comida y petardos. A las dos de la tarde se dispara la «mascletà», un concierto de pólvora tan fuerte que se siente en el pecho. La noche del diecinueve, las fallas se queman en la «cremà», salvo una que se salva del fuego por voto popular. La UNESCO declaró esta fiesta Patrimonio Inmaterial en 2016.',
 'Fallas (tháng 3, Valencia): xây các tượng khổng lồ bằng bìa và gỗ, bắn pháo “mascletà” lúc 14h, và đêm 19/3 đốt hết (cremà) — trừ một tượng được bình chọn giữ lại. UNESCO công nhận 2016.',
 'la figura=bức tượng;el cartón=bìa cứng;el petardo=pháo;la pólvora=thuốc súng;quemar=đốt');
C('custom','España','La siesta y los horarios españoles','A2',
 'Los horarios en España sorprenden a muchos extranjeros: se come entre las dos y las tres de la tarde y se cena a las nueve o diez de la noche. La siesta existe, pero hoy la practican menos personas de lo que se cree, sobre todo en las grandes ciudades. Muchas tiendas pequeñas cierran al mediodía y vuelven a abrir por la tarde. Por eso, en España las tardes y las noches son muy largas y muy sociales.',
 'Giờ giấc ở Tây Ban Nha: ăn trưa 14–15h, ăn tối 21–22h. Ngủ trưa ít phổ biến hơn người ta tưởng; cửa hàng nhỏ nghỉ trưa. Vì vậy buổi chiều tối rất dài và sôi động.',
 'el horario=giờ giấc;la siesta=giấc ngủ trưa;el mediodía=buổi trưa;sorprender=gây ngạc nhiên;social=mang tính xã hội');
C('food','España','La tortilla de patatas: ¿con cebolla o sin cebolla?','B1',
 'La tortilla de patatas es el plato más popular de España, pero también uno de los que más discusiones provoca. Los ingredientes son simples: huevos, patatas, aceite y sal. La gran pregunta es si debe llevar cebolla o no. Los defensores de la cebolla dicen que le da dulzura y jugosidad; los otros opinan que lo auténtico es sin ella. Cada familia defiende su receta como si fuera un secreto de estado, y esta rivalidad se ha convertido en una broma nacional.',
 'Tortilla patatas (trứng, khoai tây, dầu, muối) — nhưng có hành hay không là chủ đề tranh luận quốc dân. Mỗi gia đình bảo vệ công thức như bí mật quốc gia.',
 'la patata=khoai tây;la cebolla=hành tây;la dulzura=vị ngọt;jugoso=mọng nước;la receta=công thức');
C('custom','España','Las doce uvas de Nochevieja','A2',
 'En España, la última noche del año se toman doce uvas, una con cada campanada del reloj de la Puerta del Sol de Madrid. Cada uva representa un mes del año y, según la tradición, trae buena suerte. No es fácil, porque las campanadas suenan rápido y las uvas hay que comerlas a tiempo. Mucha gente se prepara con antelación quitando las pepitas, y la tradición se sigue también en varios países de América Latina.',
 'Đêm giao thừa người Tây Ban Nha ăn 12 quả nho theo 12 tiếng chuông đồng hồ Puerta del Sol để cầu may. Khó vì chuông rất nhanh; nhiều người bỏ hạt trước.',
 'la uva=quả nho;la campanada=tiếng chuông;la suerte=may mắn;la pepita=hạt;a tiempo=kịp lúc');
C('custom','España','Los castells: torres humanas de Cataluña','B1',
 'En Cataluña existe una tradición espectacular: los «castells», torres humanas que pueden alcanzar diez pisos de altura. Las personas de la base forman la «pinya», un grupo compacto que sostiene todo el peso. Encima suben los más ligeros y, al final, un niño o una niña, el «enxaneta», corona la torre y saluda. La confianza y el trabajo en equipo son esenciales. La UNESCO reconoció los castells como Patrimonio Inmaterial en 2010.',
 'Castells: tháp người ở Catalonia, có thể cao đến 10 tầng. Đáy gọi là “pinya”, đỉnh là em bé “enxaneta”. Đòi hỏi tin tưởng và đồng đội. UNESCO công nhận 2010.',
 'la torre=ngọn tháp;sostener=chống đỡ;el peso=trọng lượng;ligero=nhẹ;coronar=lên tới đỉnh');
C('story','España','El Camino de Santiago','B1',
 'Desde hace más de mil años, personas de todo el mundo recorren a pie el Camino de Santiago hasta la catedral de Santiago de Compostela, en Galicia, donde se venera la tumba del apóstol Santiago. El «Camino Francés», el más conocido, tiene unos ochocientos kilómetros. Los peregrinos llevan una concha como símbolo y duermen en albergues baratos. Hoy muchos no caminan por motivos religiosos, sino para desconectar, hacer amigos o reflexionar.',
 'Camino de Santiago: hành trình hành hương hơn 1.000 năm đến thánh đường Santiago de Compostela (Galicia). Camino Francés dài ~800 km. Người đi mang vỏ sò, ngủ ở nhà trọ rẻ; ngày nay nhiều người đi để thư giãn, kết bạn.',
 'el peregrino=người hành hương;la concha=vỏ sò;el albergue=nhà trọ;recorrer=đi qua;la tumba=mộ');
C('cool','España','El flamenco','B1',
 'El flamenco nació en Andalucía, en el sur de España, y reúne tres elementos: el cante (la voz), el baile y el toque (la guitarra). A esto se añaden las palmas y el «duende», una palabra difícil de traducir que describe la emoción intensa que sienten los artistas y el público. El flamenco habla de amor, dolor y alegría. Fue declarado Patrimonio Inmaterial de la Humanidad por la UNESCO en 2010.',
 'Flamenco: sinh ra ở Andalucía, gồm cante (hát), baile (múa), toque (guitar), palmas và “duende” – cảm xúc mãnh liệt khó dịch. UNESCO công nhận 2010.',
 'el cante=giọng hát flamenco;el toque=tiếng đàn;las palmas=vỗ tay;el duende=cảm xúc mãnh liệt;el dolor=nỗi đau');
C('food','Argentina','El mate: beber compartiendo','A2',
 'En Argentina, Uruguay y Paraguay, el mate es mucho más que una bebida: es un ritual social. Se prepara con yerba mate y agua caliente (no hirviendo) en un recipiente especial, y se bebe con una bombilla de metal. Una persona, el «cebador», prepara el mate y lo pasa en círculo. Rechazar un mate puede parecer una falta de educación; si ya no quieres más, dices «gracias». Compartir el mate significa amistad y confianza.',
 'Mate (Argentina, Uruguay, Paraguay): trà yerba mate uống bằng ống hút kim loại, một người “cebador” rót và chuyền vòng. Chia sẻ mate = tình bạn và sự tin cậy; muốn thôi thì nói “gracias”.',
 'la yerba=lá trà mate;la bombilla=ống hút mate;pasar=chuyền;el ritual=nghi thức;la confianza=sự tin tưởng');
C('food','Argentina','El asado: más que una comida','A2',
 'El asado es la comida más típica de Argentina. Se prepara los domingos o en las reuniones familiares: la carne se cocina lentamente en la parrilla, sobre brasas. El «asador» es la persona responsable del fuego y recibe mucho respeto. Se acompaña con ensalada, pan y vino tinto. Para los argentinos, un asado puede durar toda la tarde, porque lo importante no es solo la carne, sino la conversación.',
 'Asado: món thịt nướng chậm trên parrilla ở các buổi họp gia đình (thường chủ nhật). “Asador” là người giữ lửa, được kính trọng. Có thể kéo dài cả buổi chiều vì quan trọng là trò chuyện.',
 'la parrilla=vỉ nướng;las brasas=than hồng;el asador=người nướng;la carne=thịt;la reunión=buổi họp mặt');
C('cool','Argentina / Uruguay','El tango, patrimonio de dos orillas','B1',
 'El tango nació a finales del siglo diecinueve en los barrios populares de Buenos Aires y Montevideo, a orillas del Río de la Plata. Surgió de la mezcla de culturas: inmigrantes europeos, descendientes de africanos y habitantes locales. Con el tiempo, pasó de los bares humildes a los grandes teatros de París. Hoy se baila en el mundo entero. La UNESCO lo declaró Patrimonio Inmaterial en 2009.',
 'Tango: ra đời cuối thế kỷ 19 ở khu bình dân của Buenos Aires và Montevideo, từ sự pha trộn các nền văn hóa; sau đó nổi tiếng ở Paris. UNESCO công nhận 2009.',
 'el barrio=khu phố;la mezcla=sự pha trộn;el inmigrante=người nhập cư;humilde=giản dị;el patrimonio=di sản');
C('story','Perú','Machu Picchu, la ciudad en las nubes','B1',
 'A unos 2.400 metros de altura, entre montañas, se encuentra Machu Picchu, una ciudad inca del siglo quince. Los incas construyeron templos y casas con enormes piedras perfectamente encajadas, sin usar cemento. Durante siglos, el lugar quedó casi olvidado fuera de la zona hasta que, en 1911, el explorador Hiram Bingham lo dio a conocer al mundo. Hoy es Patrimonio de la Humanidad y una de las nuevas siete maravillas del mundo, y las autoridades limitan el número de visitantes para protegerlo.',
 'Machu Picchu: thành phố Inca thế kỷ 15 ở ~2.400 m, đá xếp khít không dùng xi măng. Bingham công bố với thế giới năm 1911. Là di sản UNESCO và “kỳ quan mới”; số khách bị giới hạn.',
 'la piedra=viên đá;encajar=khớp vào;el templo=đền;limitar=giới hạn;el explorador=nhà thám hiểm');
C('food','Perú','El ceviche, orgullo peruano','A2',
 'El ceviche es el plato nacional del Perú. Se prepara con pescado crudo fresco, limón, cebolla roja, ají y sal. El jugo del limón «cocina» el pescado en pocos minutos. Normalmente se sirve con camote (batata), maíz y cancha, que es maíz tostado. Los peruanos lo comen sobre todo a mediodía, porque dicen que el pescado debe ser muy fresco. El veintiocho de junio se celebra el Día Nacional del Ceviche.',
 'Ceviche: món quốc gia Peru — cá sống tươi, chanh, hành tím, ớt, muối; nước chanh “nấu chín” cá. Ăn kèm khoai lang, ngô, “cancha”. Ngày Ceviche Quốc gia: 28/6.',
 'crudo=sống;el limón=quả chanh;el ají=ớt;el camote=khoai lang;fresco=tươi');
C('story','Colombia','Gabriel García Márquez y el realismo mágico','B2',
 'El escritor colombiano Gabriel García Márquez recibió el Premio Nobel de Literatura en 1982. Su novela «Cien años de soledad», publicada en 1967, cuenta la historia de la familia Buendía en el pueblo imaginario de Macondo. En ella lo real y lo fantástico se mezclan con naturalidad: una joven sube al cielo, llueve durante años. Esta forma de narrar se llama «realismo mágico». Se cree que Macondo se inspira en Aracataca, el pueblo donde nació el autor.',
 'García Márquez (Nobel 1982), “Cien años de soledad” (1967): gia đình Buendía ở làng Macondo; thực và kỳ ảo hòa quyện = “hiện thực huyền ảo”. Macondo lấy cảm hứng từ Aracataca.',
 'la soledad=sự cô độc;mezclar=trộn;el pueblo=làng;inspirarse=lấy cảm hứng;narrar=kể chuyện');
C('custom','Colombia','La Feria de las Flores y los silleteros','B1',
 'Cada agosto, Medellín celebra la Feria de las Flores. El momento más esperado es el desfile de silleteros: campesinos de la zona de Santa Elena que llevan en la espalda enormes estructuras de madera cubiertas de flores. Es una tradición que viene de la época en que los silleteros cargaban a las personas en sillas sobre sus espaldas. Hoy cada silleta es una obra de arte que puede pesar más de setenta kilos.',
 'Feria de las Flores (Medellín, tháng 8): diễu hành “silleteros” — nông dân Santa Elena đeo trên lưng khung gỗ đầy hoa. Nguồn gốc từ thời cõng người trên ghế; mỗi “silleta” có thể nặng hơn 70 kg.',
 'el desfile=cuộc diễu hành;el campesino=nông dân;la espalda=lưng;cargar=vác;pesar=nặng');
C('story','Chile','Rapa Nui y los moáis','B1',
 'La Isla de Pascua, o Rapa Nui, pertenece a Chile y está a más de tres mil kilómetros de la costa. Es famosa por sus casi novecientos moáis, enormes estatuas de piedra volcánica con grandes cabezas. Los antiguos habitantes las construyeron para honrar a sus antepasados. Aún hoy es un misterio cómo transportaron esas piedras tan pesadas. La isla, de origen volcánico, es uno de los lugares habitados más aislados del planeta.',
 'Đảo Phục Sinh (Rapa Nui), thuộc Chile, cách bờ >3.000 km, nổi tiếng với gần 900 tượng moai bằng đá núi lửa để tôn vinh tổ tiên. Vẫn là bí ẩn cách họ vận chuyển; là nơi có người ở cô lập nhất.',
 'la estatua=bức tượng;el antepasado=tổ tiên;aislado=cô lập;volcánico=thuộc núi lửa;honrar=tôn vinh');
C('custom','Chile','Las Fiestas Patrias del 18 de septiembre','B1',
 'Cada 18 de septiembre, Chile celebra su independencia con una fiesta que dura varios días. Las familias se reúnen en las «fondas» o «ramadas», lugares temporales con música, bailes y comida típica como las empanadas y el asado. El baile nacional es la cueca, en la que los bailarines mueven un pañuelo blanco. Además, los niños hacen volar volantines, que son cometas de colores. Es la fiesta más importante del año.',
 'Fiestas Patrias (18/9): Chile mừng độc lập nhiều ngày với “fondas/ramadas” (quán tạm), empanadas, asado, điệu cueca có khăn trắng; trẻ em thả diều “volantín”.',
 'la independencia=độc lập;la cometa=con diều;el pañuelo=khăn;temporal=tạm thời;bailar=nhảy');
C('cool','Bolivia','El Salar de Uyuni: un espejo gigante','B1',
 'El Salar de Uyuni, en Bolivia, es el desierto de sal más grande del mundo, con más de diez mil kilómetros cuadrados. Durante la temporada de lluvias, una capa fina de agua cubre la sal y convierte el paisaje en un enorme espejo que refleja el cielo. Además, bajo la sal se encuentra una de las mayores reservas de litio del planeta, un metal clave para las baterías. Por eso este lugar atrae tanto a turistas como a empresas.',
 'Salar de Uyuni (Bolivia): sa mạc muối lớn nhất thế giới (>10.000 km²). Mùa mưa, lớp nước mỏng biến thành tấm gương khổng lồ phản chiếu trời. Dưới đó là một trong những trữ lượng lithium lớn nhất.',
 'la sal=muối;el espejo=gương;reflejar=phản chiếu;la reserva=trữ lượng;el litio=lithium');
C('custom','Guatemala','Las alfombras de Semana Santa en Antigua','B1',
 'Durante la Semana Santa, las calles de Antigua Guatemala se cubren de alfombras efímeras hechas con serrín de colores, flores, frutas y hojas de pino. Familias y vecinos trabajan durante la noche para crear dibujos muy detallados. Por la mañana, las procesiones pasan por encima y las alfombras se destruyen. Para los participantes, el valor está en el esfuerzo compartido y en saber que la belleza no es eterna.',
 'Tuần Thánh ở Antigua (Guatemala): thảm phù du làm bằng mùn cưa nhuộm màu, hoa, lá thông; trải thâu đêm rồi bị đoàn rước đi qua phá hủy. Giá trị nằm ở nỗ lực chung và cái đẹp không vĩnh cửu.',
 'la alfombra=tấm thảm;efímero=phù du;el serrín=mùn cưa;la procesión=đoàn rước;eterno=vĩnh cửu');
C('story','Cuba','Los coches clásicos de La Habana','B1',
 'En las calles de La Habana circulan todavía miles de coches estadounidenses de los años cuarenta y cincuenta, conocidos como «almendrones». Tras la revolución de 1959 y las restricciones a las importaciones, los cubanos tuvieron que conservar sus vehículos durante décadas. Los mecánicos son verdaderos artistas: reparan los motores con piezas de otros aparatos y mantienen vivos estos coches. Hoy muchos se usan como taxis turísticos.',
 'Ở La Habana vẫn còn hàng nghìn xe Mỹ thập niên 40–50 gọi là “almendrones”. Sau cách mạng 1959 và hạn chế nhập khẩu, người Cuba giữ xe hàng chục năm; thợ sửa bằng linh kiện thay thế sáng tạo. Nay nhiều xe là taxi du lịch.',
 'el coche=ô tô;la pieza=linh kiện;conservar=giữ gìn;las restricciones=hạn chế;el mecánico=thợ máy');
C('cool','Costa Rica','Pura vida: una forma de vivir','A2',
 'En Costa Rica, la expresión «pura vida» se usa para todo: para saludar, para decir «todo bien», para dar las gracias o para despedirse. Más que una frase, es una filosofía de vida optimista y tranquila. Costa Rica es además un país muy especial: abolió su ejército en 1948 y destina ese dinero a la educación y a la salud. Tiene también una gran biodiversidad y miles de turistas lo visitan para ver sus selvas y volcanes.',
 'Pura vida (Costa Rica): cụm từ dùng để chào, cảm ơn, tạm biệt, nghĩa là mọi thứ ổn — một triết lý sống lạc quan. Costa Rica bỏ quân đội năm 1948, dồn tiền cho giáo dục, y tế; đa dạng sinh học cao.',
 'saludar=chào;despedirse=tạm biệt;el ejército=quân đội;la selva=rừng rậm;la salud=sức khỏe');
C('story','Ecuador','Galápagos: el laboratorio de Darwin','B2',
 'Las islas Galápagos, a unos mil kilómetros de la costa de Ecuador, son famosas por su fauna única: tortugas gigantes, iguanas marinas y pinzones de picos variados. En 1835, el científico Charles Darwin visitó el archipiélago y observó que los animales de cada isla eran ligeramente distintos. Esas observaciones le ayudaron a desarrollar su teoría de la evolución por selección natural. Hoy la zona está protegida y el número de visitantes está estrictamente controlado.',
 'Galápagos (cách Ecuador ~1.000 km): rùa khổng lồ, kỳ nhông biển, chim sẻ mỏ khác nhau. Darwin thăm năm 1835 và quan sát khác biệt giữa các đảo → lý thuyết tiến hóa. Nay được bảo vệ và kiểm soát khách.',
 'la tortuga=con rùa;el archipiélago=quần đảo;la evolución=sự tiến hóa;la selección natural=chọn lọc tự nhiên;ligeramente=hơi, nhẹ');
C('custom','Uruguay','El carnaval más largo del mundo','B1',
 'Se dice que el carnaval de Uruguay es el más largo del mundo, porque dura más de cuarenta días entre enero y marzo. Se celebra sobre todo en Montevideo y combina dos grandes expresiones: las murgas, grupos que cantan con humor sobre la actualidad, y el candombe, un ritmo de tambores de origen africano. Los desfiles de «llamadas» recorren los barrios al ritmo de los tambores y emocionan a miles de personas.',
 'Carnaval Uruguay: được cho là dài nhất thế giới (>40 ngày, tháng 1–3). Có “murgas” (nhóm hát châm biếm thời sự) và “candombe” (trống gốc Phi); diễu hành “llamadas”.',
 'el tambor=cái trống;la murga=nhóm hát lễ hội;el desfile=cuộc diễu hành;el ritmo=nhịp điệu;recorrer=đi khắp');
C('cool','Venezuela','El Salto Ángel, la cascada más alta del mundo','B1',
 'En la selva de Venezuela, el agua del Salto Ángel cae desde casi mil metros de altura: exactamente 979, lo que lo convierte en la cascada más alta del mundo. Su nombre procede del piloto estadounidense Jimmie Angel, que sobrevoló la zona en 1933, pero los indígenas pemones la llaman «Kerepakupai Vená», que significa «salto del lugar más profundo». Es tan alta que a menudo el agua se convierte en niebla antes de llegar al suelo.',
 'Salto Ángel (Venezuela): thác cao nhất thế giới, 979 m. Tên theo phi công Jimmie Angel (1933); người Pemón gọi là “Kerepakupai Vená”. Cao đến mức nước thường hóa sương trước khi chạm đất.',
 'la cascada=thác nước;el piloto=phi công;la niebla=sương mù;el indígena=người bản địa;sobrevolar=bay qua');
C('cool','Guinea Ecuatorial','El español en África','B2',
 'Guinea Ecuatorial es el único país de África donde el español es lengua oficial, junto con el francés y el portugués. Fue colonia española hasta 1968, y el idioma se mantiene hoy en la administración, la educación y los medios de comunicación. Conviven con él lenguas locales como el fang y el bubi. Para quienes estudian español, es una prueba de que el idioma no pertenece solo a Europa y América.',
 'Guinea Xích Đạo: nước duy nhất ở châu Phi có tiếng Tây Ban Nha là ngôn ngữ chính thức (cùng Pháp, Bồ). Từng là thuộc địa TBN đến 1968; cùng tồn tại tiếng fang, bubi.',
 'oficial=chính thức;la colonia=thuộc địa;mantenerse=duy trì;convivir=cùng tồn tại;pertenecer=thuộc về');
C('cool','Puerto Rico','La bahía bioluminiscente de Vieques','B2',
 'En la isla de Vieques, en Puerto Rico, existe una bahía donde el agua brilla de noche. El fenómeno se debe a unos microorganismos, los dinoflagelados, que producen luz cuando se mueven. Al pasar la mano o un remo por el agua, aparecen destellos azules. Para conservar este espectáculo, está prohibido nadar con repelente o crema solar, ya que estas sustancias pueden dañar los organismos. Es uno de los lugares más especiales del Caribe.',
 'Vịnh phát quang sinh học ở Vieques (Puerto Rico): vi sinh vật dinoflagellate phát sáng khi chuyển động. Cấm bơi với kem chống nắng/chống muỗi để không hại chúng.',
 'brillar=lấp lánh;el microorganismo=vi sinh vật;el destello=tia sáng;el remo=mái chèo;dañar=gây hại');
C('cool','República Dominicana','El merengue: ritmo que conquista','B1',
 'El merengue es el baile nacional de la República Dominicana. Su ritmo rápido se toca con acordeón, tambora y güira, un instrumento metálico que se raspa con un palo. Se baila en pareja con pasos sencillos y mucha energía, por lo que es fácil de aprender. En 2016, la UNESCO lo declaró Patrimonio Inmaterial de la Humanidad. Si quieres practicar español, escuchar merengue es divertido y las letras suelen ser muy claras.',
 'Merengue: điệu nhảy quốc gia Dominicana, nhạc cụ accordion, tambora, güira; bước đơn giản, nhiều năng lượng. UNESCO công nhận 2016.',
 'el acordeón=đàn accordion;la güira=nhạc cụ gõ kim loại;la pareja=đôi;la letra=lời bài hát;sencillo=đơn giản');
C('cool','Paraguay','Un país bilingüe: español y guaraní','B2',
 'Paraguay es uno de los pocos países de América donde una lengua indígena es oficial y la habla la mayoría de la población. El guaraní es lengua oficial desde 1992 junto con el español, y la mayoría de los paraguayos lo habla. Es habitual mezclar ambos idiomas en una misma conversación, una mezcla que se llama «yopará». Muchas palabras guaraníes han entrado también en el español, como «jaguar» o «ananá».',
 'Paraguay: guaraní là ngôn ngữ chính thức từ 1992 cùng tiếng TBN và đa số dân nói được. Hay trộn hai thứ tiếng gọi là “yopará”. Nhiều từ guaraní vào tiếng TBN (jaguar…).',
 'indígena=bản địa;la mayoría=đa số;mezclar=trộn;la lengua=ngôn ngữ;habitual=thường lệ');
C('food','México','Los tacos al pastor y su origen libanés','B2',
 'Los tacos al pastor son uno de los platos más populares de México, pero su origen es sorprendente: nacieron de la llegada de inmigrantes libaneses en el siglo veinte. Ellos trajeron el «shawarma», carne que gira en un asador vertical. Los mexicanos adaptaron la receta usando carne de cerdo, chiles y achiote, y la sirven en tortillas de maíz con piña, cebolla y cilantro. Es un ejemplo perfecto de cómo las migraciones enriquecen la gastronomía.',
 'Tacos al pastor: xuất phát từ người Li-băng nhập cư thế kỷ 20 mang “shawarma”; người Mexico dùng thịt heo, ớt, achiote, ăn với bánh ngô, dứa, hành, ngò. Ví dụ di cư làm phong phú ẩm thực.',
 'el asador vertical=giá quay thẳng đứng;el cerdo=thịt heo;la piña=dứa;la migración=di cư;enriquecer=làm giàu thêm');
C('food','El Salvador','Las pupusas, plato nacional','A2',
 'La pupusa es el plato nacional de El Salvador. Es una tortilla gruesa de maíz o de arroz rellena de queso, frijoles o chicharrón y se cocina en una plancha caliente. Se come con las manos y se acompaña con «curtido», una ensalada de repollo en vinagre, y salsa de tomate. El segundo domingo de noviembre se celebra el Día Nacional de la Pupusa.',
 'Pupusa: món quốc gia El Salvador — bánh ngô/gạo dày nhân phô mai, đậu, thịt; ăn bằng tay, kèm “curtido” (bắp cải muối chua) và sốt cà. Ngày Pupusa: chủ nhật thứ hai của tháng 11.',
 'relleno=nhồi, có nhân;el queso=phô mai;los frijoles=đậu;la plancha=vỉ nướng phẳng;el repollo=bắp cải');
C('cool','Filipinas','El español que quedó en Filipinas','B2',
 'Durante más de tres siglos, entre 1565 y 1898, Filipinas fue una colonia española. Aunque hoy el español casi no se habla en la vida diaria, su huella es enorme: miles de palabras del tagalo y de otras lenguas filipinas proceden del español, como «mesa», «silya» (silla) o «kumusta» (de «¿cómo está?»). Muchos apellidos también son españoles, y el español fue lengua oficial hasta 1973.',
 'Philippines là thuộc địa TBN 1565–1898. Tiếng TBN ít dùng hằng ngày nhưng để lại hàng nghìn từ trong tagalog (mesa, silya, kumusta←“¿cómo está?”) và nhiều họ. Là ngôn ngữ chính thức đến 1973.',
 'la colonia=thuộc địa;la huella=dấu ấn;el apellido=họ;proceder de=bắt nguồn từ;diario=hằng ngày');
C('custom','España','La sobremesa: el arte de quedarse en la mesa','B2',
 'En España, la comida no termina cuando se acaba el postre: empieza la sobremesa, ese tiempo después de comer en el que la gente se queda hablando, tomando café y a veces jugando a las cartas. No tiene traducción exacta en muchos idiomas. Para los españoles, la sobremesa es una parte esencial de la comida, un momento para conversar sin prisa y fortalecer los vínculos familiares y de amistad. Por eso un almuerzo largo puede durar tres horas.',
 'Sobremesa: khoảng thời gian sau bữa ăn khi mọi người ngồi lại trò chuyện, uống cà phê, chơi bài — không có từ dịch chính xác. Là phần thiết yếu của bữa ăn, củng cố quan hệ; bữa trưa dài có thể 3 giờ.',
 'la sobremesa=thời gian ngồi lại sau bữa ăn;el vínculo=mối liên hệ;la prisa=sự vội vã;fortalecer=củng cố;esencial=thiết yếu');
})();
