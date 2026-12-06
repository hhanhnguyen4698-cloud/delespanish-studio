/* Âm nhạc pop Tây Ban Nha — KHÔNG chứa lời bài hát (bản quyền). Chỉ có tiểu sử, chủ đề, từ vựng, mẹo học và link tìm kiếm. */
window.MUSIC = [];
(function(){
const M=(name,country,genre,fav,bio,songs,tips,vocab)=>window.MUSIC.push({id:'m'+(window.MUSIC.length+1),name,country,genre,fav,bio,songs:songs.split(';').map(s=>{const[a,b]=s.split('|');return{t:a,note:b||''}}),tips,vocab:vocab?vocab.split(';').map(x=>x.split('=')):[]});
M('Shakira','Colombia','Pop latino / rock / reggaetón',true,
 'Shakira Isabel Mebarak Ripoll sinh năm 1977 ở Barranquilla (Colombia). Bắt đầu nổi tiếng với album "Pies descalzos" (1996) và "¿Dónde están los ladrones?" (1998), sau đó chinh phục thị trường quốc tế với "Laundry Service" (2001). Phong cách pha trộn pop, rock, nhạc Ả Rập, vũ điệu Caribe. Là một trong những nghệ sĩ Latin bán chạy nhất mọi thời đại.',
 'Ojos así|Giai đoạn đầu, chịu ảnh hưởng Trung Đông;La tortura|Song ca với Alejandro Sanz, thể loại pop-reggae;Hips Don\'t Lie|Bản hit toàn cầu 2006;Waka Waka (Esto es África)|Ca khúc World Cup 2010;Chantaje|Song ca với Maluma;Bzrp Music Sessions Vol. 53|Đoạn nhạc cá nhân gây bão 2023',
 'Rất tốt cho người học: câu ngắn, phát âm rõ, nhiều từ về tình cảm. Nghe một bài 3 lần: (1) chỉ nghe, (2) vừa nghe vừa đọc lời từ trang chính thức, (3) hát theo. Ghi 5 từ mới/bài.',
 'el corazón=trái tim;la herida=vết thương;olvidar=quên;el beso=nụ hôn;la verdad=sự thật;perder=mất');
M('Bebe','España','Pop / pop-rock / flamenco pop',true,
 'Bebe (María Nieves Rebolledo Vila) sinh năm 1978 ở Valencia (Tây Ban Nha). Nổi tiếng với album đầu "Pafuera telarañas" (2004), nơi có bài "Siempre me quedará". Giọng hát mạnh, lời nhạc thẳng thắn về phụ nữ, tình yêu và tự do; pha trộn pop với hơi hướng flamenco.',
 'Siempre me quedará|Bài bạn thích; nằm trong album Pafuera telarañas;Malo|Bài về bạo lực gia đình, rất nổi tiếng;Ella|Chủ đề phụ nữ mạnh mẽ;Busca en mi interior|Ballad nội tâm',
 'Cách học bài "Siempre me quedará": tìm lời trên Genius/LyricFind, chép lại 10 từ chưa biết, chia câu thành vế và dịch nghĩa; chú ý các thì (futuro/condicional) và đại từ nhân xưng.',
 'quedar=còn lại, ở lại;siempre=luôn luôn;el recuerdo=kỷ niệm;la libertad=tự do;la fuerza=sức mạnh');
M('Soha','Pháp / Pháp-Tây Ban Nha','Pop-R&B pha tiếng Pháp & Tây Ban Nha',true,
 'Soha là ca sĩ pop/R&B người Pháp, ra album đầu tay năm 2007. Bài "Mil pasos" (2008, album "D\'ici et d\'ailleurs") pha trộn tiếng Pháp và tiếng Tây Ban Nha, kể về việc rời xa một mối quan hệ từng bước một. Phần tiếng Tây Ban Nha trong bài khá đơn giản, hợp để luyện cơ bản.',
 'Mil pasos|Bài bạn thích; Pháp-TBN, chủ đề chia tay',
 'Bài có cả tiếng Pháp lẫn TBN nên tập trung vào các đoạn TBN: chép riêng, đối chiếu từ vựng; chú ý số đếm "mil" và danh từ "pasos".',
 'el paso=bước chân;mil=một nghìn;alejarse=rời xa;la despedida=lời chia tay');
M('Juanes','Colombia','Pop rock latino',false,
 'Juan Esteban Aristizábal Vásquez (Juanes), sinh 1972 ở Medellín. Từng là ca sĩ nhóm rock Ekhymosis, sau đó solo. Nhạc mang tinh thần rock lai Colombia, lời giàu tình cảm và thông điệp hòa bình. Giành nhiều giải Latin Grammy.',
 'A Dios le pido|Về ước nguyện, rất dễ nhớ;La camisa negra|Hit toàn cầu 2005;Fotografía|Song ca với Nelly Furtado;Es por ti|Pop-rock nhẹ nhàng',
 'Lời đơn giản, nhịp vừa phải, hợp A2–B1. Luyện nghe chính tả 4 dòng đầu.',
 'pedir=xin, cầu;la paz=hòa bình;la sangre=máu;la fotografía=bức ảnh');
M('Alejandro Sanz','España','Pop / balada',false,
 'Alejandro Sanz sinh năm 1968 ở Madrid, là một trong những ca sĩ-nhạc sĩ Tây Ban Nha thành công nhất. Album "Más" (1997) bán rất chạy. Lời thơ ca, vần điệu đẹp; thường dùng ẩn dụ — thích hợp luyện B1–B2.',
 'Corazón partío|Bài tiêu biểu 1997;Y solo se me ocurre amarte|Tình ca;Mi persona favorita|Song ca với Camila Cabello;No es lo mismo|Pop-rock vui tươi',
 'Dùng để học ẩn dụ và cụm cố định (corazón partío, perder la cabeza). Tra từ lóng Tây Ban Nha.',
 'partido=vỡ;amar=yêu;la cabeza=cái đầu;la persona=người');
M('Rosalía','España','Flamenco pop / urban / electrónica',false,
 'Rosalía Vila Tobella, sinh năm 1992 ở Sant Esteve Sesrovires (Barcelona). Pha trộn flamenco truyền thống với urbano và electrónica. Album "El mal querer" (2018) làm nên tên tuổi, "Motomami" (2022) càng làm cô nổi tiếng thế giới.',
 'Malamente|Mở màn El mal querer;Con altura|Hợp tác với J Balvin;Despechá|Hit 2022, nhịp vui;Saoko|Từ Motomami',
 'Phát âm vùng Andalucía (nuốt âm -s) khá khó; hợp để tập nghe nâng cao B2.',
 'el mal=điều xấu;querer=muốn, yêu;la altura=độ cao;despechado=thất tình');
M('Enrique Iglesias','España','Pop latino',false,
 'Sinh năm 1975 ở Madrid, lớn lên ở Miami. Bắt đầu sự nghiệp quốc tế cuối thập niên 90. Có nhiều bài song ngữ Tây Ban Nha–Anh, rất thân thiện với người học.',
 'Bailando|Hit 2014 cùng Descemer Bueno;Súbeme la radio|2017;El perdedor|Pop dễ hát;Hero|Bản tiếng Anh nổi tiếng',
 'Nhịp rõ, từ vựng hằng ngày, hợp A2.',
 'bailar=nhảy;subir=nâng lên;el perdedor=kẻ thua cuộc;la radio=đài');
M('Luis Fonsi','Puerto Rico','Pop latino / reggaetón pop',false,
 'Luis Alfonso Rodríguez López-Cepero (Luis Fonsi) sinh năm 1978 ở San Juan, Puerto Rico. Bản hit "Despacito" (2017, hợp tác Daddy Yankee) trở thành một trong những video được xem nhiều nhất lịch sử YouTube.',
 'Despacito|Hit toàn cầu 2017;No me doy por vencido|Ballad;Échame la culpa|Với Demi Lovato',
 'Luyện nhịp chậm "despacito"; ghi chú các cụm động từ phản thân.',
 'despacio=chậm rãi;vencer=chiến thắng;la culpa=lỗi;darse por vencido=bỏ cuộc');
M('Karol G','Colombia','Reggaetón / pop urbano',false,
 'Carolina Giraldo Navarro (Karol G), sinh 1991 ở Medellín. Là một trong những nghệ sĩ nữ reggaetón thành công nhất thế giới. Album "Mañana será bonito" (2023) đạt vị trí số 1 Billboard 200.',
 'Tusa|Với Nicki Minaj;Bichota|Chủ đề tự tin;Mientras me curo del cora|Tình cảm sau chia tay;TQG|Với Shakira',
 'Nhiều tiếng lóng Colombia (parce, bichota). Cần tra tự điển lóng.',
 'curarse=lành;el cora=trái tim (lóng);mañana=ngày mai;bonito=đẹp');
M('Bad Bunny','Puerto Rico','Reggaetón / trap latino',false,
 'Benito Antonio Martínez Ocasio (Bad Bunny) sinh năm 1994 ở Vega Baja (Puerto Rico). Nhờ "X 100pre" (2018) và "Un verano sin ti" (2022) ông trở thành nghệ sĩ nghe nhiều nhất thế giới trên Spotify nhiều năm.',
 'Callaíta|Bài đầu sự nghiệp;Dákiti|Với Jhay Cortez;Me porto bonito|Với Chencho Corleone;Tití me preguntó|Hit 2022',
 'Phát âm Puerto Rico nuốt phụ âm; luyện nghe nâng cao, đối chiếu lời.',
 'portarse=cư xử;preguntar=hỏi;el verano=mùa hè;sin=không có');
M('Natalia Lafourcade','México','Pop / folk / bolero',false,
 'Sinh năm 1984 ở Veracruz (Mexico). Từ pop-rock chuyển sang folk, bolero và nhạc Mexico truyền thống; album "Hasta la raíz" (2015) nhận nhiều Latin Grammy. Giọng ấm, lời giàu hình ảnh.',
 'Hasta la raíz|Hit 2015;Tú sí sabes quererme|Bolero nhẹ;Mi tierra veracruzana|Nhạc dân gian;Nunca es suficiente|Ballad',
 'Giọng hát rõ, nhịp chậm — hợp A2–B1 để luyện nghe dài.',
 'la raíz=gốc rễ;la tierra=đất, quê;suficiente=đủ;sabes=bạn biết');
M('Jesse & Joy','México','Pop acústico',false,
 'Song ca anh em Jesse và Joy Huerta, sinh ở Ciudad de México, thành công với nhạc pop dịu nhẹ, lời đời thường về tình yêu.',
 'Espacio sideral|Ballad thành công 2011;Me voy|Về chia tay;¡Corre!|Hit 2011;Echarte de menos|Về nỗi nhớ',
 'Tiếng Tây Ban Nha rất rõ, phát âm chuẩn Mexico; hợp A1–A2.',
 'el espacio=không gian;irse=đi;correr=chạy;echar de menos=nhớ');
M('Marc Anthony','Estados Unidos / Puerto Rico','Salsa / pop latino',false,
 'Marco Antonio Muñiz, sinh ở New York trong gia đình gốc Puerto Rico. Một trong những ca sĩ salsa bán chạy nhất lịch sử. Các bài salsa phổ biến để tập nghe, nhịp mạnh và lời giàu cảm xúc.',
 'Vivir mi vida|Hit tích cực;Valió la pena|Salsa;Flor pálida|Tình ca;Tu amor me hace bien|Pop-salsa',
 'Học động từ nguyên mẫu ở tựa bài (vivir, valer); nghe 3 lần để bắt nhịp.',
 'vivir=sống;valer la pena=đáng giá;pálido=nhạt;hacer bien=tốt cho');
})();
