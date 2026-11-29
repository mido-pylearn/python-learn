const $=s=>document.querySelector(s);
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
let prog=store.get('prog',{});            // {lessonId:{done,quiz,ex:{i:true}}}
const save=()=>store.set('prog',prog);
const P=id=>prog[id]??={done:false,quiz:null,ex:{}};
if(store.get('theme','')==='dark')document.documentElement.dataset.theme='dark';
$('#themeBtn').onclick=()=>{const d=document.documentElement.dataset.theme==='dark';document.documentElement.dataset.theme=d?'':'dark';store.set('theme',d?'':'dark')};

// ---- Pyodide (loaded on first run) ----
let pyReady=null;
function loadPy(){
  return pyReady??=new Promise((res,rej)=>{
    const s=document.createElement('script');
    s.src='https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
    s.onload=async()=>{try{{const p=await loadPyodide();await p.runPythonAsync("import os,warnings\nos.environ['MPLBACKEND']='AGG'\nwarnings.filterwarnings('ignore',message='.*non-interactive.*')");res(p)}}catch(e){rej(e)}};
    s.onerror=()=>rej(new Error('تعذّر تحميل Pyodide. تأكد من الإنترنت.'));
    document.head.appendChild(s);
  });
}
async function runPy(code,ns){
  const py=await loadPy();let out='';
  py.setStdout({batched:t=>out+=t+'\n'});py.setStderr({batched:t=>out+=t+'\n'});
  const g=ns||py.globals.get('dict')();
  try{try{await py.loadPackagesFromImports(code)}catch(_){}
  await py.runPythonAsync(code,{globals:g});const plots=await grabPlots(py);return{ok:true,out:out.trimEnd(),g,plots}}
  catch(e){const m=String(e.message).split('\n').filter(Boolean);return{ok:false,out:out.trimEnd(),err:friendly(m[m.length-1]||String(e)),g}}
}
function friendly(l){
  if(/SyntaxError/.test(l))return l+'\n💡 غالباً في علامة تنصيص أو قوس مش مقفول أو نقطتين ناقصين.';
  if(/IndentationError/.test(l))return l+'\n💡 راجع المسافات في بداية السطر (4 مسافات).';
  if(/NameError/.test(l))return l+'\n💡 المتغير أو الدالة دي مش متعرّفة قبل الاستخدام، أو الاسم مكتوب غلط.';
  if(/TypeError/.test(l))return l+'\n💡 نوع القيمة مش مناسب للعملية.';
  return l;
}
async function grabPlots(py){
  try{const r=await py.runPythonAsync(`
import sys,io,base64
_res=[]
if 'matplotlib.pyplot' in sys.modules:
    import matplotlib.pyplot as _plt
    for _n in _plt.get_fignums():
        _b=io.BytesIO(); _plt.figure(_n).savefig(_b,format='png',dpi=80,bbox_inches='tight'); _res.append(base64.b64encode(_b.getvalue()).decode())
    _plt.close('all')
_res`);const a=r.toJs();r.destroy?.();return a}catch(e){return[]}
}
function showPlots(d,r){
  d.querySelectorAll('.plot').forEach(x=>x.remove());
  (r.plots||[]).forEach(b=>{const im=document.createElement('img');im.className='plot';im.alt='رسم بياني';im.src='data:image/png;base64,'+b;d.appendChild(im)});
}
function esc(s){return s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}

