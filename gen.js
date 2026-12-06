/* Helpers + generators dùng để mở rộng ngân hàng đề (nạp sau data_*.js) */
(function(){
const D = window.DELE_DATA, X = (window.DX = {});
const sp = s => typeof s === 'string' ? s.split('|') : s;
const itm = i => ({q: i[0], o: sp(i[1]), a: i[2], why: i[3] || ''});
X.R  = (title, instr, text, items) => ({title, kind:'mc', instr, text, items: items.map(itm)});
X.RN = (title, instr, items) => ({title, kind:'mc', instr, items: items.map(i => Object.assign(itm(i.slice(1)), {t: i[0]}))});
X.RM = (title, instr, texts, items, text) => ({title, kind:'match', instr, text, texts: texts.map((t,i) => ({k:'ABCDEFGHI'[i], t})), items: items.map(i => ({q:i[0], a:i[1], why:i[2]||''}))});
X.LT = (title, instr, audios) => ({title, plays:2, instr, audios: audios.map(a => ({label:a[0], script: typeof a[1]==='string' ? a[1].split(' | ') : a[1], items: a[2].map(itm)}))});
X.W  = (title, minW, maxW, instr, points, phrases, model) => ({title, minW, maxW, instr, points: sp(points), phrases: sp(phrases), model});
X.SP = (title, prep, time, prompt, phrases, model) => ({title, prep, time, prompt, phrases: sp(phrases), model});
X.G  = (title, body, quiz) => ({title, body, quiz: quiz.map(itm)});
const LET = {reading:'r', listening:'l', writing:'w', speaking:'s'};
X.add = (lv, skill, tasks) => { const arr = D[lv][skill]; tasks.forEach(t => { t.id = lv.toLowerCase() + LET[skill] + (arr.length + 1); arr.push(t); }); };
X.V = (lv, str) => str.trim().split('\n').forEach(l => { const p = l.split('|'); if(p.length >= 3 && !D[lv].vocab.some(v => v[0] === p[0].trim())) D[lv].vocab.push([p[0].trim(), p[1].trim(), p[2].trim()]); });
X.addG = (lv, list) => list.forEach(g => D[lv].grammar.push(g));

/* ---------- random & Spanish words ---------- */
function rng(seed){ let s = (seed * 2654435761) >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s >>>= 0; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const pick = (r, a) => a[Math.floor(r() * a.length)];
function shuffle(r, a){ a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const UN = ['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'];
const TE = ['','','','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'];
function nw(n){ if(n < 30) return UN[n]; if(n < 100){ const t = Math.floor(n/10), u = n % 10; return TE[t] + (u ? ' y ' + UN[u] : ''); } if(n === 100) return 'cien'; return String(n); }
const DIG = ['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve'];
const DAYS = ['lunes','martes','miércoles','jueves','viernes','sábado','domingo'];
const MONTHS = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const pad = n => String(n).padStart(2, '0');
function tw(h, m){ // h 0-23, m multiple of 5
  const hh = ((h % 12) || 12), nx = (((h + 1) % 12) || 12); const art = x => x === 1 ? 'la una' : 'las ' + nw(x);
  const mm = {5:'y cinco',10:'y diez',15:'y cuarto',20:'y veinte',25:'y veinticinco',30:'y media'}, mn = {35:'menos veinticinco',40:'menos veinte',45:'menos cuarto',50:'menos diez',55:'menos cinco'};
  let w; if(m === 0) w = art(hh) + ' en punto'; else if(m <= 30) w = art(hh) + ' ' + mm[m]; else w = art(nx) + ' ' + mn[m];
  return {w, d: h + ':' + pad(m), a: (m <= 30 ? hh : nx) === 1 ? 'a' : 'a'};
}
const atTime = (h, m) => { const t = tw(h, m); return t.w.startsWith('la una') ? 'a ' + t.w : 'a ' + t.w; };
const money = (e, c) => e + ',' + pad(c) + ' €';
function opts3(r, correct, wrongs){ const w = wrongs.filter((x, i, a) => x !== correct && a.indexOf(x) === i).slice(0, 2); let k = 0;
  while(w.length < 2 && k < 20){ k++; const c = String(correct).replace(/\d+/, m => String(+m + 3 * k)); if(c !== correct && !w.includes(c)) w.push(c); }
  const o = shuffle(r, [correct].concat(w)); return {o, a: o.indexOf(correct)}; }
const nwm = n => nw(n).replace(/uno$/, 'un');
function fmtPhone(d){ return d.slice(0,3).join('') + ' ' + d.slice(3,6).join('') + ' ' + d.slice(6).join(''); }
const NAMES = ['Ana','Luis','Marta','Pablo','Lucía','Carlos','Elena','Javier','Sara','Diego','Laura','Andrés'];
const CITIES = ['Madrid','Sevilla','Valencia','Bilbao','Granada','Zaragoza','Málaga','Salamanca','Toledo','Barcelona'];

/* ---------- A1 listening audio generators ---------- */
const GA1 = {
  phone(r){ const d = Array.from({length:9}, (_, i) => i === 0 ? pick(r, [6,7]) : ri(r, 0, 9)); const c = fmtPhone(d); const w1 = d.slice(); [w1[4], w1[5]] = [w1[5], w1[4]]; const w2 = d.slice(); w2[8] = (w2[8] + 3) % 10;
    const n = pick(r, NAMES), o = opts3(r, c, [fmtPhone(w1), fmtPhone(w2), fmtPhone(d.slice().reverse())]);
    return ['Teléfono', 'A: ¿Cuál es tu número de teléfono, ' + n + '? | B: Es el ' + d.map(x => DIG[x]).join(', ') + '.', [['¿Cuál es el número de teléfono?', o.o, o.a, 'Nghe từng chữ số: ' + c]]]; },
  price(r){ const it = pick(r, [['el bocadillo','bocadillo'],['la camiseta','camiseta'],['el libro','libro'],['la entrada del cine','entrada'],['el menú del día','menú'],['la botella de agua','botella']]);
    let e = ri(r, 2, 38); if(e % 10 === 1) e++; const c = pick(r, [0, 50, 20, 80]); const s = nw(e) + ' euros' + (c ? ' con ' + nw(c) : ''); const cor = money(e, c);
    const o = opts3(r, cor, [money(e + 10, c), money(e, c ? 0 : 50), money(e - 1 < 2 ? e + 2 : e - 1, c)]);
    return ['Precio', 'A: Perdone, ¿cuánto cuesta ' + it[0] + '? | B: Cuesta ' + s + '.', [['¿Cuánto cuesta ' + it[0] + '?', o.o, o.a, '“' + s + '” = ' + cor + '.']]]; },
  time(r){ const act = pick(r, ['la clase de español','la película','la reunión','el concierto','la visita al museo']); const h = ri(r, 8, 20), m = pick(r, [0, 15, 30, 45, 10, 20, 40, 50]); const t = tw(h, m), cor = t.d;
    const alt = [tw(h, (m + 15) % 60).d, tw(h + 1, m).d, tw(h, (m + 30) % 60).d]; const o = opts3(r, cor, alt);
    return ['Hora', 'A: ¿A qué hora empieza ' + act + '? | B: Empieza ' + atTime(h, m) + '.', [['¿A qué hora empieza ' + act + '?', o.o, o.a, '“' + t.w + '” = ' + cor + '.']]]; },
  date(r){ const d = ri(r, 2, 29), mo = ri(r, 0, 11), n = pick(r, NAMES); const cor = d + ' de ' + MONTHS[mo]; const o = opts3(r, cor, [(d % 28 + 2) + ' de ' + MONTHS[mo], d + ' de ' + MONTHS[(mo + 1) % 12], (d % 25 + 5) + ' de ' + MONTHS[(mo + 5) % 12]]);
    return ['Fecha', 'A: ' + n + ', ¿cuándo es tu cumpleaños? | B: Es el ' + nw(d) + ' de ' + MONTHS[mo] + '.', [['¿Cuándo es su cumpleaños?', o.o, o.a, cor + '.']]]; },
  weather(r){ const c = pick(r, CITIES), w = pick(r, [['hace sol','Hace sol'],['llueve','Llueve'],['nieva','Nieva'],['hace viento','Hace viento'],['hay niebla','Hay niebla']]), t = ri(r, 3, 30);
    const o = opts3(r, w[1], shuffle(r, ['Hace sol','Llueve','Nieva','Hace viento','Hay niebla']).filter(x => x !== w[1]));
    return ['Tiempo', 'Hoy en ' + c + ' ' + w[0] + ' y la temperatura es de ' + nwm(t) + ' grados.', [['¿Qué tiempo hace en ' + c + '?', o.o, o.a, '“' + w[0] + '”.']]]; },
  family(r){ const n = pick(r, NAMES), h = ri(r, 1, 4), a = ri(r, 8, 40); const o = opts3(r, String(h), [String(h + 1), String(h + 2 > 5 ? 1 : h + 2), String(h === 1 ? 3 : h - 1)]);
    return ['Familia', 'Me llamo ' + n + '. Tengo ' + nw(h) + (h === 1 ? ' hermano' : ' hermanos') + ' y mi padre tiene ' + nwm(a + 20) + ' años.', [['¿Cuántos hermanos tiene?', o.o, o.a, 'Số anh chị em: ' + h + '.']]]; },
  day(r){ const d = pick(r, DAYS), p = pick(r, ['por la mañana','por la tarde','por la noche']); const cor = d + ' ' + p; const o = opts3(r, cor, [pick(r, DAYS.filter(x => x !== d)) + ' ' + p, d + ' ' + pick(r, ['por la mañana','por la tarde','por la noche'].filter(x => x !== p)), DAYS[(DAYS.indexOf(d) + 2) % 7] + ' ' + p]);
    return ['Cuándo', 'A: ¿Cuándo es el examen? | B: El ' + d + ' ' + p + '.', [['¿Cuándo es el examen?', o.o, o.a, 'El ' + cor + '.']]]; }
};
function genA1Listening(n){ const keys = Object.keys(GA1), out = [];
  for(let i = 0; i < n; i++){ const r = rng(1000 + i * 7); const ks = shuffle(r, keys).slice(0, 4);
    out.push(X.LT('Luyện số, giờ, giá #' + (i + 1), 'Nghe 4 đoạn ngắn (số điện thoại, giờ, giá, ngày, thời tiết…) và chọn đáp án.', ks.map((k, j) => { const a = GA1[k](rng(5000 + i * 13 + j)); return ['Audio ' + (j + 1), a[1], a[2]]; }))); }
  return out; }

/* ---------- A2 listening ---------- */
const GA2 = {
  delay(r){ const c = pick(r, CITIES), h = ri(r, 7, 20), m = pick(r, [0, 10, 20, 30, 40, 50]), d = pick(r, [10, 15, 20, 25, 30, 35, 40, 45]), v = ri(r, 2, 9);
    let tot = h * 60 + m + d; const nh = Math.floor(tot / 60), nm = tot % 60; const cor = nh + ':' + pad(nm); const nmr = nm - (nm % 5);
    const o = opts3(r, cor, [nh + ':' + pad((nm + 10) % 60), (nm + 15 >= 60 ? nh + 1 : nh) + ':' + pad((nm + 15) % 60), h + ':' + pad(m)]); const t = tw(h, m), ov = opts3(r, 'Vía ' + v, ['Vía ' + (v + 1), 'Vía ' + (v > 3 ? v - 2 : v + 3)]);
    return ['Aviso', 'Atención, viajeros del tren con destino ' + c + '. El tren de ' + t.w + ' sale con ' + nw(d) + ' minutos de retraso desde la vía ' + nw(v) + '.', [['¿A qué hora saldrá el tren?', o.o, o.a, t.d + ' + ' + d + ' phút = ' + cor + '.'], ['¿Desde qué vía saldrá?', ov.o, ov.a, 'Vía ' + v + '.']]]; },
  discount(r){ const it = pick(r, ['la chaqueta','el abrigo','las zapatillas','la mochila','el reloj']); const p = pick(r, [20, 40, 60, 80, 100]), d = pick(r, [10, 20, 25, 50]); const f = p * (100 - d) / 100;
    const o = opts3(r, f + ' €', [p + ' €', (p - d) + ' €', (f + 10) + ' €']); const od = opts3(r, d + ' %', [(d + 10) + ' %', (d === 50 ? 25 : 50) + ' %']);
    return ['Rebajas', 'A: ¿Cuánto cuesta ' + it + '? | B: Normalmente cuesta ' + nw(p) + ' euros, pero esta semana tiene un descuento del ' + nw(d) + ' por ciento.', [['¿Cuánto pagará el cliente?', o.o, o.a, p + ' € − ' + d + '% = ' + f + ' €.'], ['¿Qué descuento tiene?', od.o, od.a, d + ' %.']]]; },
  cita(r){ const d = pick(r, DAYS.slice(0, 5)), n = ri(r, 3, 28), mo = ri(r, 0, 11), h = ri(r, 9, 18), m = pick(r, [0, 15, 30, 45]); const t = tw(h, m);
    const od = opts3(r, d, shuffle(r, DAYS.filter(x => x !== d)).slice(0, 2)), oh = opts3(r, t.d, [tw(h, (m + 15) % 60).d, tw(h + 1, m).d, tw(h, (m + 30) % 60).d]);
    return ['Cita', 'Buenos días, le llamo de la clínica. Tiene cita el ' + d + ' ' + nw(n) + ' de ' + MONTHS[mo] + ', ' + atTime(h, m) + '. Por favor, llegue diez minutos antes.', [['¿Qué día es la cita?', od.o, od.a, 'El ' + d + '.'], ['¿A qué hora es la cita?', oh.o, oh.a, t.w + ' = ' + t.d + '.']]]; },
  dir(r){ const pl = pick(r, ['el banco','la farmacia','el museo','la estación','correos']), ns = pick(r, ['primera','segunda','tercera']), side = pick(r, ['izquierda','derecha']), ref = pick(r, ['el supermercado','la iglesia','el parque','el hotel']), rel = pick(r, ['al lado de','enfrente de','detrás de']);
    const os = opts3(r, 'A la ' + side, ['A la ' + (side === 'izquierda' ? 'derecha' : 'izquierda'), 'Todo recto']), oc = opts3(r, ns, ['primera','segunda','tercera'].filter(x => x !== ns));
    return ['Direcciones', 'Para ir a ' + pl + ', siga todo recto y tome la ' + ns + ' calle a la ' + side + '. Está ' + rel + ' ' + ref + '.', [['¿Hacia dónde debe girar?', os.o, os.a, 'A la ' + side + '.'], ['¿Qué calle debe tomar?', oc.o, oc.a, 'La ' + ns + ' calle.']]]; }
};
function genA2Listening(n){ const keys = Object.keys(GA2), out = [];
  for(let i = 0; i < n; i++){ const r = rng(2000 + i * 11); const ks = shuffle(r, keys).slice(0, 3);
    out.push(X.LT('Luyện thông báo & số liệu #' + (i + 1), 'Nghe thông báo/hội thoại và trả lời 2 câu cho mỗi đoạn.', ks.map((k, j) => { const a = GA2[k](rng(7000 + i * 17 + j)); return ['Audio ' + (j + 1), a[1], a[2]]; }))); }
  return out; }

/* ---------- A1 / A2 reading generators ---------- */
const RA1 = {
  hours(r){ const n = pick(r, ['FARMACIA CENTRAL','LIBRERÍA SOL','PANADERÍA MARÍA','TIENDA DE ROPA ELEGANTE','CAFETERÍA PLAZA']), h1 = ri(r, 8, 10), h2 = ri(r, 18, 21), cl = pick(r, ['domingo','lunes']);
    const t = n + '\nDe lunes a sábado: de ' + h1 + ':00 a ' + h2 + ':00.\n' + (cl === 'domingo' ? 'Domingo' : 'Lunes') + ': cerrado.';
    if(r() < 0.5){ const o = opts3(r, cl, DAYS.filter(x => x !== cl && x !== 'miércoles').slice(0, 2).concat([])); return [t, '¿Qué día está cerrado?', o.o, o.a, '“' + cl + ': cerrado”.']; }
    const o = opts3(r, h2 + ':00', [(h2 - 1) + ':00', (h2 + 1) + ':00', h1 + ':00']); return [t, '¿A qué hora cierra?', o.o, o.a, 'Cierra a las ' + h2 + ':00 (“de ' + h1 + ' a ' + h2 + '”).']; },
  price(r){ const L = shuffle(r, [['café',1],['té',2],['zumo',3],['tostada',2],['bocadillo',4],['ensalada',5],['tortilla',3],['agua',1]]).slice(0, 4); const a = L[0], b = L[1];
    const t = 'CARTA\n' + L.map(x => x[0] + ': ' + x[1] + ' €').join('\n'); const cor = (a[1] + b[1]) + ' €'; const o = opts3(r, cor, [(a[1] + b[1] + 1) + ' €', (a[1] + b[1] + 2) + ' €', Math.max(1, a[1] + b[1] - 1) + ' €']);
    return [t, 'Quiero ' + a[0] + ' y ' + b[0] + '. ¿Cuánto pago?', o.o, o.a, a[1] + ' + ' + b[1] + ' = ' + cor + '.']; },
  train(r){ const c1 = pick(r, CITIES), c2 = pick(r, CITIES.filter(x => x !== c1)), h = ri(r, 6, 18), m = pick(r, [0, 15, 30, 45]), an = ri(r, 1, 9); const dur = pick(r, [1, 2, 3]);
    const t = 'TREN ' + c1.toUpperCase() + ' – ' + c2.toUpperCase() + '\nSalida: ' + h + ':' + pad(m) + ' · Llegada: ' + (h + dur) + ':' + pad(m) + ' · Andén ' + an;
    if(r() < 0.5){ const o = opts3(r, 'Andén ' + an, ['Andén ' + (an + 1), 'Andén ' + (an > 2 ? an - 2 : an + 3)]); return [t, '¿De qué andén sale el tren?', o.o, o.a, '“Andén ' + an + '”.']; }
    const o = opts3(r, h + ':' + pad(m), [(h + dur) + ':' + pad(m), (h - 1) + ':' + pad(m), h + ':' + pad((m + 15) % 60)]); return [t, '¿A qué hora sale el tren?', o.o, o.a, '“Salida” = giờ đi: ' + h + ':' + pad(m) + '.']; },
  invite(r){ const n = pick(r, NAMES), d = ri(r, 2, 28), mo = pick(r, MONTHS), day = pick(r, ['viernes','sábado','domingo']), h = ri(r, 17, 21), pl = pick(r, ['en mi casa','en el parque','en el restaurante Sol','en la playa']);
    const t = 'INVITACIÓN\nTe invito a mi fiesta el ' + day + ' ' + d + ' de ' + mo + ', a las ' + h + ':00, ' + pl + '.\n' + n;
    if(r() < 0.5){ const o = opts3(r, pl.replace('en ', 'En '), ['En mi casa','En el parque','En el restaurante Sol','En la playa'].filter(x => x !== pl.replace('en ', 'En '))); return [t, '¿Dónde es la fiesta?', o.o, o.a, '“' + pl + '”.']; }
    const o = opts3(r, h + ':00', [(h + 1) + ':00', (h - 2) + ':00', (h - 1) + ':30']); return [t, '¿A qué hora empieza la fiesta?', o.o, o.a, '“a las ' + h + ':00”.']; },
  phone(r){ const d = Array.from({length:9}, (_, i) => i === 0 ? 6 : ri(r, 0, 9)), c = fmtPhone(d), w1 = d.slice(); w1[7] = (w1[7] + 1) % 10; const w2 = d.slice(); w2[2] = (w2[2] + 2) % 10;
    const o = opts3(r, c, [fmtPhone(w1), fmtPhone(w2)]); const what = pick(r, ['SE VENDE BICICLETA','SE ALQUILA PISO','CLASES DE INGLÉS','SE BUSCA CAMARERO']);
    return [what + '\nInformación: ' + c, '¿Cuál es el teléfono?', o.o, o.a, 'Số điện thoại: ' + c + '.']; }
};
function genA1Reading(n){ const keys = Object.keys(RA1), out = [];
  for(let i = 0; i < n; i++){ const r = rng(3000 + i * 5), items = [];
    for(let j = 0; j < 5; j++){ const k = keys[(i + j) % keys.length]; items.push(RA1[k](rng(8000 + i * 19 + j))); }
    out.push(X.RN('Luyện thông báo ngắn #' + (i + 1), 'Đọc từng thông báo và chọn đáp án đúng.', items)); }
  return out; }
const RA2 = {
  cine(r){ const f = shuffle(r, ['La casa azul','Viaje a Roma','El último verano','Noche en Madrid','Los amigos']).slice(0, 3), hs = [16, 18, 20, 22]; const sel = f.map((x, i) => [x, hs[i + (r() < .5 ? 0 : 1)]]); const e = pick(r, [6, 8, 10]), d = pick(r, [2, 3, 4]);
    const t = 'CINE ESTRELLA\n' + sel.map(x => x[0] + ': ' + x[1] + ':00').join('\n') + '\nEntrada: ' + e + ' €. Miércoles, día del espectador: ' + (e - d) + ' €.';
    if(r() < .5){ const o = opts3(r, (e - d) + ' €', [e + ' €', (e - d - 1) + ' €', (e - 1) + ' €']); return [t, 'Un miércoles, ¿cuánto cuesta la entrada?', o.o, o.a, 'Miércoles: ' + (e - d) + ' €.']; }
    const mn = sel.reduce((a, b) => b[1] < a[1] ? b : a); const o = opts3(r, mn[0], sel.map(x => x[0]).filter(x => x !== mn[0])); return [t, '¿Qué película empieza más temprano?', o.o, o.a, mn[0] + ' (' + mn[1] + ':00).']; },
  discount(r){ const it = pick(r, ['chaqueta','mochila','reloj','abrigo']); const p = pick(r, [40, 60, 80, 100]), d = pick(r, [10, 20, 25, 50]); const f = p * (100 - d) / 100;
    const art = {chaqueta:'la chaqueta', mochila:'la mochila', reloj:'el reloj', abrigo:'el abrigo'}[it];
    const t = 'REBAJAS DE INVIERNO\n' + it[0].toUpperCase() + it.slice(1) + ': ' + p + ' €. ' + d + ' % de descuento en todos los artículos.\nSolo hasta el domingo.'; const o = opts3(r, f + ' €', [p + ' €', (p - d) + ' €', (f + 10) + ' €']);
    return [t, '¿Cuánto cuesta ' + art + ' con el descuento?', o.o, o.a, p + ' € − ' + d + ' % = ' + f + ' €.']; },
  bus(r){ const l = ri(r, 3, 60), h = ri(r, 6, 9), fr = pick(r, [10, 15, 20, 30]); const t = 'AUTOBÚS LÍNEA ' + l + '\nPrimer autobús: ' + h + ':00. Frecuencia: cada ' + fr + ' minutos.\nÚltimo autobús: 23:00.';
    const exp = h + ':' + pad(fr); const o = opts3(r, exp, [h + ':' + pad(fr + 5), h + ':00', (h + 1) + ':' + pad(fr)]); return [t, 'Si pierdes el primer autobús, ¿a qué hora sale el siguiente?', o.o, o.a, h + ':00 + ' + fr + ' phút = ' + exp + '.']; },
  museo(r){ const a = pick(r, [5, 6, 8, 10]), n = pick(r, [2, 3, 4]); const t = 'MUSEO DE LA CIUDAD\nAdultos: ' + a + ' €. Niños menores de 12 años: gratis.\nLunes cerrado. Visitas guiadas a las 11:00 y a las 17:00.'; const o = opts3(r, (a * n) + ' €', [(a * (n + 1)) + ' €', (a * n - a) + ' €', (a * n + 5) + ' €']);
    return [t, 'Vamos ' + nw(n) + ' adultos y un niño de diez años. ¿Cuánto pagamos?', o.o, o.a, n + ' × ' + a + ' = ' + (a * n) + ' € (niño gratis).']; }
};
function genA2Reading(n){ const keys = Object.keys(RA2), out = [];
  for(let i = 0; i < n; i++){ const items = []; for(let j = 0; j < 5; j++){ items.push(RA2[keys[(i + j) % keys.length]](rng(9000 + i * 23 + j))); }
    out.push(X.RN('Luyện thông báo & tính toán #' + (i + 1), 'Đọc thông báo và chọn đáp án (có thể phải tính toán).', items)); }
  return out; }

X.gen = {A1L: genA1Listening, A2L: genA2Listening, A1R: genA1Reading, A2R: genA2Reading};
})();
