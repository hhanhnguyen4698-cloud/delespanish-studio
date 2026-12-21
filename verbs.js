/* Bộ chia động từ (thuật toán + bảng ngoại lệ). Nội dung nghĩa/ví dụ do app tự soạn. */
(function(){
'use strict';
var P = ['yo','tú','él/ella/usted','nosotros','vosotros','ellos/ustedes'];
var ACC = {a:'á',e:'é',i:'í',o:'ó',u:'ú'};
function lastRep(s, a, b){ var i = s.lastIndexOf(a); return i < 0 ? s : s.slice(0,i) + b + s.slice(i + a.length); }
// quy tắc chính tả trước o/a/e
function sp(stem, inf, next){
  var t = inf.slice(-2), full = inf;
  if(/[ao]/.test(next)){
    if(/(ger|gir)$/.test(full)) return stem.replace(/g$/, 'j');
    if(/guir$/.test(full)) return stem.replace(/gu$/, 'g');
    if(/[^aeiou](cer|cir)$/.test(full)) return stem.replace(/c$/, 'z');
  }
  if(next === 'e'){
    if(/car$/.test(full)) return stem.replace(/c$/, 'qu');
    if(/gar$/.test(full)) return stem.replace(/g$/, 'gu');
    if(/zar$/.test(full)) return stem.replace(/z$/, 'c');
    if(/guar$/.test(full)) return stem.replace(/gu$/, 'gü');
  }
  return stem;
}
function parse(def){
  var p = def.split('|'), v = {inf:p[0], vi:p[1], lv:p[2], ex:p[4]||'', f:{}};
  (p[3]||'').split(' ').forEach(function(x){ if(!x) return; var i = x.indexOf(':'); if(i<0) v.f[x]=true; else v.f[x.slice(0,i)] = x.slice(i+1); });
  return v;
}
function arr(s){ return s.split(','); }
function conj(v){
  var inf = v.inf, f = v.f, ty = inf.slice(-2), stem = inf.slice(0,-2), sc = f['sc']||'';
  var out = {};
  var vstem = /[aeo]$/.test(stem) && ty !== 'ar'; // leer, caer, oír (stem ends vowel)
  var ending = {ar:['o','as','a','amos','áis','an'], er:['o','es','e','emos','éis','en'], ir:['o','es','e','imos','ís','en']}[ty === 'ír' ? 'ir' : ty];
  if(ty === 'ír'){ stem = inf.slice(0,-2); }
  var T = ty === 'ír' ? 'ir' : ty;
  // presente
  var ch = function(s){ return sc === 'e>ie' ? lastRep(s,'e','ie') : sc === 'o>ue' ? lastRep(s,'o','ue') : sc === 'e>i' ? lastRep(s,'e','i') : sc === 'u>ue' ? lastRep(s,'u','ue') : s; };
  var pres;
  if(f.pres) pres = arr(f.pres);
  else {
    pres = [];
    for(var i=0;i<6;i++){
      var st = (i===3||i===4) ? stem : ch(stem);
      var e = ending[i];
      if(i===0) st = sp(st, inf, 'o');
      pres.push(st + e);
    }
    if(f.yo) pres[0] = f.yo;
    if(T==='er' && /[aeo]$/.test(stem) && !f.yo && false) {}
  }
  out.presente = pres;
  // gerundio / participio
  var ger = f.ger;
  if(!ger){
    var gs = stem;
    if(T==='ir' && (sc==='e>ie'||sc==='e>i')) gs = lastRep(stem,'e','i');
    if(T==='ir' && sc==='o>ue') gs = lastRep(stem,'o','u');
    if(T==='ar') ger = gs + 'ando';
    else if(/[aeo]$/.test(stem) || /[^gq]uir$/.test(inf)) ger = gs + 'yendo';
    else ger = gs + 'iendo';
  }
  var part = f.part || (T==='ar' ? stem + 'ado' : (/[aeo]$/.test(stem) ? stem + 'ído' : stem + 'ido'));
  out.gerundio = [ger]; out.participio = [part];
  // indefinido
  var pret;
  if(f.pretf) pret = arr(f.pretf);
  else if(f.pret){
    var ps = f.pret, e3 = /j$/.test(ps) ? 'eron' : 'ieron';
    pret = [ps+'e', ps+'iste', ps+'o', ps+'imos', ps+'isteis', ps+e3];
  } else if(T==='ar'){
    pret = [sp(stem,inf,'e')+'é', stem+'aste', stem+'ó', stem+'amos', stem+'asteis', stem+'aron'];
  } else {
    var y = /[aeo]$/.test(stem) || /[^gq]uir$/.test(inf);
    var s3 = stem;
    if(T==='ir' && (sc==='e>ie'||sc==='e>i')) s3 = lastRep(stem,'e','i');
    if(T==='ir' && sc==='o>ue') s3 = lastRep(stem,'o','u');
    if(y){
      var u = /[^gq]uir$/.test(inf);
      pret = [stem+'í', stem+(u?'iste':'íste'), stem+'yó', stem+(u?'imos':'ímos'), stem+(u?'isteis':'ísteis'), stem+'yeron'];
    } else pret = [stem+'í', stem+'iste', s3+'ió', stem+'imos', stem+'isteis', s3+'ieron'];
  }
  out.indefinido = pret;
  // imperfecto
  var imp;
  if(f.impf) imp = arr(f.impf);
  else if(T==='ar') imp = ['aba','abas','aba','ábamos','abais','aban'].map(function(e){ return stem+e; });
  else imp = ['ía','ías','ía','íamos','íais','ían'].map(function(e){ return stem+e; });
  out.imperfecto = imp;
  // futuro y condicional
  var fs = f.fut || inf;
  out.futuro = ['é','ás','á','emos','éis','án'].map(function(e){ return fs+e; });
  out.condicional = ['ía','ías','ía','íamos','íais','ían'].map(function(e){ return fs+e; });
  // perfecto
  out.perfecto = ['he','has','ha','hemos','habéis','han'].map(function(h){ return h+' '+part; });
  // subjuntivo presente
  var sub;
  if(f.subj) sub = arr(f.subj);
  else {
    var yo = pres[0]; var ys = yo.replace(/o$/,'');
    if(f.yo === undefined && !f.pres){ ys = null; }
    var se = T==='ar' ? ['e','es','e','emos','éis','en'] : ['a','as','a','amos','áis','an'];
    sub = [];
    for(var j=0;j<6;j++){
      var base;
      if(f.yo){ base = f.yo.replace(/o$/,''); }
      else {
        var b = (j===3||j===4) ? stem : ch(stem);
        if(sc==='e>i') b = lastRep(stem,'e','i');
        if(sc==='u>ue' && (j===3||j===4)) b = stem;
        if((j===3||j===4) && T==='ir' && sc==='e>ie') b = lastRep(stem,'e','i');
        if((j===3||j===4) && T==='ir' && sc==='o>ue') b = lastRep(stem,'o','u');
        base = b;
      }
      var nx = se[j][0].replace('é','e').replace('á','a');
      sub.push(sp(base, inf, nx) + se[j]);
    }
  }
  out.subj_presente = sub;
  // imperfecto de subjuntivo (-ra)
  var s3p = pret[5].replace(/ron$/,'');
  var acc = s3p.slice(0,-1) + (ACC[s3p.slice(-1)]||s3p.slice(-1));
  out.subj_imperfecto = [s3p+'ra', s3p+'ras', s3p+'ra', acc+'ramos', s3p+'rais', s3p+'ran'];
  // imperativo afirmativo tú / usted
  out.imperativo = [f.imp || pres[2], sub[2]];
  return out;
}
var TL = {presente:'Presente', indefinido:'Pretérito indefinido', imperfecto:'Pretérito imperfecto', perfecto:'Pretérito perfecto', futuro:'Futuro simple', condicional:'Condicional simple', subj_presente:'Presente de subjuntivo', subj_imperfecto:'Imperfecto de subjuntivo'};
var TLV = {A1:['presente'], A2:['presente','indefinido','imperfecto','perfecto'], B1:['presente','indefinido','imperfecto','perfecto','futuro','condicional','subj_presente'], B2:['presente','indefinido','imperfecto','perfecto','futuro','condicional','subj_presente','subj_imperfecto']};
TLV.C1 = TLV.B2;
/* inf|nghĩa|level|flags|ví dụ */
var DEFS = [
'hablar|nói|A1||Hablo español con mi profesora.',
'trabajar|làm việc|A1||Trabajo en una oficina del centro.',
'estudiar|học|A1||Estudiamos español por las tardes.',
'comprar|mua|A1||Compro el pan en la panadería.',
'cantar|hát|A1||Mis primos cantan muy bien.',
'caminar|đi bộ|A1||Camino al trabajo todos los días.',
'necesitar|cần|A1||Necesito un diccionario nuevo.',
'comer|ăn|A1||Comemos juntos los domingos.',
'beber|uống|A1||No bebo café por la noche.',
'aprender|học được|A1||Aprendo vocabulario cada día.',
'vender|bán|A1||Venden fruta fresca en el mercado.',
'leer|đọc|A1|ger:leyendo|Leo un capítulo antes de dormir.',
'vivir|sống|A1||Vivimos cerca del mar.',
'escribir|viết|A1|part:escrito|Escribo un correo a mi jefe.',
'abrir|mở|A1|part:abierto|Abre la ventana, por favor.',
'recibir|nhận|A1||Recibo muchos mensajes al día.',
'ser|thì, là|A1|pres:soy,eres,es,somos,sois,son pretf:fui,fuiste,fue,fuimos,fuisteis,fueron impf:era,eras,era,éramos,erais,eran subj:sea,seas,sea,seamos,seáis,sean part:sido imp:sé fut:ser|Soy vietnamita y mi novio es chileno.',
'estar|ở, đang|A1|pres:estoy,estás,está,estamos,estáis,están pret:estuv subj:esté,estés,esté,estemos,estéis,estén imp:está|Estoy en casa con mi familia.',
'tener|có|A1|sc:e>ie yo:tengo pret:tuv fut:tendr imp:ten|Tengo dos hermanos mayores.',
'ir|đi|A1|pres:voy,vas,va,vamos,vais,van pretf:fui,fuiste,fue,fuimos,fuisteis,fueron impf:iba,ibas,iba,íbamos,ibais,iban subj:vaya,vayas,vaya,vayamos,vayáis,vayan ger:yendo imp:ve|Voy a la universidad en autobús.',
'hacer|làm|A1|sc:e>ie pres:hago,haces,hace,hacemos,hacéis,hacen pretf:hice,hiciste,hizo,hicimos,hicisteis,hicieron fut:har part:hecho imp:haz subj:haga,hagas,haga,hagamos,hagáis,hagan|Hago deporte los sábados.',
'querer|muốn, yêu|A1|sc:e>ie pret:quis fut:querr|Quiero aprender más español.',
'poder|có thể|A2|sc:o>ue pret:pud fut:podr ger:pudiendo|No puedo salir esta noche.',
'decir|nói (rằng)|A2|sc:e>i yo:digo pret:dij ger:diciendo part:dicho fut:dir imp:di|Dice que llegará tarde.',
'venir|đến|A2|sc:e>ie yo:vengo pret:vin fut:vendr ger:viniendo imp:ven|Vengo de la biblioteca.',
'ver|nhìn thấy|A2|pres:veo,ves,ve,vemos,veis,ven pretf:vi,viste,vio,vimos,visteis,vieron impf:veía,veías,veía,veíamos,veíais,veían subj:vea,veas,vea,veamos,veáis,vean part:visto ger:viendo|Veo una película cada semana.',
'dar|cho|A2|pres:doy,das,da,damos,dais,dan pretf:di,diste,dio,dimos,disteis,dieron subj:dé,des,dé,demos,deis,den|Te doy mi número de teléfono.',
'saber|biết|A2|pres:sé,sabes,sabe,sabemos,sabéis,saben pret:sup fut:sabr subj:sepa,sepas,sepa,sepamos,sepáis,sepan|No sé dónde está la estación.',
'poner|đặt|A2|yo:pongo pret:pus fut:pondr part:puesto imp:pon|Pongo las llaves en la mesa.',
'salir|ra ngoài, rời|A2|yo:salgo fut:saldr imp:sal|Salgo de casa a las ocho.',
'traer|mang đến|A2|pres:traigo,traes,trae,traemos,traéis,traen pret:traj ger:trayendo part:traído subj:traiga,traigas,traiga,traigamos,traigáis,traigan|¿Me traes un vaso de agua?',
'oír|nghe thấy|A2|fut:oir pres:oigo,oyes,oye,oímos,oís,oyen subj:oiga,oigas,oiga,oigamos,oigáis,oigan imp:oye|No oigo bien con tanto ruido.',
'conocer|quen biết|A2|yo:conozco|Conozco a tu hermana desde la escuela.',
'pensar|nghĩ|A2|sc:e>ie|Pienso mucho en mi familia.',
'empezar|bắt đầu|A2|sc:e>ie|La clase empieza a las nueve.',
'cerrar|đóng|A2|sc:e>ie|Cierran la tienda a las ocho.',
'entender|hiểu|A2|sc:e>ie|No entiendo esta palabra.',
'perder|mất, thua|A2|sc:e>ie|Siempre pierdo los paraguas.',
'volver|quay lại|A2|sc:o>ue part:vuelto|Vuelvo a casa tarde.',
'encontrar|tìm thấy|A2|sc:o>ue|No encuentro mis gafas.',
'recordar|nhớ|A2|sc:o>ue|Recuerdo muy bien aquel viaje.',
'contar|đếm, kể|A2|sc:o>ue|Mi abuelo cuenta historias increíbles.',
'costar|có giá|A2|sc:o>ue|¿Cuánto cuesta este billete?',
'mostrar|cho xem|A2|sc:o>ue|Te muestro las fotos del viaje.',
'dormir|ngủ|A2|sc:o>ue|Duermo siete horas cada noche.',
'pedir|xin, gọi món|A2|sc:e>i|Pido siempre un café con leche.',
'servir|phục vụ, dùng được|A2|sc:e>i|Este cuchillo no sirve.',
'repetir|lặp lại|A2|sc:e>i|¿Puede repetir la pregunta?',
'seguir|tiếp tục|A2|sc:e>i|Sigue todo recto hasta el semáforo.',
'jugar|chơi|A2|sc:u>ue|Juego al tenis con mi padre.',
'buscar|tìm kiếm|A2||Busco un piso cerca del metro.',
'llegar|đến nơi|A2||Llego a la oficina a las nueve.',
'almorzar|ăn trưa|A2|sc:o>ue|Almorzamos a las dos.',
'sentir|cảm thấy|B1|sc:e>ie|Siento mucho el retraso.',
'preferir|thích hơn|B1|sc:e>ie|Prefiero viajar en tren.',
'convertir|biến thành|B1|sc:e>ie|El estudio convierte la idea en proyecto.',
'morir|chết|B1|sc:o>ue part:muerto|Mis plantas siempre mueren en invierno.',
'mover|di chuyển|B1|sc:o>ue|Muevo la mesa hacia la ventana.',
'creer|tin, nghĩ|B1|ger:creyendo|Creo que tienes razón.',
'caer|ngã, rơi|B1|pres:caigo,caes,cae,caemos,caéis,caen ger:cayendo part:caído subj:caiga,caigas,caiga,caigamos,caigáis,caigan|Cae mucha nieve en enero.',
'construir|xây dựng|B1|pres:construyo,construyes,construye,construimos,construís,construyen subj:construya,construyas,construya,construyamos,construyáis,construyan|Construyen un puente nuevo.',
'conducir|lái xe|B1|yo:conduzco pret:conduj|Conduzco con cuidado en la lluvia.',
'traducir|dịch|B1|yo:traduzco pret:traduj|Traduzco textos del inglés.',
'elegir|chọn|B1|sc:e>i|Elijo siempre el menú del día.',
'conseguir|đạt được|B1|sc:e>i|Consigo entradas para el concierto.',
'vestir|mặc cho|B1|sc:e>i|Visto a mi hija antes del desayuno.',
'devolver|trả lại|B1|sc:o>ue part:devuelto|Devuelvo los libros el lunes.',
'resolver|giải quyết|B1|sc:o>ue part:resuelto|Resuelvo los problemas con calma.',
'romper|làm vỡ|B1|part:roto|Siempre rompo algún vaso.',
'descubrir|khám phá|B1|part:descubierto|Descubrimos un restaurante muy bueno.',
'andar|đi dạo|B1|pret:anduv|Anduvimos por el casco antiguo.',
'caber|vừa|B1|pres:quepo,cabes,cabe,cabemos,cabéis,caben pret:cup fut:cabr subj:quepa,quepas,quepa,quepamos,quepáis,quepan|No cabemos todos en el coche.',
'mantener|duy trì|B1|sc:e>ie yo:mantengo pret:mantuv fut:mantendr imp:mantén|Mantengo el contacto con mis amigos.',
'obtener|đạt được, lấy|B1|sc:e>ie yo:obtengo pret:obtuv fut:obtendr imp:obtén|Obtienen buenos resultados.',
'proponer|đề xuất|B1|yo:propongo pret:propus fut:propondr part:propuesto imp:propón|Propongo una solución distinta.',
'haber|đã (trợ động từ)|B2|pres:he,has,ha,hemos,habéis,han pret:hub fut:habr subj:haya,hayas,haya,hayamos,hayáis,hayan imp:he|Ya hemos terminado.',
'atraer|thu hút|B2|pres:atraigo,atraes,atrae,atraemos,atraéis,atraen pret:atraj ger:atrayendo part:atraído subj:atraiga,atraigas,atraiga,atraigamos,atraigáis,atraigan|La ciudad atrae a miles de turistas.',
'sugerir|gợi ý|B2|sc:e>ie|Te sugiero que descanses.',
'advertir|cảnh báo|B2|sc:e>ie|Les advierto del peligro.',
'divertir|làm vui|B2|sc:e>ie|Me divierte mucho viajar.',
'reír|cười|B2|fut:reir pres:río,ríes,ríe,reímos,reís,ríen pretf:reí,reíste,rio,reímos,reísteis,rieron ger:riendo part:reído subj:ría,rías,ría,riamos,riáis,rían|Me río mucho con mis amigos.'
];
var VERBS = DEFS.map(parse);
window.VERBS = VERBS; window.conjugate = conj; window.VERB_TL = TL; window.VERB_TLV = TLV; window.VERB_PERS = P;
})();