function editor(code,{tests,onPass}={}){
  const d=document.createElement('div');d.className='codebox';
  d.innerHTML=`<textarea class="code" spellcheck="false"></textarea><button class="btn run">▶ تشغيل</button>${tests?'<button class="btn check">✔ تحقق من الحل</button>':''}<button class="btn alt reset">↺ إعادة</button><pre class="out" aria-live="polite"></pre>${tests?'<ul class="tests"></ul>':''}`;
  const ta=d.querySelector('textarea');ta.value=code;ta.rows=Math.max(4,code.split('\n').length+1);
  ta.onkeydown=e=>{if(e.key==='Tab'){e.preventDefault();const s=ta.selectionStart;ta.setRangeText('    ',s,ta.selectionEnd,'end')}};
  const out=d.querySelector('.out');
  d.querySelector('.reset').onclick=()=>{ta.value=code;out.textContent='';out.className='out'};
  d.querySelector('.run').onclick=async e=>{
    e.target.disabled=true;out.className='out';out.textContent='جاري التحميل… (أول مرة للمكتبات الكبيرة زي pandas ممكن تاخد دقيقة)';
    try{const r=await runPy(ta.value);showPlots(d,r);out.textContent=(r.out?r.out+'\n':'')+(r.ok?'':r.err);if(!r.ok)out.classList.add('err');else if(!r.out)out.textContent='(تم التنفيذ، مفيش ناتج مطبوع)'}
    catch(x){out.textContent=x.message;out.classList.add('err')}
    e.target.disabled=false};
  if(tests)d.querySelector('.check').onclick=async e=>{
    e.target.disabled=true;const ul=d.querySelector('.tests');ul.innerHTML='';out.className='out';out.textContent='جاري الفحص…';
    try{
      const r=await runPy(ta.value);showPlots(d,r);out.textContent=(r.out?r.out+'\n':'')+(r.ok?'':r.err);
      if(!r.ok)out.classList.add('err');
      let all=r.ok;
      for(const t of tests){let ok=false;
        if(r.ok){
          if(t.k==='nonempty')ok=r.out.trim().length>0;
          else if(t.k==='out')ok=r.out.trim()===t.e;
          else if(t.k==='py'){const q=await runPy(t.c,r.g);ok=q.ok}}
        if(!ok)all=false;
        ul.insertAdjacentHTML('beforeend',`<li class="${ok?'pass':'fail'}">${ok?'✅':'❌'} ${t.d}</li>`)}
      if(all)onPass?.();
      else if(r.ok)ul.insertAdjacentHTML('beforeend','<li class="status">💡 تلميح: قارن الناتج مع المطلوب حرفياً، وراجع الأسماء.</li>');
    }catch(x){out.textContent=x.message;out.classList.add('err')}
    e.target.disabled=false};
  return d;
}

const lvN=l=>+(l.level.match(/\d+/)||[0])[0];
const ORDER=[...LESSONS].sort((a,b)=>lvN(a)-lvN(b)||a.id-b.id);
function badges(){
  const done=LESSONS.filter(l=>P(l.id).done).length;
  const perfect=LESSONS.some(l=>P(l.id).quiz!=null&&P(l.id).quiz===l.quiz.length);
  const lv={};LESSONS.forEach(l=>{(lv[l.level]??=[]).push(l)});
  const fullLevel=Object.values(lv).some(a=>a.every(l=>P(l.id).done));
  const exs=LESSONS.reduce((n,l)=>n+Object.values(P(l.id).ex).filter(Boolean).length,0);
  return [
    ['🌱','أول درس',done>=1],['📘','5 دروس',done>=5],['🥈','10 دروس',done>=10],['🥇','20 درس',done>=20],
    ['💯','اختبار بدرجة كاملة',perfect],['🧩','10 تمارين صح',exs>=10],['🏅','مستوى كامل',fullLevel],['🏆','كل الدروس',done===LESSONS.length]];
}
function listHTML(q){
  q=(q||'').trim().toLowerCase();
  const items=ORDER.filter(l=>!q||(l.title+' '+l.goals.join(' ')+' '+l.level).toLowerCase().includes(q));
  if(!items.length)return '<div class="note">مفيش نتائج. جرّب كلمة تانية أو اسأل <a href="#/assistant">المساعد الذكي</a>.</div>';
  return items.map((l,i)=>`${i===0||items[i-1].level!==l.level?`<h3 class="lvl">${l.level} <small>(${LESSONS.filter(x=>x.level===l.level&&P(x.id).done).length}/${LESSONS.filter(x=>x.level===l.level).length})</small></h3>`:''}<a href="#/lesson/${l.id}" class="${P(l.id).done?'done':''}"><span class="num">${P(l.id).done?'✓':l.id}</span><span class="grow">${l.title}<small>${l.level} · ${l.mins} دقيقة</small></span>${P(l.id).quiz!=null?`<span class="tag ok">اختبار ${P(l.id).quiz}/${l.quiz.length}</span>`:''}</a>`).join('');
}
function home(){
  const done=LESSONS.filter(l=>P(l.id).done).length,pct=Math.round(done/LESSONS.length*100);
  const next=ORDER.find(l=>!P(l.id).done)||ORDER[0];
  $('#app').innerHTML=`<div class="hero"><h1>تعلّم بايثون من الصفر</h1><p>دروس مكتوبة بالعربي، رسومات، أمثلة تشغّلها في المتصفح، تمارين واختبارات.</p>
  <div class="bar"><i style="width:${pct}%"></i></div><p class="status" style="color:#fff">${done} من ${LESSONS.length} درس (${pct}%)</p>
  <a class="btn" style="display:inline-block;text-decoration:none;margin:10px 0 0;background:#ffd43b;color:#1d2433;padding:8px 16px;border-radius:10px;font-weight:700" href="#/lesson/${next.id}">${done?'كمّل من حيث وقفت':'ابدأ التعلّم'}</a></div>
  <div class="badges">${badges().map(b=>`<span class="badge ${b[2]?'on':''}" title="${b[1]}">${b[0]}<small>${b[1]}</small></span>`).join('')}</div>
  <h2>المنهج</h2><input id="search" class="search" type="search" placeholder="🔎 ابحث عن درس (مثلاً: قوائم، class، Flask)">
  <div class="lessons" id="list">${listHTML('')}</div>
  <div class="note">جرّب <a href="#/assistant">المساعد الذكي</a> لتكتب له طلبك فيكتب لك الكود، أو تسأله عن أي درس.</div>`;
  $('#search').oninput=e=>{$('#list').innerHTML=listHTML(e.target.value)};
}

