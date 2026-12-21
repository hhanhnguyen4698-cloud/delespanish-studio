(function(){
'use strict';
const D = window.DELE_DATA, LV = ['A1','A2','B1','B2','C1'];
const SKN = {reading:'Đọc', listening:'Nghe', writing:'Viết', speaking:'Nói'};
const SKES = {reading:'Comprensión de lectura', listening:'Comprensión auditiva', writing:'Expresión e interacción escritas', speaking:'Expresión e interacción orales'};
const GROUPS = [['reading','writing'],['listening','speaking']];
const TABS = [['home','Tổng quan'],['reading','Đọc'],['listening','Nghe'],['writing','Viết'],['speaking','Nói'],['vocab','Từ vựng'],['grammar','Ngữ pháp'],['verbs','Chia động từ'],['syllabus','Giáo trình'],['culture','Khám phá'],['music','Âm nhạc'],['mock','Thi thử'],['progress','Tiến độ'],['sources','Tài liệu chính thức']];
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- storage (localStorage with in-memory fallback) ---------- */
const mem = {};
const store = {
  get(k, d){ try{ const v = localStorage.getItem('dele2_'+k); if(v !== null) return JSON.parse(v); }catch(e){} return (k in mem) ? mem[k] : d; },
  set(k, v){ mem[k] = v; try{ localStorage.setItem('dele2_'+k, JSON.stringify(v)); }catch(e){} }
};
let hist = store.get('hist', []);
let srs = store.get('srs', {});
let settings = store.get('settings', {rate: 0.9, voice: ''});
const S = {lvl: store.get('lvl','A1'), view: 'home', sess: null, mock: null, timers: {}, listenToken: 0};

/* ---------- helpers ---------- */
const L = () => D[S.lvl];
const itemCount = (skill, t) => skill === 'listening' ? t.audios.reduce((n,a)=>n+a.items.length,0) : t.items.length;
const bankItems = (skill) => L()[skill].reduce((n,t)=>n+itemCount(skill,t),0);
const pct = (c,t) => t ? Math.round(100*c/t) : 0;
function addHist(rec){ rec.t = Date.now(); rec.lvl = S.lvl; hist.push(rec); store.set('hist', hist); }
function clearTimers(){ Object.values(S.timers).forEach(clearInterval); S.timers = {}; }
function stopSpeak(){ S.listenToken++; try{ window.speechSynthesis && speechSynthesis.cancel(); }catch(e){} }
function fmt(sec){ sec = Math.max(0, sec); return String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0'); }
function runTimer(id, sec, onEnd, lowAt){
  clearInterval(S.timers[id]);
  const end = Date.now() + sec*1000;
  const tick = () => {
    const left = Math.round((end - Date.now())/1000), el = document.getElementById(id);
    if(el){ el.textContent = fmt(left); if(lowAt && left <= lowAt) el.classList.add('low'); }
    if(left <= 0){ clearInterval(S.timers[id]); onEnd && onEnd(); }
  };
  tick(); S.timers[id] = setInterval(tick, 500);
}

/* ---------- TTS ---------- */
let voices = [];
function loadVoices(){ try{ voices = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)); if(S.view==='listening' && !S.sess) render(); }catch(e){ voices = []; } }
try{ loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }catch(e){}
function pickVoices(){
  let list = voices.slice();
  const pref = list.filter(v => /es[-_]ES/i.test(v.lang));
  if(pref.length) list = pref.concat(list.filter(v => !pref.includes(v)));
  let main = list.find(v => v.name === settings.voice) || list[0] || null;
  const other = list.find(v => v !== main && v.lang === (main && main.lang)) || list.find(v => v !== main) || main;
  return [main, other];
}
function speakLines(lines, onEnd, onStart){
  if(!('speechSynthesis' in window)){ alert_('Trình duyệt này không hỗ trợ đọc giọng nói. Hãy bấm “Hiện văn bản” để đọc transcript.'); onEnd && onEnd(); return; }
  stopSpeak(); const token = S.listenToken; const [v1, v2] = pickVoices();
  let i = 0;
  const next = () => {
    if(token !== S.listenToken) return;
    if(i >= lines.length){ onEnd && onEnd(true); return; }
    const m = /^([AB]):\s*(.*)$/.exec(lines[i]); const spk = m ? m[1] : null; const text = m ? m[2] : lines[i]; i++;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'es-ES'; u.rate = settings.rate;
    const v = spk === 'B' ? v2 : v1; if(v){ u.voice = v; u.lang = v.lang; }
    if(spk === 'A') u.pitch = 1.05; if(spk === 'B') u.pitch = (v1 && v2 && v1 !== v2) ? 1 : 0.8;
    u.onend = () => setTimeout(next, 350); u.onerror = () => { if(token === S.listenToken) onEnd && onEnd(false); };
    speechSynthesis.speak(u);
  };
  onStart && onStart(); next();
}
function alert_(msg){
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = '<div><p>'+esc(msg)+'</p><div class="row"><span class="sp"></span><button class="btn">OK</button></div></div>';
  m.querySelector('button').onclick = () => m.remove(); document.body.appendChild(m);
}
function confirm_(msg, yes){
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = '<div><p>'+esc(msg)+'</p><div class="row"><span class="sp"></span><button class="btn ghost" data-n>Hủy</button><button class="btn" data-y>Đồng ý</button></div></div>';
  m.querySelector('[data-n]').onclick = () => m.remove(); m.querySelector('[data-y]').onclick = () => { m.remove(); yes(); };
  document.body.appendChild(m);
}

/* ---------- shell ---------- */
function renderShell(){
  $('#lv').innerHTML = LV.map(l => '<button data-lv="'+l+'" class="'+(l===S.lvl?'on':'')+'">'+l+'</button>').join('');
  $('#tabs').innerHTML = TABS.map(t => '<button data-v="'+t[0]+'" class="'+(t[0]===S.view?'on':'')+'">'+t[1]+'</button>').join('');
}
function go(view){
  clearTimers(); stopSpeak(); S.view = view; S.sess = null; if(view !== 'mock') S.mock = S.mock && S.mock.active ? S.mock : null;
  renderShell(); render(); window.scrollTo(0,0);
}
function render(){
  const m = $('#main'), v = S.view;
  if(S.sess){ return renderSess(); }
  ({home, reading: taskList, listening: taskList, writing: taskList, speaking: taskList, vocab, grammar, mock, progress, sources, culture, music, verbs, syllabus}[v])(m, v);
}

/* ---------- HOME ---------- */
function home(m){
  const d = L(), sp = d.spec;
  const rows = Object.keys(sp.skills).map(k => {
    const s = sp.skills[k];
    return '<tr><td><b>'+SKN[k]+'</b><br><span class="muted">'+SKES[k]+'</span></td><td>'+s.min+' phút'+(s.prep?'<br><span class="muted">+ '+s.prep+' phút chuẩn bị</span>':'')+'</td><td>'+s.tasks+(s.items?' tarea · '+s.items+' ítems':' tarea')+'</td><td>'+esc(s.note)+'</td></tr>';
  }).join('');
  const inv = ['reading','listening','writing','speaking'].map(k => '<div><small>'+SKN[k]+'</small><b>'+L()[k].length+' bài</b>'+(k==='reading'||k==='listening'?'<small>'+bankItems(k)+' câu hỏi</small>':'')+'</div>').join('');
  m.innerHTML =
  '<div class="hero"><h1>Luyện thi DELE '+S.lvl+' — Nghe · Nói · Đọc · Viết</h1><p>'+esc(sp.desc)+'</p>'+
  '<p class="row" style="margin-top:14px"><button class="btn" data-go="mock" style="background:var(--gold);color:var(--navy)">Bắt đầu thi thử</button><button class="btn ghost" data-go="reading">Luyện từng kỹ năng</button></p></div>'+
  '<div class="card"><h2>Cấu trúc đề '+sp.name+'</h2><table class="t"><tr><th>Kỹ năng</th><th>Thời gian</th><th>Số bài</th><th>Nội dung</th></tr>'+rows+'</table>'+
  '<p class="notice" style="margin-top:12px"><b>Cách tính điểm:</b> mỗi kỹ năng tối đa 25 điểm. <b>Nhóm 1</b> = Đọc + Viết; <b>Nhóm 2</b> = Nghe + Nói. Cần <b>≥ 30/50 điểm ở mỗi nhóm</b> (60%) để đạt “Apto”. Không bị trừ điểm khi chọn sai, nên đừng bỏ trống. Thông số lấy từ mô tả chính thức của Instituto Cervantes (đợt thi từ 2020); đối chiếu <i>Guía del examen</i> mới nhất ở tab “Tài liệu chính thức” trước khi đăng ký thi.</p></div>'+
  '<div class="card"><h3>Ngân hàng bài hiện có cho '+S.lvl+'</h3><div class="kpi">'+inv+'<div><small>Từ vựng</small><b>'+L().vocab.length+' thẻ</b></div><div><small>Ngữ pháp</small><b>'+L().grammar.length+' chủ điểm</b></div></div></div>'+
  strategyHtml()+planHtml();
}
function strategyHtml(){
  const T = {
    reading: ['Đọc câu hỏi trước, gạch từ khóa, rồi mới đọc văn bản.','Đáp án sai thường lặp lại từ trong văn bản nhưng sai ý. Hãy kiểm tra nghĩa, không chỉ khớp từ.','Không bị trừ điểm khi sai: luôn chọn một đáp án.','Dạng ghép: loại trừ trước các lựa chọn chắc chắn, và nhớ luôn có đáp án thừa.'],
    listening: ['Dùng thời gian trước khi nghe để đọc câu hỏi và đoán chủ đề.','Lần nghe 1: chọn đáp án. Lần nghe 2: kiểm tra và sửa.','Chú ý số, giờ, giá tiền và từ chuyển ý (pero, sin embargo, aunque).','Luyện với cả giọng Tây Ban Nha và Mỹ Latin (B2 có nhiều giọng).'],
    writing: ['Gạch đầu dòng đủ mọi ý đề yêu cầu trước khi viết; thiếu ý bị trừ điểm.','Đúng số từ, đúng thể loại (thư trang trọng/email bạn bè/bài ý kiến) và đúng ngôi xưng (tú/usted).','Cấu trúc: mở – thân – kết, dùng liên từ phù hợp cấp độ.','Dành 5 phút soát lỗi: dấu (tilde), ser/estar, giống–số, chia động từ.'],
    speaking: ['Dùng thời gian chuẩn bị để lập dàn ý ngắn, không viết cả bài.','Nói liên tục, dùng từ đệm (bueno, pues, a ver) thay vì im lặng.','Quên từ thì diễn đạt vòng (“una cosa para…”), đừng dừng lại.','Trả lời đủ mọi ý trong đề và phản hồi tự nhiên với giám khảo.']
  };
  return '<details class="card"><summary>Chiến lược làm bài từng kỹ năng</summary>'+Object.keys(T).map(k => '<h3>'+SKN[k]+'</h3><ul>'+T[k].map(x=>'<li>'+x+'</li>').join('')+'</ul>').join('')+'</details>';
}
function planHtml(){
  const week = [
    ['Tuần 1–2','Nền tảng: học 10 từ mới/ngày (tab Từ vựng), đọc 1 chủ điểm ngữ pháp/ngày, làm 1 bài Đọc + 1 bài Nghe không bấm giờ. Đọc kỹ phần giải thích sau mỗi lần nộp.'],
    ['Tuần 3–4','Tăng tốc: mỗi ngày 1 bài Nghe (nghe lần 1 làm bài, lần 2 kiểm tra), 3 bài Viết/tuần so sánh với bài mẫu, ghi âm 2 bài Nói/tuần và nhại theo mẫu (shadowing).'],
    ['Tuần 5','Thi thử từng kỹ năng có bấm giờ; ghi lại lỗi lặp lại (chia động từ, giới từ, ser/estar) và sửa.'],
    ['Tuần 6','Thi thử trọn Nhóm 1 và Nhóm 2 như ngày thi thật; ôn lại thẻ từ vựng đến hạn; làm thêm đề chính thức (Modelos de examen).']
  ];
  return '<details class="card"><summary>Lộ trình 6 tuần gợi ý (45–60 phút/ngày)</summary><table class="t">'+week.map(w=>'<tr><td><b>'+w[0]+'</b></td><td>'+w[1]+'</td></tr>').join('')+'</table></details>';
}

/* ---------- TASK LISTS ---------- */
function taskList(m, skill){
  const tasks = L()[skill], sp = L().spec.skills[skill];
  const done = {}; hist.filter(h => h.lvl === S.lvl && h.skill === skill && h.taskId).forEach(h => { done[h.taskId] = h; });
  let extra = '';
  if(skill === 'listening'){
    const opts = voices.map(v => '<option value="'+esc(v.name)+'"'+(v.name===settings.voice?' selected':'')+'>'+esc(v.name+' ('+v.lang+')')+'</option>').join('');
    extra = '<div class="card"><h3>Giọng đọc (TTS)</h3>'+(voices.length?'':'<p class="notice">Thiết bị chưa có giọng tiếng Tây Ban Nha. Bạn vẫn làm được bằng cách bấm “Hiện văn bản”, hoặc cài giọng es-ES trong cài đặt hệ điều hành.</p>')+
      '<div class="row"><select id="voiceSel" class="sel"><option value="">Tự chọn (ưu tiên es-ES)</option>'+opts+'</select><label>Tốc độ <input id="rateSel" type="range" min="0.6" max="1.1" step="0.05" value="'+settings.rate+'"> <span id="rateVal">'+settings.rate+'</span>×</label><button class="btn ghost small" data-act="testVoice">Thử giọng</button></div>'+
      '<p class="muted" style="margin:8px 0 0;font-size:.9rem">Âm thanh là giọng tổng hợp của trình duyệt, tốc độ có thể khác đề thật. Hãy luyện thêm với audio chính thức ở tab “Tài liệu chính thức”.</p></div>';
  }
  const info = skill === 'reading' || skill === 'listening' ? bankItems(skill)+' câu hỏi' : tasks.length+' bài';
  m.innerHTML = '<h2>'+SKN[skill]+' · '+SKES[skill]+' <span class="pill red">'+S.lvl+'</span></h2>'+
    '<p class="muted">Đề thật: '+sp.min+' phút · '+sp.tasks+' tarea'+(sp.items?' · '+sp.items+' ítems':'')+'. Ngân hàng này: '+info+'.</p>'+ extra +
    '<div class="grid">'+tasks.map((t,i) => {
      const d = done[t.id];
      return '<div class="card"><span class="pill">Bài '+(i+1)+'</span> '+(d?'<span class="pill ok">Gần nhất: '+pct(d.c,d.n)+'%</span>':'')+'<h3 style="margin-top:8px">'+esc(t.title)+'</h3>'+
        '<p class="muted" style="font-size:.92rem">'+(skill==='reading'||skill==='listening'?itemCount(skill,t)+' câu':skill==='writing'?esc(t.minW+'–'+t.maxW+' từ'):esc((t.prep?t.prep+' phút chuẩn bị · ':'')+t.time+' phút nói'))+'</p>'+
        '<button class="btn" data-act="start" data-skill="'+skill+'" data-id="'+t.id+'">Làm bài</button></div>';
    }).join('')+'</div>'+
    '<p><button class="btn" data-act="startAll" data-skill="'+skill+'">Tạo 1 đề ngẫu nhiên đúng cỡ đề thật (có đồng hồ)</button> <button class="btn ghost" data-act="nextTodo" data-skill="'+skill+'">Bài chưa làm tiếp theo</button></p>';
  const vs = $('#voiceSel'); if(vs) vs.onchange = () => { settings.voice = vs.value; store.set('settings', settings); };
  const rs = $('#rateSel'); if(rs) rs.oninput = () => { settings.rate = parseFloat(rs.value); $('#rateVal').textContent = settings.rate; store.set('settings', settings); };
}

/* ---------- exam-size subset ---------- */
function examSubset(skill){
  const all = L()[skill].slice(), sp = L().spec.skills[skill];
  for(let i = all.length-1; i > 0; i--){ const j = Math.floor(Math.random()*(i+1)); [all[i], all[j]] = [all[j], all[i]]; }
  const out = []; let n = 0;
  const byItems = skill === 'reading' || skill === 'listening';
  for(const t of all){
    if(byItems ? n >= sp.items : out.length >= sp.tasks) break;
    out.push(t); n += byItems ? itemCount(skill,t) : 1;
  }
  return out.length ? out : all.slice(0,1);
}

/* ---------- SESSION START ---------- */
function startSession(skill, tasks, opts){
  opts = opts || {};
  clearTimers(); stopSpeak();
  S.sess = {skill, tasks, ans:{}, done:false, plays:{}, scores:{}, opts};
  render(); window.scrollTo(0,0);
  if(opts.timed){
    const sp = L().spec.skills[skill]; let mins = sp.min;
    if(skill === 'reading' || skill === 'listening'){ const n = tasks.reduce((s,t)=>s+itemCount(skill,t),0); mins = Math.max(5, Math.round(sp.min * n / sp.items)); }
    if(skill === 'writing') mins = Math.max(10, Math.round(sp.min * tasks.length / sp.tasks));
    if(!(skill === 'listening' || skill === 'speaking')){
      S.sess.mins = mins; renderSess();
      runTimer('timer', mins*60, () => { if(S.sess && !S.sess.done){ if(skill==='reading'||skill==='listening'){ alert_('Hết giờ! Bài sẽ được nộp tự động.'); submitSess(); } else alert_('Hết giờ! Hãy hoàn tất câu đang viết và nộp bài.'); } }, 60);
    }
  }
}

/* ---------- SESSION RENDER ---------- */
function renderSess(){
  const s = S.sess, m = $('#main'), skill = s.skill, o = s.opts;
  const auto = skill === 'reading' || skill === 'listening';
  let h = '<div class="row" style="margin-bottom:10px"><button class="btn ghost small" data-act="back">← Thoát</button><h2 style="margin:0">'+SKN[skill]+' · '+S.lvl+(o.mockLabel?' · '+esc(o.mockLabel):'')+'</h2><span class="sp"></span>'+(s.mins && !s.done ? '<span class="timer" id="timer">'+fmt(s.mins*60)+'</span>':'')+'</div>';
  if(s.mins && !s.done){ const sp = L().spec.skills[skill]; h += '<p class="notice">Thời gian quy đổi theo số câu của bộ bài này: <b>'+s.mins+' phút</b> (đề thật: '+sp.min+' phút).</p>'; }
  if(auto) h += s.tasks.map((t,ti) => skill === 'reading' ? readingTask(t,ti) : listeningTask(t,ti)).join('');
  else if(skill === 'writing') h += s.tasks.map((t,ti) => writingTask(t,ti)).join('');
  else h += s.tasks.map((t,ti) => speakingTask(t,ti)).join('');
  if(auto){
    if(!s.done) h += '<p><button class="btn" data-act="submit">Nộp bài & chấm điểm</button></p>';
    else h += resultBox();
  } else {
    h += writtenFooter();
  }
  m.innerHTML = h;
  if(skill === 'writing') s.tasks.forEach((t,i) => updateWc(i));
  if(s.mins && !s.done && S.timers.timer === undefined) {}
}
function optHtml(key, o, k, done, ans, right){
  const sel = ans === k, isRight = right === k;
  return '<label class="opt'+(sel?' sel':'')+(done&&isRight?' right':'')+'"><input type="radio" name="'+key+'" value="'+k+'" data-key="'+key+'"'+(sel?' checked':'')+(done?' disabled':'')+'><span>'+'abcd'[k]+') '+esc(o)+'</span></label>';
}
function itemHtml(key, it, matchLetters, texts){
  const s = S.sess, done = s.done, ans = s.ans[key];
  let cls = '', body = '';
  if(matchLetters){
    body = '<div class="q">'+esc(it.q)+'</div><select class="sel" data-key="'+key+'" '+(done?'disabled':'')+'><option value="">—</option>'+matchLetters.map(l => '<option value="'+l+'"'+(ans===l?' selected':'')+'>'+l+'</option>').join('')+'</select>';
    if(done) cls = ans === it.a ? 'ok' : 'bad';
  } else {
    body = '<div class="q">'+esc(it.q)+'</div>'+it.o.map((o,k) => optHtml(key, o, k, done, ans, it.a)).join('');
    if(done) cls = ans === it.a ? 'ok' : 'bad';
  }
  if(done){
    const ok = ans === it.a;
    body += '<div class="why">'+(ok?'✓ Đúng. ':'✗ '+(matchLetters?'Đáp án đúng: <b>'+it.a+'</b>. ':'Đáp án đúng: <b>'+'abcd'[it.a]+') '+esc(it.o[it.a])+'</b>. ')+(ans===undefined||ans===''?'(Bạn chưa chọn.) ':''))+esc(it.why||'')+'</div>';
  }
  return '<div class="item '+cls+'">'+(it.t?'<div class="doc">'+esc(it.t)+'</div>':'')+body+'</div>';
}
function taskHead(t, ti){ return '<h3>'+esc(t.title)+'</h3><p class="muted" style="margin-top:-4px">'+esc(t.instr)+'</p>'; }
function readingTask(t, ti){
  let h = '<div class="card">'+taskHead(t,ti);
  if(t.text) h += '<div class="doc">'+esc(t.text)+'</div>';
  if(t.kind === 'match'){
    h += t.texts.map(x => '<div class="doc"><b>'+x.k+'.</b> '+esc(x.t)+'</div>').join('');
    const letters = t.texts.map(x=>x.k);
    h += t.items.map((it,i) => itemHtml(t.id+'|0|'+i, it, letters)).join('');
  } else {
    h += t.items.map((it,i) => itemHtml(t.id+'|0|'+i, it)).join('');
  }
  return h + '</div>';
}
function listeningTask(t, ti){
  const max = t.plays || 2, exam = S.sess.opts.timed;
  let h = '<div class="card">'+taskHead(t,ti);
  t.audios.forEach((a, ai) => {
    const pk = t.id+'|'+ai, used = S.sess.plays[pk] || 0;
    h += '<div class="audio"><div class="row"><b>'+esc(a.label)+'</b><button class="btn small" data-act="play" data-ti="'+ti+'" data-ai="'+ai+'">▶ Nghe</button><button class="btn ghost small" data-act="stopPlay">■ Dừng</button><span class="muted" id="pl_'+pk.replace('|','_')+'">Lượt nghe: '+used+(exam?'/'+max:' (luyện: không giới hạn)')+'</span><span class="sp"></span>'+
      ((!exam||S.sess.done)?'<button class="btn ghost small" data-act="tx" data-tx="tx_'+pk.replace('|','_')+'">Hiện văn bản</button>':'')+'</div>'+
      '<div class="tx'+(S.sess.done?' show':'')+'" id="tx_'+pk.replace('|','_')+'">'+esc(a.script.join('\n').replace(/(^|\n)[AB]:\s*/g,'$1— '))+'</div></div>';
    h += a.items.map((it,i) => itemHtml(t.id+'|'+ai+'|'+i, it)).join('');
  });
  return h + '</div>';
}
function gradeAuto(){
  const s = S.sess; let c = 0, n = 0, per = [];
  s.tasks.forEach(t => {
    let tc = 0, tn = 0;
    const lst = s.skill === 'reading' ? [{ai:0, items:t.items}] : t.audios.map((a,ai)=>({ai, items:a.items}));
    lst.forEach(x => x.items.forEach((it,i) => { tn++; if(s.ans[t.id+'|'+x.ai+'|'+i] === it.a) tc++; }));
    per.push({id:t.id, c:tc, n:tn}); c += tc; n += tn;
  });
  return {c, n, per};
}
function submitSess(){
  const s = S.sess; if(!s || s.done) return;
  const g = gradeAuto(); s.done = true; s.result = g; clearInterval(S.timers.timer); stopSpeak(); s.mins = 0;
  g.per.forEach(p => addHist({skill:s.skill, taskId:p.id, c:p.c, n:p.n, mock: !!s.opts.mockLabel}));
  renderSess(); window.scrollTo(0,0);
}
function resultBox(){
  const s = S.sess, g = s.result, p = pct(g.c, g.n), pts = (25*g.c/g.n).toFixed(1);
  let h = '<div class="card"><div class="row"><div><div class="big">'+g.c+' / '+g.n+'</div><span class="muted">'+p+'% · tương đương '+pts+'/25 điểm</span></div><span class="sp"></span><span class="pill '+(p>=60?'ok':'red')+'">'+(p>=60?'Đạt ngưỡng 60%':'Dưới ngưỡng 60%')+'</span></div><div class="bar'+(p>=60?' g':'')+'" style="margin-top:10px"><i style="width:'+p+'%"></i></div>'+
    '<p class="muted" style="margin-bottom:0">Xem phần giải thích dưới mỗi câu. Với câu sai, hãy tìm lại câu/đoạn trong văn bản chứng minh đáp án đúng.</p></div>';
  if(s.opts.mockNext) h += '<p><button class="btn" data-act="mocknext">'+(S.mock && S.mock.i < S.mock.skills.length-1 ? 'Tiếp tục → '+SKN[S.mock.skills[S.mock.i+1]] : 'Xem kết quả thi thử')+'</button></p>';
  else h += '<p><button class="btn ghost" data-act="back">← Quay lại danh sách</button></p>';
  return h;
}

/* ---------- WRITING ---------- */
const CONNECT = ['porque','pero','sin embargo','además','por eso','por lo tanto','aunque','no obstante','en primer lugar','por un lado','por otro lado','en conclusión','en definitiva','así que','de ahí que','si bien','dado que','puesto que','por ejemplo','también','primero','después','finalmente','al final','en mi opinión','a mi juicio','por consiguiente'];
function writingTask(t, ti){
  const s = S.sess, saved = store.get('draft_'+S.lvl+'_'+t.id, ''), done = s.scores[t.id] !== undefined, sub = s.ans['sub_'+t.id];
  let h = '<div class="card"><h3>'+esc(t.title)+'</h3><p>'+esc(t.instr)+'</p><div class="notice"><b>Checklist tự kiểm tra:</b><br>'+t.points.map((p,i) => '<label style="display:block"><input type="checkbox"> '+esc(p)+'</label>').join('')+'</div>'+
   '<p style="margin:10px 0 4px"><b>Cụm hữu ích:</b></p><div>'+t.phrases.map(p=>'<span class="chip">'+esc(p)+'</span>').join('')+'</div>'+
   '<p class="row" style="margin:10px 0 4px"><b>Bài làm</b> <span class="muted">('+t.minW+'–'+t.maxW+' từ)</span><span class="sp"></span><span class="wc" id="wc'+ti+'">0 từ</span></p>'+
   '<textarea id="ta'+ti+'" data-ti="'+ti+'" '+(sub?'readonly':'')+' placeholder="Escribe aquí…">'+esc(S.sess.ans['txt_'+t.id] !== undefined ? S.sess.ans['txt_'+t.id] : saved)+'</textarea>';
  if(!sub) h += '<p><button class="btn" data-act="wsubmit" data-ti="'+ti+'">Nộp bài & xem phân tích + bài mẫu</button></p>';
  else {
    h += analysisHtml(ti) + '<h3 style="margin-top:14px">Bài mẫu</h3><div class="doc">'+esc(t.model)+'</div><p><button class="btn ghost small" data-act="speakModel" data-skill="writing" data-ti="'+ti+'">🔊 Nghe bài mẫu</button></p>'+
      '<h3>Tự chấm theo tiêu chí DELE (0–3)</h3>'+rubricHtml('w'+ti, ['Cumplimiento de la tarea (đủ ý, đúng thể loại, đủ từ)','Coherencia y cohesión (mạch lạc, liên từ)','Corrección gramatical y ortográfica','Alcance y riqueza léxica (từ vựng, cấu trúc đa dạng)'], done ? s.scores[t.id] : null);
  }
  return h + '</div>';
}
function wordCount(txt){ return (txt.trim().match(/[\p{L}\p{N}'’-]+/gu) || []).length; }
function updateWc(ti){
  const t = S.sess.tasks[ti], ta = document.getElementById('ta'+ti); if(!ta) return;
  const n = wordCount(ta.value), el = document.getElementById('wc'+ti); if(!el) return;
  const okr = n >= t.minW && n <= Math.round(t.maxW*1.1);
  el.textContent = n+' từ'; el.className = 'wc '+(n===0?'':okr?'ok':'bad');
}
function analysisHtml(ti){
  const t = S.sess.tasks[ti], txt = S.sess.ans['txt_'+t.id] || '', n = wordCount(txt), low = txt.toLowerCase();
  const found = CONNECT.filter(c => new RegExp('(^|[^\\p{L}])'+c+'([^\\p{L}]|$)','u').test(low));
  const freq = {}; (low.match(/[\p{L}]{5,}/gu) || []).forEach(w => freq[w] = (freq[w]||0)+1);
  const rep = Object.entries(freq).filter(e => e[1] >= 4).sort((a,b)=>b[1]-a[1]).slice(0,4).map(e => e[0]+' ×'+e[1]);
  const sentences = (txt.match(/[^.!?\n]+[.!?]?/g) || []).filter(x => x.trim().length > 2).length;
  const hasTilde = /[áéíóúñ¿¡]/i.test(txt);
  return '<div class="card" style="background:var(--soft)"><b>Phân tích nhanh (tự động, chỉ mang tính tham khảo)</b><ul style="margin:6px 0 0">'+
   '<li>Số từ: <b>'+n+'</b> '+(n<t.minW?'<span style="color:var(--bad)">(thiếu '+(t.minW-n)+' từ)</span>':n>t.maxW*1.1?'<span style="color:var(--bad)">(quá dài)</span>':'<span style="color:var(--ok)">(đạt yêu cầu)</span>')+'</li>'+
   '<li>Số câu: '+sentences+'</li>'+
   '<li>Từ nối đã dùng ('+found.length+'): '+(found.length?esc(found.join(', ')):'<i>chưa có, hãy thêm liên từ</i>')+'</li>'+
   (rep.length?'<li>Từ lặp nhiều: '+esc(rep.join(', '))+' — thử dùng từ đồng nghĩa.</li>':'')+
   (!hasTilde && n>20?'<li style="color:var(--bad)">Không thấy dấu (á, é, ñ, ¿…): kiểm tra chính tả/dấu.</li>':'')+'</ul>'+
   '<p class="muted" style="margin:8px 0 0;font-size:.9rem">Công cụ này không thay thế người chấm. Hãy nhờ giáo viên hoặc người bản ngữ sửa bài, hoặc đối chiếu từng ý trong checklist.</p></div>';
}
function rubricHtml(pre, crit, saved){
  return '<div id="rub_'+pre+'">'+crit.map((c,i) => '<div class="rub"><span>'+esc(c)+'</span><span class="sc">'+[0,1,2,3].map(v => '<label><input type="radio" name="'+pre+'_'+i+'" value="'+v+'"'+(saved && saved.r && saved.r[i]===v?' checked':'')+'>'+v+'</label>').join('')+'</span></div>').join('')+
   '<p class="row"><button class="btn small" data-act="saveRub" data-pre="'+pre+'" data-n="'+crit.length+'">Lưu điểm tự chấm</button><span class="muted" id="rubmsg_'+pre+'">'+(saved?'Đã lưu: '+saved.sum+'/'+(crit.length*3):'0 = chưa đạt · 1 = yếu · 2 = đạt · 3 = tốt')+'</span></p></div>';
}
function writtenFooter(){
  const s = S.sess; const all = s.tasks.every(t => s.scores[t.id] !== undefined);
  if(s.opts.mockNext) return '<p><button class="btn" data-act="mocknext"'+(all?'':' disabled')+'>'+(S.mock && S.mock.i < S.mock.skills.length-1 ? 'Tiếp tục → '+SKN[S.mock.skills[S.mock.i+1]] : 'Xem kết quả thi thử')+'</button> '+(all?'':'<span class="muted">Cần nộp và lưu điểm tự chấm cho mọi bài.</span>')+'</p>';
  return '<p><button class="btn ghost" data-act="back">← Quay lại danh sách</button></p>';
}

/* ---------- SPEAKING ---------- */
function speakingTask(t, ti){
  const s = S.sess, done = s.scores[t.id] !== undefined, id = t.id;
  return '<div class="card"><h3>'+esc(t.title)+'</h3><div class="doc" style="font-family:inherit">'+esc(t.prompt)+'</div>'+
   '<p style="margin:8px 0 4px"><b>Cụm hữu ích:</b></p><div>'+t.phrases.map(p=>'<span class="chip">'+esc(p)+'</span>').join('')+'</div>'+
   '<div class="row" style="margin-top:12px">'+(t.prep?'<button class="btn ghost small" data-act="prep" data-ti="'+ti+'">⏱ Bắt đầu chuẩn bị ('+t.prep+' phút)</button> <span class="timer" id="prep_'+ti+'">'+fmt(t.prep*60)+'</span>':'')+
   '<button class="btn ghost small" data-act="speakTimer" data-ti="'+ti+'">⏱ Bắt đầu nói ('+t.time+' phút)</button> <span class="timer" id="talk_'+ti+'">'+fmt(t.time*60)+'</span>'+
   '<button class="btn small" data-act="rec" data-ti="'+ti+'" id="recbtn'+ti+'">● Ghi âm</button></div>'+
   '<div id="recmsg'+ti+'" class="muted" style="margin:6px 0"></div><div id="recaudio'+ti+'"></div>'+
   '<details style="margin-top:8px"><summary><b>Xem bài nói mẫu</b> (nên tự nói trước rồi mới xem)</summary><div class="doc">'+esc(t.model)+'</div>'+
   '<p><button class="btn ghost small" data-act="speakModel" data-skill="speaking" data-ti="'+ti+'">🔊 Nghe mẫu</button> <span class="muted">Nghe rồi nhại theo từng câu (shadowing) để cải thiện ngữ điệu.</span></p></details>'+
   '<h3 style="margin-top:12px">Tự chấm (0–3)</h3>'+rubricHtml('s'+ti, ['Phát âm và ngữ điệu','Ngữ pháp và từ vựng','Trôi chảy và mạch lạc','Hoàn thành nhiệm vụ / tương tác'], done ? s.scores[id] : null)+'</div>';
}
let recs = {};
async function startRec(ti){
  const msg = document.getElementById('recmsg'+ti), btn = document.getElementById('recbtn'+ti);
  if(recs[ti] && recs[ti].mr && recs[ti].mr.state === 'recording'){ recs[ti].mr.stop(); return; }
  try{
    if(!navigator.mediaDevices || !window.MediaRecorder) throw new Error('unsupported');
    const stream = await navigator.mediaDevices.getUserMedia({audio:true});
    const mr = new MediaRecorder(stream), chunks = [];
    mr.ondataavailable = e => chunks.push(e.data);
    mr.onstop = () => {
      stream.getTracks().forEach(tr => tr.stop());
      const url = URL.createObjectURL(new Blob(chunks, {type: mr.mimeType || 'audio/webm'}));
      document.getElementById('recaudio'+ti).innerHTML = '<audio controls src="'+url+'" style="width:100%"></audio>';
      btn.textContent = '● Ghi âm lại'; msg.textContent = 'Nghe lại bài của bạn và so với bài mẫu.';
    };
    recs[ti] = {mr}; mr.start(); btn.textContent = '■ Dừng ghi'; msg.textContent = 'Đang ghi âm…';
  }catch(e){
    msg.innerHTML = '<span class="notice" style="display:block">Trình duyệt chặn micro trong khung này. Bạn vẫn có thể tự nói và ghi bằng ứng dụng ghi âm trên điện thoại, rồi nghe lại và tự chấm.</span>';
  }
}

/* ---------- VOCAB (SRS) ---------- */
const INTERVALS = [0, 1, 3, 7, 14, 30];
function vocab(m){
  const deck = L().vocab.map(v => ({es:v[0], vi:v[1], ex:v[2], key:S.lvl+':'+v[0]}));
  const today = Math.floor(Date.now()/86400000);
  const st = deck.map(c => srs[c.key]);
  const nNew = st.filter(x => !x).length, nLearn = st.filter(x => x && x.box < 4).length, nDone = st.filter(x => x && x.box >= 4).length;
  const queue = deck.filter(c => { const x = srs[c.key]; return !x || x.due <= today; });
  S.fc = S.fc && S.fc.lvl === S.lvl ? S.fc : {lvl:S.lvl, q: queue.slice(0, 20), shown:false};
  const cur = S.fc.q[0];
  let h = '<h2>Từ vựng · '+S.lvl+'</h2><div class="kpi"><div><small>Chưa học</small><b>'+nNew+'</b></div><div><small>Đang học</small><b>'+nLearn+'</b></div><div><small>Đã thuộc</small><b>'+nDone+'</b></div><div><small>Đến hạn hôm nay</small><b>'+queue.length+'</b></div></div><div style="height:12px"></div>';
  if(!cur){
    h += '<div class="card flash"><div class="es">🎉 Xong lượt ôn hôm nay</div><p class="muted">Thẻ “Nhớ” sẽ quay lại theo lịch 1 → 3 → 7 → 14 → 30 ngày.</p><div><button class="btn" data-act="fcreset">Ôn thêm 20 thẻ</button></div></div>';
  } else {
    h += '<div class="card flash"><div class="es">'+esc(cur.es)+'</div><div><button class="btn ghost small" data-act="fcspeak">🔊 Nghe</button></div>'+
      (S.fc.shown ? '<div class="vi">'+esc(cur.vi)+'</div><div class="muted"><i>'+esc(cur.ex)+'</i></div><div class="row" style="justify-content:center;margin-top:10px"><button class="btn ghost" data-act="fcno">Chưa nhớ</button><button class="btn" data-act="fcyes">Nhớ</button></div>' : '<div style="margin-top:12px"><button class="btn" data-act="fcshow">Hiện nghĩa</button></div>')+
      '<div class="muted" style="font-size:.85rem">Còn '+S.fc.q.length+' thẻ trong lượt này</div></div>';
  }
  h += '<details class="card"><summary>Xem toàn bộ danh sách ('+deck.length+' từ)</summary><table class="t">'+deck.map(c => '<tr><td><b>'+esc(c.es)+'</b></td><td>'+esc(c.vi)+'</td><td class="muted"><i>'+esc(c.ex)+'</i></td></tr>').join('')+'</table></details>';
  m.innerHTML = h;
}
function fcAnswer(ok){
  const cur = S.fc.q.shift(); const today = Math.floor(Date.now()/86400000); const x = srs[cur.key] || {box:0, due:today};
  if(ok){ x.box = Math.min(5, x.box+1); x.due = today + INTERVALS[x.box]; } else { x.box = 0; x.due = today; S.fc.q.push(cur); }
  srs[cur.key] = x; store.set('srs', srs); S.fc.shown = false; render();
}

/* ---------- GRAMMAR ---------- */
function grammar(m){
  m.innerHTML = '<h2>Ngữ pháp trọng tâm · '+S.lvl+'</h2><p class="muted">Đọc giải thích rồi làm bài tập nhỏ bên dưới; kết quả được tính vào tiến độ.</p>'+
   L().grammar.map((g,gi) => '<details class="card"><summary>'+esc(g.title)+'</summary><div>'+g.body+'</div>'+
     g.quiz.map((it,qi) => '<div class="item" data-g="'+gi+'|'+qi+'"><div class="q">'+esc(it.q)+'</div>'+it.o.map((o,k) => '<label class="opt"><input type="radio" name="g'+gi+'_'+qi+'" data-act="gq" data-g="'+gi+'" data-q="'+qi+'" value="'+k+'"><span>'+'abc'[k]+') '+esc(o)+'</span></label>').join('')+'<div class="why" style="display:none"></div></div>').join('')+'</details>').join('');
}

/* ---------- MOCK ---------- */
function mock(m){
  const sp = L().spec.skills;
  const gline = (arr) => arr.map(k => SKN[k]+' '+sp[k].min+"'").join(' → ');
  m.innerHTML = '<h2>Thi thử · '+S.lvl+'</h2><p class="muted">Mô phỏng điều kiện thi: có đồng hồ, nghe tối đa 2 lần, không xem đáp án cho đến khi nộp bài. Thời gian của phần Đọc/Viết được quy đổi theo lượng câu của bộ bài.</p>'+
   '<div class="grid">'+
   '<div class="card"><h3>Nhóm 1</h3><p class="muted">'+gline(GROUPS[0])+'</p><button class="btn" data-act="mockstart" data-sk="reading,writing">Bắt đầu Nhóm 1</button></div>'+
   '<div class="card"><h3>Nhóm 2</h3><p class="muted">'+gline(GROUPS[1])+'</p><button class="btn" data-act="mockstart" data-sk="listening,speaking">Bắt đầu Nhóm 2</button></div>'+
   '<div class="card"><h3>Toàn bộ 4 kỹ năng</h3><p class="muted">Đọc → Viết → Nghe → Nói</p><button class="btn" data-act="mockstart" data-sk="reading,writing,listening,speaking">Thi trọn bộ</button></div></div>'+
   '<h3>Hoặc thi riêng một kỹ năng</h3><div class="row">'+['reading','listening','writing','speaking'].map(k => '<button class="btn ghost" data-act="mockstart" data-sk="'+k+'">'+SKN[k]+'</button>').join('')+'</div>';
}
function mockRunSkill(){
  const mk = S.mock, skill = mk.skills[mk.i];
  startSession(skill, examSubset(skill), {timed:true, mockLabel:'Thi thử ('+(mk.i+1)+'/'+mk.skills.length+')', mockNext:true});
}
function skillPct(){
  const s = S.sess;
  if(s.skill === 'reading' || s.skill === 'listening') return pct(s.result.c, s.result.n);
  const arr = s.tasks.map(t => s.scores[t.id] ? s.scores[t.id].sum/12 : 0); return Math.round(100*arr.reduce((a,b)=>a+b,0)/arr.length);
}
function mockNext(){
  const mk = S.mock; mk.res[mk.skills[mk.i]] = skillPct(); mk.i++;
  if(mk.i < mk.skills.length){ mockRunSkill(); return; }
  mk.active = false; S.sess = null; clearTimers(); stopSpeak();
  const res = mk.res; let h = '<h2>Kết quả thi thử · '+S.lvl+'</h2><div class="card"><table class="t"><tr><th>Kỹ năng</th><th>Tỉ lệ</th><th>Điểm /25</th></tr>'+
    Object.keys(res).map(k => '<tr><td>'+SKN[k]+'</td><td>'+res[k]+'%</td><td>'+(res[k]*25/100).toFixed(1)+'</td></tr>').join('')+'</table></div>';
  GROUPS.forEach((g,gi) => {
    if(g.every(k => k in res)){
      const sum = g.reduce((a,k)=>a+res[k]*25/100,0);
      h += '<div class="card"><div class="row"><div><b>Nhóm '+(gi+1)+' ('+g.map(k=>SKN[k]).join(' + ')+')</b><div class="big">'+sum.toFixed(1)+' / 50</div></div><span class="sp"></span><span class="pill '+(sum>=30?'ok':'red')+'">'+(sum>=30?'APTO (≥30)':'NO APTO (<30)')+'</span></div></div>';
    }
  });
  h += '<p class="notice">Điểm Viết/Nói do bạn tự chấm nên có thể lệch so với giám khảo. Hãy nhờ giáo viên chấm ít nhất vài bài Viết/Nói để hiệu chỉnh.</p><p><button class="btn" data-go="progress">Xem tiến độ</button> <button class="btn ghost" data-go="mock">Thi lại</button></p>';
  $('#main').innerHTML = h; window.scrollTo(0,0);
  S.mock = null;
}

/* ---------- PROGRESS ---------- */
function progress(m){
  const hs = hist.filter(h => h.lvl === S.lvl), kinds = ['reading','listening','writing','speaking','grammar','verbs'], lab = k => k==='grammar'?'Ngữ pháp':k==='verbs'?'Chia động từ':SKN[k];
  const bars = kinds.map(k => {
    const a = hs.filter(h => h.skill === k); const c = a.reduce((s,h)=>s+h.c,0), n = a.reduce((s,h)=>s+h.n,0);
    const last = a.slice(-5), lc = last.reduce((s,h)=>s+h.c,0), ln = last.reduce((s,h)=>s+h.n,0);
    return '<tr><td><b>'+lab(k)+'</b></td><td style="width:45%"><div class="bar'+(pct(lc,ln)>=60?' g':'')+'"><i style="width:'+pct(lc,ln)+'%"></i></div></td><td>'+(ln?pct(lc,ln)+'%':'—')+'</td><td class="muted">'+a.length+' lượt</td></tr>';
  }).join('');
  const days = new Set(hist.map(h => new Date(h.t).toDateString())); Object.values(srs).forEach(x => {});
  const nWords = Object.keys(srs).filter(k => k.startsWith(S.lvl+':') && srs[k].box >= 4).length;
  const recent = hs.slice(-8).reverse().map(h => '<tr><td>'+new Date(h.t).toLocaleDateString('vi-VN')+'</td><td>'+lab(h.skill)+'</td><td>'+esc(h.taskId||'')+'</td><td>'+h.c+'/'+h.n+(h.mock?' · thi thử':'')+'</td></tr>').join('');
  const g = (arr) => { const v = arr.map(k => { const a = hs.filter(h=>h.skill===k).slice(-3); const n = a.reduce((s,h)=>s+h.n,0); return n ? a.reduce((s,h)=>s+h.c,0)/n : null; }); return v.every(x => x !== null) ? (v.reduce((a,b)=>a+b,0)/2*50).toFixed(1) : null; };
  const g1 = g(GROUPS[0]), g2 = g(GROUPS[1]);
  m.innerHTML = '<h2>Tiến độ · '+S.lvl+'</h2><div class="kpi"><div><small>Lượt làm bài</small><b>'+hs.length+'</b></div><div><small>Ngày đã học (tổng)</small><b>'+days.size+'</b></div><div><small>Từ đã thuộc</small><b>'+nWords+'/'+L().vocab.length+'</b></div></div><div style="height:12px"></div>'+
   '<div class="card"><h3>Kết quả 5 lượt gần nhất theo kỹ năng</h3><table class="t">'+bars+'</table></div>'+
   '<div class="card"><h3>Ước lượng theo nhóm (3 lượt gần nhất)</h3><div class="grid"><div><b>Nhóm 1 (Đọc + Viết)</b><div class="big">'+(g1?g1+'/50':'—')+'</div>'+(g1?'<span class="pill '+(g1>=30?'ok':'red')+'">'+(g1>=30?'Đang ở mức đạt':'Cần cải thiện')+'</span>':'<span class="muted">Cần có kết quả Đọc và Viết</span>')+'</div><div><b>Nhóm 2 (Nghe + Nói)</b><div class="big">'+(g2?g2+'/50':'—')+'</div>'+(g2?'<span class="pill '+(g2>=30?'ok':'red')+'">'+(g2>=30?'Đang ở mức đạt':'Cần cải thiện')+'</span>':'<span class="muted">Cần có kết quả Nghe và Nói</span>')+'</div></div><p class="muted" style="margin-bottom:0">Ngưỡng đạt: 30/50 mỗi nhóm. Đây chỉ là ước lượng từ bài luyện, không dự đoán chính xác kết quả thi.</p></div>'+
   '<div class="card"><h3>Lịch sử gần đây</h3>'+(recent?'<table class="t"><tr><th>Ngày</th><th>Kỹ năng</th><th>Bài</th><th>Kết quả</th></tr>'+recent+'</table>':'<p class="muted">Chưa có dữ liệu. Hãy làm bài đầu tiên!</p>')+'</div>'+
   '<p><button class="btn ghost small" data-act="reset">Xóa toàn bộ tiến độ</button></p>';
}

/* ---------- SOURCES ---------- */
function sources(m){
  m.innerHTML = '<h2>Tài liệu chính thức & cách dùng</h2>'+
   '<div class="card"><p>Bài luyện trong app được soạn theo cấu trúc DELE nhưng <b>không phải đề thật</b>. Để sát đề nhất, hãy kết hợp với tài liệu miễn phí của Instituto Cervantes: <i>Guía del examen</i> (cấu trúc, tiêu chí chấm), <i>Modelos de examen</i> (đề mẫu có audio) và các mẫu bài viết/nói đã chấm.</p><ul>'+
   '<li><a href="https://examenes.cervantes.es" target="_blank" rel="noopener">examenes.cervantes.es</a> — cổng thi DELE chính thức (đề mẫu, hướng dẫn, đăng ký)</li>'+
   '<li><a href="https://examenes.cervantes.es/sites/default/files/DELE_A2_v2020_Guia_de_examen.pdf" target="_blank" rel="noopener">Guía del examen DELE A2 (PDF)</a></li>'+
   '<li><a href="https://agenda.cervantes.es/sites/default/files/guia_examen_dele_b1_1.pdf" target="_blank" rel="noopener">Guía del examen DELE B1 (PDF)</a></li>'+
   '<li><a href="https://agenda.cervantes.es/sites/default/files/guia_examen_dele_b2_0.pdf" target="_blank" rel="noopener">Guía del examen DELE B2 (PDF)</a></li>'+
   '<li><a href="https://examenes.cervantes.es/sites/default/files/Guia_examen_dele_c1_2024.pdf" target="_blank" rel="noopener">Guía del examen DELE C1 (PDF)</a></li></ul>'+
   '<p class="muted">Một số liên kết của Instituto Cervantes có thể chuyển hướng hoặc đổi địa chỉ; nếu không mở được, hãy vào trang chủ và tìm “DELE › Preparar el examen”.</p></div>'+
   '<div class="card"><h3>Gợi ý phương pháp</h3><ul><li>Mỗi tuần: ít nhất 2 bài Đọc, 2 bài Nghe, 2 bài Viết, 2 bài Nói và ôn thẻ từ vựng hằng ngày.</li><li>Sau khi nộp bài, đọc giải thích của câu sai và ghi lại 3 lỗi/từ mới vào sổ tay.</li><li>Cứ 2 tuần làm một lần thi thử Nhóm 1 và Nhóm 2 để theo dõi tiến bộ.</li><li>Tìm người bản ngữ hoặc giáo viên chấm bài Viết/Nói; tự chấm dễ cho điểm quá cao.</li></ul></div>';
}

/* ---------- CULTURE ---------- */
function culture(m){
  const CS = window.CULTURE || [], cats = window.CULTURE_CATS || {}, f = S.cf || 'all', read = store.get('cread', {});
  const list = CS.filter(c => (f === 'all' || c.cat === f));
  const nRead = CS.filter(c => read[c.id]).length;
  m.innerHTML = '<h2>Khám phá thế giới nói tiếng Tây Ban Nha</h2><p class="muted">'+CS.length+' bài đọc ngắn về phong tục, món ăn, truyện lạ và điều hay ho. Đã đọc '+nRead+'/'+CS.length+'. Có bản tóm tắt tiếng Việt và từ vựng; bấm “Nghe” để TTS đọc.</p>'+
    '<div class="row" style="margin-bottom:12px"><button class="btn small '+(f==='all'?'':'ghost')+'" data-act="cfilter" data-f="all">Tất cả</button>'+Object.keys(cats).map(k => '<button class="btn small '+(f===k?'':'ghost')+'" data-act="cfilter" data-f="'+k+'">'+cats[k]+'</button>').join('')+'</div>'+
    list.map(c => '<div class="card"><span class="pill">'+esc(cats[c.cat])+'</span> <span class="pill">'+esc(c.country)+'</span> <span class="pill red">'+esc(c.lv)+'</span>'+(read[c.id]?' <span class="pill ok">Đã đọc</span>':'')+
      '<h3 style="margin-top:8px">'+esc(c.title)+'</h3><p>'+esc(c.es)+'</p>'+
      '<details><summary>Tóm tắt tiếng Việt & từ vựng</summary><p class="muted">'+esc(c.vi)+'</p><ul>'+c.words.map(w => '<li><b>'+esc(w[0])+'</b> — '+esc(w[1])+'</li>').join('')+'</ul></details>'+
      '<div class="row" style="margin-top:8px"><button class="btn small ghost" data-act="cspeak" data-id="'+c.id+'">▶ Nghe</button><button class="btn small ghost" data-act="cstop">■ Dừng</button><span class="sp"></span><button class="btn small '+(read[c.id]?'ghost':'')+'" data-act="cread" data-id="'+c.id+'">'+(read[c.id]?'Bỏ đánh dấu':'Đánh dấu đã đọc')+'</button></div></div>').join('');
}

/* ---------- MUSIC ---------- */
function music(m){
  const MS = window.MUSIC || [], f = S.mf || 'all';
  const list = MS.filter(a => f === 'all' || (f === 'fav' && a.fav));
  const q = x => encodeURIComponent(x);
  m.innerHTML = '<h2>Nhạc pop tiếng Tây Ban Nha</h2><p class="notice">Vì lý do bản quyền, app <b>không chép lời bài hát</b>. Mỗi nghệ sĩ có tiểu sử, bài tiêu biểu, từ vựng và liên kết mở lời/nghe nhạc trên trang hợp pháp (Genius, YouTube, Spotify).</p>'+
    '<div class="row" style="margin-bottom:12px"><button class="btn small '+(f==='all'?'':'ghost')+'" data-act="mfilter" data-f="all">Tất cả ('+MS.length+')</button><button class="btn small '+(f==='fav'?'':'ghost')+'" data-act="mfilter" data-f="fav">★ Bạn thích</button></div>'+
    list.map(a => '<div class="card"><h3>'+(a.fav?'★ ':'')+esc(a.name)+' <span class="pill">'+esc(a.country)+'</span></h3><p class="muted">'+esc(a.genre)+'</p><p>'+esc(a.bio)+'</p>'+
      '<h4>Bài tiêu biểu</h4><ul>'+a.songs.map(s => '<li><b>'+esc(s.t)+'</b>'+(s.note?' — '+esc(s.note):'')+' · <a target="_blank" rel="noopener" href="https://genius.com/search?q='+q(a.name+' '+s.t)+'">lời</a> · <a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query='+q(a.name+' '+s.t)+'">YouTube</a> · <a target="_blank" rel="noopener" href="https://open.spotify.com/search/'+q(a.name+' '+s.t)+'">Spotify</a></li>').join('')+'</ul>'+
      '<h4>Cách học</h4><p>'+esc(a.tips)+'</p>'+
      (a.vocab.length?'<h4>Từ vựng gợi ý</h4><p>'+a.vocab.map(w => '<span class="pill">'+esc(w[0])+' = '+esc(w[1])+'</span>').join(' ')+'</p>':'')+'</div>').join('');
}


/* ---------- VERBS ---------- */
function verbs(m){
  const V = window.VERBS || [], TLV = window.VERB_TLV, TL = window.VERB_TL, P = window.VERB_PERS;
  const q = (S.vq || '').toLowerCase(), mode = S.vmode || 'table';
  const allowed = TLV[S.lvl];
  const lvOrder = LV.indexOf(S.lvl);
  const list = V.filter(v => LV.indexOf(v.lv) <= lvOrder && (!q || v.inf.indexOf(q) >= 0 || v.vi.toLowerCase().indexOf(q) >= 0));
  let h = '<h2>Chia động từ · '+S.lvl+'</h2><p class="muted">'+V.filter(v => LV.indexOf(v.lv) <= lvOrder).length+' động từ thông dụng (đều + bất quy tắc) được chia bằng thuật toán, đã đối chiếu với bảng chia chuẩn. Thì hiển thị theo level: '+allowed.map(t => TL[t]).join(', ')+'.</p>'+
   '<div class="row" style="margin-bottom:10px"><button class="btn small '+(mode==='table'?'':'ghost')+'" data-act="vmode" data-m="table">Bảng chia</button><button class="btn small '+(mode==='drill'?'':'ghost')+'" data-act="vmode" data-m="drill">Luyện chia</button></div>';
  if(mode === 'drill'){
    if(!S.vd) S.vd = newDrill();
    const d = S.vd;
    h += '<div class="card"><p class="muted">Điểm: '+d.ok+' / '+d.n+'</p><h3>'+esc(d.v.inf)+' <span class="muted">('+esc(d.v.vi)+')</span></h3><p><b>'+esc(TL[d.t])+'</b> · ngôi <b>'+esc(P[d.p])+'</b></p>'+
      '<input id="vans" class="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ dạng chia (có dấu)" '+(d.res?'disabled':'')+' value="'+esc(d.val||'')+'">'+
      '<div class="row" style="margin-top:8px">'+(d.res ? '<button class="btn" data-act="vnext">Câu tiếp</button>' : '<button class="btn" data-act="vcheck">Kiểm tra</button><button class="btn ghost" data-act="vskip">Bỏ qua</button>')+'</div>'+
      (d.res ? '<p class="'+(d.res.c?'ok':'bad')+'" style="margin-top:8px">'+d.res.msg+'</p>'+(d.v.ex?'<p class="muted">Ví dụ: <i>'+esc(d.v.ex)+'</i></p>':'') : '')+'</div>';
  } else {
    h += '<input id="vq" class="inp" placeholder="Tìm động từ (tiếng Tây Ban Nha hoặc nghĩa)…" value="'+esc(S.vq||'')+'" style="margin-bottom:10px">';
    h += list.map(v => { const c = window.conjugate(v);
      return '<details class="card"><summary><b>'+esc(v.inf)+'</b> — '+esc(v.vi)+' <span class="pill">'+esc(v.lv)+'</span></summary>'+
        '<p class="muted">Gerundio: <b>'+esc(c.gerundio[0])+'</b> · Participio: <b>'+esc(c.participio[0])+'</b> · Imperativo tú: <b>'+esc(c.imperativo[0])+'</b></p>'+
        '<div style="overflow:auto"><table class="t"><tr><th>Ngôi</th>'+allowed.map(t => '<th>'+esc(TL[t])+'</th>').join('')+'</tr>'+
        P.map((p,i) => '<tr><td>'+esc(p)+'</td>'+allowed.map(t => '<td>'+esc(c[t][i])+'</td>').join('')+'</tr>').join('')+'</table></div>'+
        (v.ex?'<p><i>'+esc(v.ex)+'</i></p>':'')+'</details>'; }).join('') || '<p class="muted">Không tìm thấy.</p>';
  }
  m.innerHTML = h;
  const qi = $('#vq'); if(qi){ qi.addEventListener('input', () => { S.vq = qi.value; const pos = qi.selectionStart; verbs(m); const n = $('#vq'); n.focus(); n.setSelectionRange(pos,pos); }); }
  const va = $('#vans'); if(va && !S.vd.res){ va.focus(); va.addEventListener('keydown', e => { if(e.key === 'Enter') verbCheck(); }); }
}
function newDrill(prev){
  const V = (window.VERBS||[]).filter(v => LV.indexOf(v.lv) <= LV.indexOf(S.lvl)), tl = window.VERB_TLV[S.lvl];
  const v = V[Math.floor(Math.random()*V.length)], t = tl[Math.floor(Math.random()*tl.length)], p = Math.floor(Math.random()*6);
  return {v, t, p, ok: prev ? prev.ok : 0, n: prev ? prev.n : 0, res: null, val: ''};
}
function verbCheck(){
  const d = S.vd, inp = $('#vans'); if(!d || d.res) return;
  const ans = (inp ? inp.value : '').trim().toLowerCase(), right = window.conjugate(d.v)[d.t][d.p].toLowerCase();
  const strip = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  d.val = ans; d.n++;
  if(ans === right){ d.ok++; d.res = {c:true, msg:'✔ Đúng: '+esc(right)}; }
  else if(ans && strip(ans) === strip(right)){ d.res = {c:false, msg:'Gần đúng — thiếu/sai dấu. Đáp án: <b>'+esc(right)+'</b>'}; }
  else d.res = {c:false, msg:'✘ Đáp án: <b>'+esc(right)+'</b>'};
  addHist({skill:'verbs', c: d.res.c ? 1 : 0, n: 1, taskId: 'verb_'+d.v.inf+'_'+d.t});
  verbs($('#main'));
}

/* ---------- SYLLABUS ---------- */
function syllabus(m){
  const SY = (window.SYLLABUS || {})[S.lvl] || [];
  const tabName = {grammar:'Ngữ pháp', vocab:'Từ vựng', verbs:'Chia động từ', speaking:'Nói', writing:'Viết', reading:'Đọc', listening:'Nghe'};
  m.innerHTML = '<h2>Giáo trình theo chủ đề · '+S.lvl+'</h2><p class="muted">Bản đồ nội dung theo tiến trình của các giáo trình ELE phổ biến (A2, B1…): mỗi chủ đề kèm chức năng giao tiếp và ngữ pháp cần nắm, cùng nút nhảy tới phần luyện tương ứng trong app. Đây là bản tóm tắt tự soạn, không sao chép sách.</p>'+
    SY.map((u,i) => '<div class="card"><h3>'+(i+1)+'. '+esc(u.t)+'</h3><p><b>Chức năng:</b> '+esc(u.fn)+'</p><p><b>Ngữ pháp:</b> '+esc(u.gr)+'</p><button class="btn small ghost" data-go="'+u.go+'">Luyện: '+esc(tabName[u.go]||u.go)+'</button></div>').join('');
}

/* ---------- EVENTS ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-lv],[data-v],[data-go],[data-act]'); if(!t) return;
  if(t.dataset.lv){ S.lvl = t.dataset.lv; store.set('lvl', S.lvl); S.fc = null; S.mock = null; go(S.view); return; }
  if(t.dataset.v){ S.mock = null; go(t.dataset.v); return; }
  if(t.dataset.go){ go(t.dataset.go); return; }
  const a = t.dataset.act, s = S.sess;
  if(a === 'start'){ const task = L()[t.dataset.skill].find(x => x.id === t.dataset.id); startSession(t.dataset.skill, [task], {timed:false}); }
  else if(a === 'startAll'){ startSession(t.dataset.skill, examSubset(t.dataset.skill), {timed:true}); }
  else if(a === 'nextTodo'){ const sk = t.dataset.skill, doneIds = new Set(hist.filter(h => h.lvl === S.lvl && h.skill === sk && h.taskId).map(h => h.taskId)); const task = L()[sk].find(x => !doneIds.has(x.id)); if(!task){ alert_('Bạn đã làm hết các bài ở mục này. Hãy tạo đề ngẫu nhiên để làm lại!'); } else startSession(sk, [task], {timed:false}); }
  else if(a === 'cread'){ const id = t.dataset.id, r = store.get('cread', {}); r[id] = !r[id]; store.set('cread', r); const y = window.scrollY; culture($('#main')); window.scrollTo(0,y); }
  else if(a === 'vmode'){ S.vmode = t.dataset.m; S.vd = null; verbs($('#main')); }
  else if(a === 'vcheck'){ verbCheck(); }
  else if(a === 'vskip'){ S.vd.n++; S.vd.res = {c:false, msg:'Đáp án: <b>'+esc(window.conjugate(S.vd.v)[S.vd.t][S.vd.p])+'</b>'}; verbs($('#main')); }
  else if(a === 'vnext'){ S.vd = newDrill(S.vd); verbs($('#main')); }
  else if(a === 'cfilter'){ S.cf = t.dataset.f; culture($('#main')); }
  else if(a === 'cspeak'){ const c = window.CULTURE.find(x => x.id === t.dataset.id); if(c) speakLines([c.es]); }
  else if(a === 'cstop'){ stopSpeak(); }
  else if(a === 'mfilter'){ S.mf = t.dataset.f; music($('#main')); }
  else if(a === 'back'){ const sk = s ? s.skill : S.view; S.mock = null; go(sk); }
  else if(a === 'submit'){ submitSess(); }
  else if(a === 'testVoice'){ speakLines(['Hola, buenos días. ¿Qué tal estás? Hoy vamos a practicar español.']); }
  else if(a === 'play'){
    const ti = +t.dataset.ti, ai = +t.dataset.ai, task = s.tasks[ti], pk = task.id+'|'+ai, max = task.plays || 2;
    if(s.opts.timed && !s.done && (s.plays[pk]||0) >= max){ alert_('Bạn đã dùng hết '+max+' lượt nghe cho audio này (như đề thi thật).'); return; }
    speakLines(task.audios[ai].script, null, () => { s.plays[pk] = (s.plays[pk]||0)+1; const el = document.getElementById('pl_'+pk.replace('|','_')); if(el) el.textContent = 'Lượt nghe: '+s.plays[pk]+(s.opts.timed?'/'+max:' (luyện: không giới hạn)'); });
  }
  else if(a === 'stopPlay'){ stopSpeak(); }
  else if(a === 'tx'){ const el = document.getElementById(t.dataset.tx); if(el) el.classList.toggle('show'); }
  else if(a === 'wsubmit'){
    const ti = +t.dataset.ti, task = s.tasks[ti], ta = document.getElementById('ta'+ti);
    s.ans['txt_'+task.id] = ta.value; store.set('draft_'+S.lvl+'_'+task.id, ta.value); s.ans['sub_'+task.id] = true; keepScroll(() => renderSess());
  }
  else if(a === 'speakModel'){ const task = s.tasks[+t.dataset.ti]; speakLines(task.model.split('\n').map(x => x.replace(/^—\s*/,'')).filter(Boolean)); }
  else if(a === 'prep'){ const ti = +t.dataset.ti; runTimer('prep_'+ti, s.tasks[ti].prep*60, () => alert_('Hết giờ chuẩn bị. Bắt đầu nói!'), 10); }
  else if(a === 'speakTimer'){ const ti = +t.dataset.ti; runTimer('talk_'+ti, s.tasks[ti].time*60, () => alert_('Hết thời gian nói.'), 15); }
  else if(a === 'rec'){ startRec(+t.dataset.ti); }
  else if(a === 'saveRub'){
    const pre = t.dataset.pre, n = +t.dataset.n, vals = [];
    for(let i=0;i<n;i++){ const r = document.querySelector('input[name="'+pre+'_'+i+'"]:checked'); if(!r){ alert_('Hãy chấm đủ '+n+' tiêu chí (0–3).'); return; } vals.push(+r.value); }
    const ti = +pre.slice(1), task = s.tasks[ti], sum = vals.reduce((a,b)=>a+b,0);
    s.scores[task.id] = {r:vals, sum}; addHist({skill:s.skill, taskId:task.id, c:sum, n:n*3, mock:!!s.opts.mockLabel});
    const msg = document.getElementById('rubmsg_'+pre); if(msg) msg.textContent = 'Đã lưu: '+sum+'/'+(n*3);
    const foot = document.querySelector('[data-act="mocknext"]'); if(foot && s.tasks.every(x => s.scores[x.id])){ foot.disabled = false; }
  }
  else if(a === 'mockstart'){ S.mock = {skills:t.dataset.sk.split(','), i:0, res:{}, active:true}; mockRunSkill(); }
  else if(a === 'mocknext'){ mockNext(); }
  else if(a === 'fcshow'){ S.fc.shown = true; render(); }
  else if(a === 'fcyes'){ fcAnswer(true); } else if(a === 'fcno'){ fcAnswer(false); }
  else if(a === 'fcspeak'){ speakLines([S.fc.q[0].es]); }
  else if(a === 'fcreset'){ const today = Math.floor(Date.now()/86400000); const deck = L().vocab.map(v => ({es:v[0], vi:v[1], ex:v[2], key:S.lvl+':'+v[0]})); S.fc.q = deck.slice().sort((x,y)=>((srs[x.key]||{box:-1}).box)-((srs[y.key]||{box:-1}).box)).slice(0,20); S.fc.shown = false; render(); }
  else if(a === 'reset'){ confirm_('Xóa toàn bộ lịch sử làm bài và tiến độ từ vựng trên trình duyệt này?', () => { hist = []; srs = {}; store.set('hist', hist); store.set('srs', srs); S.fc = null; render(); }); }
  else if(a === 'gq'){
    const g = +t.dataset.g, q = +t.dataset.q, it = L().grammar[g].quiz[q], k = +t.value, box = t.closest('.item'), why = box.querySelector('.why');
    const ok = k === it.a; box.classList.remove('ok','bad'); box.classList.add(ok?'ok':'bad'); why.style.display = 'block';
    why.innerHTML = (ok ? '✓ Đúng. ' : '✗ Đáp án đúng: <b>'+'abc'[it.a]+') '+esc(it.o[it.a])+'</b>. ')+esc(it.why);
    if(!box.dataset.saved){ box.dataset.saved = '1'; addHist({skill:'grammar', taskId:'g'+g+'q'+q, c:ok?1:0, n:1}); }
  }
});
document.addEventListener('change', e => {
  const el = e.target; if(!S.sess || !el.dataset || !el.dataset.key) return;
  S.sess.ans[el.dataset.key] = el.tagName === 'SELECT' ? el.value : +el.value;
});
document.addEventListener('input', e => {
  const el = e.target; if(el.tagName === 'TEXTAREA' && el.dataset.ti !== undefined && S.sess){
    const task = S.sess.tasks[+el.dataset.ti]; S.sess.ans['txt_'+task.id] = el.value; store.set('draft_'+S.lvl+'_'+task.id, el.value); updateWc(+el.dataset.ti);
  }
});
function keepScroll(fn){ const y = window.scrollY; fn(); window.scrollTo(0, y); }

/* ---------- init ---------- */
renderShell(); render();
})();