function lesson(id){
  const l=LESSONS.find(x=>x.id==id);if(!l)return home();
  const p=P(l.id),app=$('#app'),oi=ORDER.indexOf(l);
  app.innerHTML=`<a href="#/" class="status">← كل الدروس</a><h1>${l.id}. ${l.title}</h1><div class="status">${l.level} · ${l.mins} دقيقة</div>
  <div class="card"><b>هتتعلم:</b><ul>${l.goals.map(g=>`<li>${g}</li>`).join('')}</ul></div>
  ${videoHTML(l)}
  <div id="b1">${l.body}</div><div id="ex1"></div>${l.body2?`<div>${l.body2}</div><div id="ex2"></div>`:''}
  <div class="note">${l.note}</div><h2>تمارين</h2><div id="exs"></div><h2>اختبار سريع</h2><div id="quiz" class="card"></div>
  <div class="nav">${oi>0?`<a href="#/lesson/${ORDER[oi-1].id}">→ ${ORDER[oi-1].title}</a>`:'<span></span>'}${oi<ORDER.length-1?`<a href="#/lesson/${ORDER[oi+1].id}">${ORDER[oi+1].title} ←</a>`:'<span></span>'}</div>`;
  l.examples.forEach(c=>$('#ex1').appendChild(editor(c)));
  if(l.examples2)l.examples2.forEach(c=>$('#ex2').appendChild(editor(c)));
  l.exercises.forEach((e,i)=>{const w=document.createElement('div');w.className='card';
    w.innerHTML=`<b>تمرين ${i+1} ${p.ex[i]?'✅':''}</b><p>${e.q}</p>`;
    w.appendChild(editor(e.start,{tests:e.tests,onPass(){p.ex[i]=true;w.querySelector('b').textContent=`تمرين ${i+1} ✅`;maybeDone(l,p)}}));$('#exs').appendChild(w)});
  renderQuiz(l,p);
}
function renderQuiz(l,p){
  const box=$('#quiz');
  box.innerHTML=l.quiz.map((q,i)=>`<div class="q"><b>${i+1}. ${q.q}</b>${q.o.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${o}</label>`).join('')}</div>`).join('')+`<button class="btn" id="qb">تصحيح</button><span id="qr" class="status"></span>`;
  $('#qb').onclick=()=>{let s=0;l.quiz.forEach((q,i)=>{const v=box.querySelector(`input[name=q${i}]:checked`);
    box.querySelectorAll(`input[name=q${i}]`).forEach(r=>{const lb=r.parentElement;lb.className='';if(+r.value===q.a)lb.classList.add('right');else if(r.checked)lb.classList.add('wrong')});
    if(v&&+v.value===q.a)s++});
    $('#qr').textContent=` نتيجتك ${s}/${l.quiz.length}`;p.quiz=Math.max(p.quiz??0,s);save();maybeDone(l,p)};
  if(p.quiz!=null)$('#qr').textContent=` أفضل نتيجة سابقة ${p.quiz}/${l.quiz.length}`;
}
function maybeDone(l,p){
  const exOk=l.exercises.every((_,i)=>p.ex[i]),qOk=p.quiz!=null&&p.quiz>=Math.ceil(l.quiz.length*0.6);
  if(exOk&&qOk&&!p.done){p.done=true}save();
}
const history=[];
function renderAI(text,box){
  // split ```code``` blocks: text stays plain, code gets a runnable editor
  const parts=text.split(/```(?:python|py)?\n?/);
  parts.forEach((t,i)=>{
    if(i%2===0){if(t.trim()){const d=document.createElement('div');d.textContent=t.trim();box.appendChild(d)}}
    else box.appendChild(editor(t.replace(/\n$/,'')));
  });
}
async function askAI(q,log,btn){
  const me=document.createElement('div');me.className='msg me';me.textContent=q;log.appendChild(me);
  const ai=document.createElement('div');ai.className='msg ai';ai.textContent='جاري التفكير…';log.appendChild(ai);
  btn.disabled=true;history.push({role:'user',content:q});
  try{
    if(!window.AI_URL)throw new Error('المساعد لسه مش متوصّل بالسيرفر.');
    const r=await fetch(window.AI_URL,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({messages:history.slice(-8)})});
    const j=await r.json();if(!r.ok)throw new Error(j.error||('خطأ '+r.status));
    ai.textContent='';renderAI(j.reply,ai);{const sl=suggestLesson(q);if(sl){const a=document.createElement('a');a.className='sugg';a.href='#/lesson/'+sl.id;a.textContent='📚 درس مناسب ليك: '+sl.title;ai.appendChild(a)}}history.push({role:'assistant',content:j.reply});
  }catch(e){ai.textContent='⚠️ '+e.message;history.pop()}
  btn.disabled=false;ai.scrollIntoView({block:'nearest'});
}
function assistant(){
  $('#app').innerHTML=`<a href="#/" class="status">← كل الدروس</a><h1>🤖 المساعد الذكي</h1>
  <p>اكتب اللي عايزه بالعربي أو الإنجليزي، وهيكتبلك كود بايثون مع شرح بسيط. تقدر تشغّل الكود هنا في المتصفح.</p>
  <div class="chips">${['اكتب برنامج يحسب مضروب رقم','اشرحلي الفرق بين list و tuple','اعمل لعبة تخمين رقم','إيه معنى الخطأ NameError؟'].map(x=>`<button>${x}</button>`).join('')}</div>
  <div class="chat" id="log"></div>
  <div class="askrow"><textarea id="q" placeholder="اكتب طلبك هنا…"></textarea><button class="btn" id="send">إرسال</button></div>
  <div class="note">المساعد ممكن يغلط. جرّب الكود قبل ما تعتمد عليه.</div>`;
  const go=()=>{const q=$('#q').value.trim();if(q&&!$('#send').disabled){$('#q').value='';askAI(q,$('#log'),$('#send'))}};
  $('#send').onclick=go;$('#q').onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey))go()};
  document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{$('#q').value=b.textContent;go()});
}
function route(){const m=location.hash.match(/#\/lesson\/(\d+)/);scrollTo(0,0);location.hash==='#/assistant'?assistant():m?lesson(m[1]):home()}
addEventListener('hashchange',route);route();

const PLAYLIST='PLDoPjvoNmBAyE_gei5d18qkfIe-Z8mocs';
function videoHTML(l){
  const q=encodeURIComponent('Elzero Learn Python in Arabic '+(window.VQ&&VQ[l.id]||l.title));
  return `<div class="video2"><b>🎬 فيديو الشرح</b><p class="status">كورس بايثون بالعربي من قناة Elzero Web School (مجاني على يوتيوب).</p>
  <div id="vbox">${(window.VEP&&VEP[l.id])?`<p class="status">الحلقة المناسبة: #${VEP[l.id][1]} - ${VEP[l.id][2]}</p><button class="btn" onclick="loadVideo(${l.id})">▶ شغّل الحلقة دي</button>`:`<p class="status">مفيش حلقة مطابقة مؤكدة للدرس ده في الكورس.</p><button class="btn" onclick="loadVideo()">▶ شغّل الكورس هنا</button>`} <a class="btn alt" style="text-decoration:none;display:inline-block" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${q}">🔎 دوّر على الدرس ده في الكورس</a></div></div>`;
}
function loadVideo(id){const e=id&&window.VEP&&VEP[id];
  $('#vbox').innerHTML=`<div class="vframe"><iframe src="https://www.youtube.com/embed/${e?e[0]+'?list='+PLAYLIST:'videoseries?list='+PLAYLIST}" title="Mastering Python" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div><a class="status" target="_blank" rel="noopener" href="https://www.youtube.com/playlist?list=${PLAYLIST}">افتح على يوتيوب</a>`;
}
function suggestLesson(text){
  const t=text.toLowerCase(),tok=x=>new Set((x.toLowerCase().match(/[a-z_]{3,}|[\u0600-\u06ff]{4,}/g)||[]));
  let best=null,bs=0;
  for(const l of LESSONS){
    let sc=0;for(const w of tok(l.title))if(t.includes(w))sc+=3;
    for(const w of tok(l.goals.join(' ')))if(t.includes(w))sc+=1;
    if(sc>bs){bs=sc;best=l}
  }
  return bs>=3?best:null;
}
