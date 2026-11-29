(()=>{
'use strict';
const S=store;
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const TODAY=()=>ymd(new Date());
const css=`
.tabs{position:fixed;bottom:0;left:0;right:0;display:flex;background:var(--card);border-top:1px solid var(--line);z-index:9;padding-bottom:env(safe-area-inset-bottom)}
.tabs a{flex:1;text-align:center;padding:6px 2px;color:var(--muted);text-decoration:none;font-size:12px;line-height:1.3}
.tabs a b{display:block;font-size:20px;font-weight:400}
.tabs a.on{color:var(--accent);font-weight:700}
main{padding-bottom:84px}
.panel{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 16px;margin:14px 0}
.stats{display:flex;gap:10px;flex-wrap:wrap}
.stat{flex:1;min-width:120px;background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:8px 12px;text-align:center}
.stat b{display:block;font-size:24px;color:var(--accent)}
.lnk{display:inline-block;margin:6px 0 0 6px;padding:6px 14px;border-radius:10px;background:var(--accent);color:#fff;text-decoration:none;font-size:15px;border:0;font-family:inherit;cursor:pointer}
.lnk.alt{background:var(--line);color:var(--text)}
.star{background:none;border:0;font-size:26px;cursor:pointer;vertical-align:middle;filter:grayscale(1);opacity:.5}
.star.on{filter:none;opacity:1}
textarea.notes{width:100%;min-height:90px;margin-top:8px;font:inherit;padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--text)}
.aibox{margin-top:8px;padding:10px 12px;border-radius:10px;background:var(--bg);border:1px dashed var(--accent);white-space:pre-wrap}
.aibox:empty{display:none}
.pgbar{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.pgbar select{padding:8px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--text);font:inherit}
.pgbar .btn{margin:0}
select.sm,input.sm{padding:6px 10px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--text);font:inherit}
canvas.cert{width:100%;height:auto;border:1px solid var(--line);border-radius:10px;background:#fff}
.mlist li{margin:6px 0}
.mlist small{display:block;color:var(--muted);white-space:pre-wrap}
@media print{.top,.tabs,.btnrow,.status{display:none}}
`;
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:css}));

// ---------- activity: streak, daily goal ----------
const days=()=>S.get('days',{});
function bump(k,n=1){const d=days(),t=TODAY();d[t]??={};d[t][k]=(d[t][k]||0)+n;S.set('days',d)}
const active=o=>o&&((o.ex||0)+(o.run||0)+(o.les||0)>0);
function streak(){const d=days();let c=0;const dt=new Date();if(!active(d[ymd(dt)]))dt.setDate(dt.getDate()-1);while(active(d[ymd(dt)])){c++;dt.setDate(dt.getDate()-1)}return c}
function bestStreak(){const ks=Object.keys(days()).filter(k=>active(days()[k])).sort();let b=0,c=0,prev=null;for(const k of ks){const d=new Date(k+'T00:00:00');if(prev&&Math.round((d-prev)/864e5)===1)c++;else c=1;b=Math.max(b,c);prev=d}return b}
const goal=()=>S.get('goal',2);
const today=()=>days()[TODAY()]||{};
const _rp=window.runPy;window.runPy=function(code,ns){if(!ns)bump('run');return _rp.apply(this,arguments)};
function sync(){
  const ex=LESSONS.reduce((n,l)=>n+Object.values(P(l.id).ex).filter(Boolean).length,0);
  const les=LESSONS.filter(l=>P(l.id).done).length,b=S.get('base',null);
  if(b){if(ex>b.ex)bump('ex',ex-b.ex);if(les>b.les)bump('les',les-b.les)}
  if(!b||b.ex!==ex||b.les!==les)S.set('base',{ex,les});
}
sync();setInterval(sync,1500);

// ---------- install ----------
let dip=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dip=e;document.querySelectorAll('.instbtn').forEach(b=>b.hidden=false)});
const isApp=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;
function instBtn(){const b=document.createElement('button');b.className='lnk instbtn';b.textContent='📲 ثبّت التطبيق على الموبايل';b.hidden=!dip||isApp();b.onclick=async()=>{if(dip){dip.prompt();await dip.userChoice;dip=null;b.hidden=true}};return b}
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));

// ---------- bottom tabs ----------
const tabs=document.createElement('nav');tabs.className='tabs';
tabs.innerHTML=[['#/','🏠','الدروس'],['#/playground','✍️','تجربة'],['#/assistant','🤖','المساعد'],['#/placement','🧭','مستواي'],['#/me','👤','تقدمي']].map(t=>`<a href="${t[0]}"><b>${t[1]}</b>${t[2]}</a>`).join('');
document.body.appendChild(tabs);
function markTab(){const h=location.hash||'#/';tabs.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')===h||(a.getAttribute('href')==='#/'&&h.startsWith('#/lesson'))))}

// ---------- AI hints / review ----------
const cut=(s,n)=>String(s).length>n?String(s).slice(0,n)+'…':String(s);
async function aiAsk(prompt,box,btns){
  box.textContent='🤖 جاري التفكير…';btns.forEach(b=>b.disabled=true);
  try{
    if(!window.AI_URL)throw new Error('المساعد مش متوصّل.');
    const r=await fetch(window.AI_URL,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({messages:[{role:'user',content:prompt}]})});
    const j=await r.json();if(!r.ok)throw new Error(j.error||('خطأ '+r.status));
    box.textContent='';renderAI(j.reply,box);
  }catch(e){box.textContent='⚠️ '+e.message}
  btns.forEach(b=>b.disabled=false);
}
function decExercises(){
  document.querySelectorAll('#exs .card').forEach(card=>{
    const cb=card.querySelector('.codebox'),chk=cb&&cb.querySelector('.check');if(!chk)return;
    const q=cut(card.querySelector('p').textContent,350);
    const hb=document.createElement('button'),rb=document.createElement('button');
    hb.className=rb.className='btn alt';hb.textContent='💡 تلميح';rb.textContent='🤖 راجع حلّي';
    const box=document.createElement('div');box.className='aibox';
    const code=()=>cut(cb.querySelector('textarea').value,900);
    hb.onclick=()=>aiAsk(`أنا بتعلم بايثون وعايز تلميح صغير بس، من غير ما تكتب الحل كامل.\nالتمرين: ${q}\nكودي الحالي:\n${code()}`,box,[hb,rb]);
    rb.onclick=()=>aiAsk(`راجع حلّي للتمرين ده كمدرس بايثون، باختصار: صح ولا غلط وليه، وإيه اللي ممكن يتحسّن في الأسلوب أو الكفاءة. اكتب مثال صغير بس لو في خطأ.\nالتمرين: ${q}\nكودي:\n${code()}\nالناتج: ${cut(cb.querySelector('.out').textContent,200)}`,box,[hb,rb]);
    chk.after(hb,rb);cb.appendChild(box);
  });
}
document.addEventListener('keydown',e=>{
  if(e.target.matches&&e.target.matches('textarea.code')&&(e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();e.target.closest('.codebox').querySelector('.run').click()}
});

// ---------- lesson extras: bookmark, notes, certificate link ----------
const lvNum=l=>lvN(l);
function levelDone(n){const a=LESSONS.filter(l=>lvNum(l)===n);return a.length>0&&a.every(l=>P(l.id).done)}
function decLesson(id){
  const l=LESSONS.find(x=>x.id==id);if(!l)return;
  const h1=$('#app h1'),star=document.createElement('button');
  const bm=()=>S.get('bm',{});
  star.className='star'+(bm()[id]?' on':'');star.textContent='⭐';star.title='أضف للمفضلة';star.setAttribute('aria-label','مفضلة');
  star.onclick=()=>{const b=bm();if(b[id])delete b[id];else b[id]=1;S.set('bm',b);star.classList.toggle('on',!!b[id])};
  h1.appendChild(star);
  const nb=document.createElement('div');nb.className='card';
  nb.innerHTML=`<b>📝 ملاحظاتي على الدرس</b><textarea class="notes" placeholder="اكتب أي ملاحظة تفيدك… بتتحفظ تلقائياً"></textarea><span class="status"></span>`;
  const ta=nb.querySelector('textarea');ta.value=S.get('notes',{})[id]||'';
  ta.oninput=()=>{const n=S.get('notes',{});if(ta.value.trim())n[id]=ta.value;else delete n[id];S.set('notes',n);nb.querySelector('.status').textContent='✓ اتحفظت'};
  $('#app .nav').before(nb);
  decExercises();
  if(levelDone(lvNum(l))){const a=document.createElement('a');a.className='lnk';a.href='#/cert/'+lvNum(l);a.textContent='🎓 خلّصت المستوى! اطلع شهادتك';$('#app .nav').before(a)}
}

// ---------- home panel ----------
function plain(h){return h.replace(/<[^>]+>/g,'').replace(/&[a-z]+;/g,' ')}
function daily(){
  const all=[];ORDER.forEach(l=>l.exercises.forEach((e,i)=>all.push([l,i,e])));
  const d=new Date(),k=d.getFullYear()*372+d.getMonth()*31+d.getDate();return all[k%all.length];
}
function decHome(){
  const hero=$('#app .hero');if(!hero)return;
  const t=today(),g=goal(),pct=Math.min(100,Math.round((t.ex||0)/g*100));
  const [dl,di,de]=daily(),pl=S.get('place',null);
  const p=document.createElement('div');p.className='panel';
  p.innerHTML=`<div class="stats"><div class="stat"><b>🔥 ${streak()}</b>يوم متتالي</div><div class="stat"><b>${t.ex||0}/${g}</b>تمارين النهارده</div><div class="stat"><b>${(t.run||0)}</b>تشغيلات النهارده</div></div>
  <div class="bar"><i style="width:${pct}%"></i></div><p class="status">${pct>=100?'🎉 حققت هدف النهارده!':'هدفك اليومي: '+g+' تمرين. غيّره من صفحة تقدمي.'}</p>
  <div class="btnrow"><a class="lnk" href="#/placement">🧭 ${pl?'أعد اختبار المستوى':'اختبار تحديد المستوى'}</a><a class="lnk" href="#/playground">✍️ ساحة التجربة</a>${pl?`<a class="lnk alt" href="#/lesson/${pl.start}">ابدأ من درس ${pl.start}</a>`:''}</div>
  <p style="margin:10px 0 0"><b>🎯 تحدي اليوم:</b> <a href="#/lesson/${dl.id}">${dl.title} - تمرين ${di+1}</a><br><span class="status">${cut(plain(de.q),110)}</span></p>`;
  p.querySelector('.btnrow').appendChild(instBtn());
  hero.after(p);
  const bm=S.get('bm',{}),ids=Object.keys(bm).filter(k=>LESSONS.find(l=>l.id==k));
  if(ids.length){const f=document.createElement('div');f.className='panel';f.innerHTML='<b>⭐ المفضلة</b><br>'+ids.map(k=>`<a class="lnk alt" href="#/lesson/${k}">${LESSONS.find(l=>l.id==k).title}</a>`).join('');p.after(f)}
}

// ---------- playground ----------
function download(name,text,type='text/plain'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function playground(){
  let pg=S.get('pg',null)||{cur:'1',items:{'1':{name:'ملف 1',code:'# اكتب كودك هنا\nname = "بايثون"\nprint("أهلاً", name)\n'}}};
  if(!pg.items[pg.cur])pg.cur=Object.keys(pg.items)[0];
  $('#app').innerHTML=`<h1>✍️ ساحة التجربة</h1><p class="status">اكتب أي كود بايثون وشغّله. بيتحفظ تلقائياً على جهازك، وتقدر تعمل أكتر من ملف.</p>
  <div class="pgbar"><select id="pgsel"></select><button class="btn alt" id="pgnew">+ جديد</button><button class="btn alt" id="pgren">✏️ الاسم</button><button class="btn alt" id="pgdel">🗑 حذف</button><button class="btn alt" id="pgdl">⬇ تنزيل .py</button><label class="btn alt" style="cursor:pointer">📂 فتح ملف<input type="file" id="pgfile" accept=".py,text/plain" hidden></label></div>
  <div id="pgbox"></div><p class="status">Ctrl+Enter لتشغيل الكود. numpy وpandas وmatplotlib بتتحمّل تلقائياً أول ما تستورد منها.</p>`;
  const sel=$('#pgsel'),sv=()=>S.set('pg',pg);
  const fill=()=>{sel.innerHTML=Object.entries(pg.items).map(([k,v])=>`<option value="${k}"${k===pg.cur?' selected':''}>${esc(v.name)}</option>`).join('')};
  const mount=()=>{const box=$('#pgbox');box.innerHTML='';const ed=editor(pg.items[pg.cur].code),ta=ed.querySelector('textarea');ta.rows=16;
    const keep=()=>{pg.items[pg.cur].code=ta.value;sv()};['input','keyup','blur'].forEach(ev=>ta.addEventListener(ev,keep));ed.querySelector('.run').addEventListener('click',keep);
    ed.querySelector('.reset').onclick=()=>{ta.value='';keep()};ed.querySelector('.reset').textContent='✖ مسح';box.appendChild(ed)};
  const add=(name,code)=>{const id=String(Date.now());pg.items[id]={name,code};pg.cur=id;sv();fill();mount()};
  sel.onchange=()=>{pg.cur=sel.value;sv();mount()};
  $('#pgnew').onclick=()=>{const n=prompt('اسم الملف الجديد','ملف '+(Object.keys(pg.items).length+1));if(n)add(n,'')};
  $('#pgren').onclick=()=>{const n=prompt('الاسم',pg.items[pg.cur].name);if(n){pg.items[pg.cur].name=n;sv();fill()}};
  $('#pgdel').onclick=()=>{if(Object.keys(pg.items).length<2){pg.items[pg.cur].code='';sv();mount();return}if(confirm('تحذف الملف ده؟')){delete pg.items[pg.cur];pg.cur=Object.keys(pg.items)[0];sv();fill();mount()}};
  $('#pgdl').onclick=()=>download((pg.items[pg.cur].name.replace(/[^\w\u0600-\u06ff-]+/g,'_')||'code')+'.py',pg.items[pg.cur].code);
  $('#pgfile').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>add(f.name.replace(/\.py$/,''),String(r.result));r.readAsText(f)};
  fill();mount();
}

// ---------- placement test ----------
const PQ=[
[["ناتج <code>print(type(3.0))</code> هو:",["&lt;class 'int'&gt;","&lt;class 'float'&gt;","&lt;class 'str'&gt;","3.0"],1],
 ["ناتج <code>for i in range(3): print(i)</code> هو:",["1 2 3","0 1 2","0 1 2 3","1 2"],1],
 ["لو عندنا <code>def f(a, b=2): return a*b</code> فـ <code>f(3)</code> يساوي:",["5","6","خطأ","3"],1]],
[["قيمة <code>[1,2,3][-1]</code> هي:",["1","2","3","خطأ"],2],
 ["قيمة <code>{'a':1}.get('b', 0)</code> هي:",["None","0","KeyError","'b'"],1],
 ["ناتج <code>[x*x for x in range(4)]</code> هو:",["[1, 4, 9, 16]","[0, 1, 4, 9]","[0, 1, 2, 3]","[0, 2, 4, 6]"],1]],
[["أنسب طريقة لفتح ملف وإغلاقه تلقائياً:",["with open(...) as f","try open(...)","import open","def open(...)"],0],
 ["لو نفّذنا <code>int('abc')</code> داخل try وفي except ValueError بتطبع x، هيحصل:",["يطبع x","يوقف البرنامج بخطأ","يطبع abc","يرجّع 0"],0],
 ["قيمة <code>math.sqrt(16)</code> (بعد import math):",["4","4.0","16","خطأ"],1]],
[["أول باراميتر في أي method عادية جوه كلاس بيكون عادةً:",["self","this","new","init"],0],
 ["معنى <code>class B(A):</code>",["B بيرث من A","A بيرث من B","B نسخة من A","B بيستورد A"],0],
 ["وظيفة <code>__init__</code>:",["تجهّز الكائن عند إنشائه","تحذف الكائن","تطبع الكائن","تستورد وحدة"],0]],
[["الكلمة اللي بتخلي الدالة generator بتنتج قيمة بعد قيمة:",["yield","return","break","pass"],0],
 ["كتابة <code>@d</code> فوق الدالة f تعادل:",["f = d(f)","d = f(d)","f = d.f","d(f())"],0],
 ["عشان تنفّذ coroutine معرّفة بـ <code>async def</code> تحتاج:",["await أو asyncio.run","تكتب اسمها بس","yield","import thread"],0]]];
const PSTART=[1,6,13,15,18];
function placement(){
  const pl=S.get('place',null);
  $('#app').innerHTML=`<h1>🧭 اختبار تحديد المستوى</h1><p>15 سؤال من السهل للصعب. في الآخر هقولك تبدأ من أنهي درس. مفيش درجات رسوب، ده بس عشان توفّر وقتك.</p>${pl?`<div class="note">نتيجتك السابقة: ابدأ من <a href="#/lesson/${pl.start}">درس ${pl.start}</a> (${pl.score}/15)</div>`:''}
  <form id="pf">${PQ.map((g,gi)=>g.map((q,qi)=>`<div class="q card"><b>${gi*3+qi+1}. ${q[0]}</b>${q[1].map((o,j)=>`<label><input type="radio" name="p${gi}_${qi}" value="${j}"> <span dir="ltr">${o}</span></label>`).join('')}</div>`).join('')).join('')}<button class="btn" type="submit">اعرف مستواي</button></form><div id="pres"></div>`;
  $('#pf').onsubmit=e=>{e.preventDefault();let tot=0,start=null;
    PQ.forEach((g,gi)=>{let c=0;g.forEach((q,qi)=>{const v=document.querySelector(`input[name=p${gi}_${qi}]:checked`);if(v&&+v.value===q[2])c++});tot+=c;if(start===null&&c<2)start=PSTART[gi]});
    if(start===null)start=23;
    const l=LESSONS.find(x=>x.id===start);S.set('place',{start,score:tot});
    $('#pres').innerHTML=`<div class="panel"><h2>نتيجتك: ${tot}/15</h2><p>${start===1?'ابدأ من الأول، ده أحسن مكان تبني عليه.':start===23?'مستواك ممتاز! ابدأ من الخوارزميات والمشاريع.':'عندك أساس كويس، وهتبدأ من النقطة اللي محتاج تقويها.'}</p><a class="lnk" href="#/lesson/${start}">ابدأ من: ${l.title}</a></div>`;
    $('#pres').scrollIntoView({behavior:'smooth'})};
}

// ---------- certificates ----------
const LEVELS=[...new Map(ORDER.map(l=>[lvNum(l),l.level])).entries()];
async function certPage(n){
  const all=n==='all',title=all?'منهج بايثون كامل':(LEVELS.find(x=>x[0]==n)||[0,''])[1];
  const ok=all?LESSONS.every(l=>P(l.id).done):levelDone(+n);
  if(!ok){const need=LESSONS.filter(l=>(all||lvNum(l)===+n)&&!P(l.id).done).length;
    $('#app').innerHTML=`<h1>🎓 الشهادة</h1><div class="note">لسه فاضل ${need} درس تخلّصهم (تمارين + اختبار 60% على الأقل) عشان تطلع شهادة «${title}».</div><a class="lnk" href="#/me">رجوع</a>`;return}
  let name=S.get('name','');
  if(!name){name=(prompt('اكتب اسمك زي ما تحب يظهر على الشهادة')||'').trim();if(name)S.set('name',name)}
  const certs=S.get('certs',{});certs[n]??=new Date().toLocaleDateString('ar-EG');S.set('certs',certs);
  $('#app').innerHTML=`<h1>🎓 شهادتك</h1><canvas class="cert" id="cv"></canvas><div class="btnrow"><button class="lnk" id="cdl">⬇ تنزيل كصورة</button><button class="lnk alt" id="cpr">🖨 طباعة</button><button class="lnk alt" id="cnm">✏️ غيّر الاسم</button></div>`;
  const draw=async()=>{try{await document.fonts.load('700 40px Cairo');await document.fonts.load('400 30px Cairo')}catch(e){}
    const cv=$('#cv'),c=cv.getContext('2d');cv.width=1400;cv.height=990;
    c.fillStyle='#fffdf5';c.fillRect(0,0,1400,990);
    c.strokeStyle='#3776ab';c.lineWidth=16;c.strokeRect(30,30,1340,930);c.strokeStyle='#ffd43b';c.lineWidth=5;c.strokeRect(58,58,1284,874);
    c.direction='rtl';c.textAlign='center';
    const t=(s,y,f,col)=>{c.font=f;c.fillStyle=col;c.fillText(s,700,y)};
    t('شهادة إتمام',190,'700 80px Cairo, sans-serif','#3776ab');
    t('تشهد منصة «تعلّم بايثون» بأن',290,'400 38px Cairo, sans-serif','#444');
    t(name||'................',420,'700 92px Cairo, sans-serif','#1d2433');
    c.fillStyle='#ffd43b';c.fillRect(420,450,560,6);
    t(all?'أتمّ بنجاح كل دروس وتمارين واختبارات المنهج':'أتمّ بنجاح دروس وتمارين واختبارات',550,'400 38px Cairo, sans-serif','#444');
    t(title,650,'700 56px Cairo, sans-serif','#3776ab');
    t('بتاريخ '+certs[n],780,'400 34px Cairo, sans-serif','#666');
    t('🐍 python-learn',880,'700 32px Cairo, sans-serif','#999')};
  await draw();
  $('#cdl').onclick=()=>{const a=document.createElement('a');a.href=$('#cv').toDataURL('image/png');a.download='certificate-python.png';a.click()};
  $('#cpr').onclick=()=>print();
  $('#cnm').onclick=()=>{const v=(prompt('الاسم',name)||'').trim();if(v){name=v;S.set('name',v);draw()}};
}

// ---------- my progress ----------
const KEYS=['prog','notes','bm','days','goal','name','pg','place','theme','base','certs'];
function me(){
  const d=days(),total=Object.values(d).reduce((n,o)=>n+(o.run||0),0),exs=LESSONS.reduce((n,l)=>n+Object.values(P(l.id).ex).filter(Boolean).length,0),done=LESSONS.filter(l=>P(l.id).done).length;
  const notes=S.get('notes',{}),nk=Object.keys(notes).filter(k=>LESSONS.find(l=>l.id==k)),bm=Object.keys(S.get('bm',{})).filter(k=>LESSONS.find(l=>l.id==k));
  const certs=LEVELS.filter(([n])=>levelDone(n)),allOk=LESSONS.every(l=>P(l.id).done);
  $('#app').innerHTML=`<h1>👤 تقدمي</h1>
  <div class="panel"><div class="stats"><div class="stat"><b>🔥 ${streak()}</b>أيام متتالية</div><div class="stat"><b>${bestStreak()}</b>أطول سلسلة</div><div class="stat"><b>${done}/${LESSONS.length}</b>دروس</div><div class="stat"><b>${exs}</b>تمارين صح</div><div class="stat"><b>${total}</b>مرات تشغيل</div></div>
  <p>الهدف اليومي: <select class="sm" id="goalsel">${[1,2,3,5,10].map(g=>`<option value="${g}"${g===goal()?' selected':''}>${g} تمرين</option>`).join('')}</select> &nbsp; اسمك: <input class="sm" id="nm" placeholder="للشهادة" value="${esc(S.get('name',''))}"></p></div>
  <h2>🎓 الشهادات</h2><div class="panel">${certs.length||allOk?certs.map(([n,t])=>`<a class="lnk" href="#/cert/${n}">${t}</a>`).join('')+(allOk?'<a class="lnk" href="#/cert/all">🏆 شهادة المنهج كامل</a>':''):'<span class="status">خلّص كل دروس مستوى (تمارين + اختبار 60% على الأقل) وهتلاقي شهادته هنا.</span>'}</div>
  <h2>⭐ المفضلة</h2><div class="panel">${bm.length?bm.map(k=>`<a class="lnk alt" href="#/lesson/${k}">${LESSONS.find(l=>l.id==k).title}</a>`).join(''):'<span class="status">دوس على النجمة جنب عنوان أي درس عشان تضيفه هنا.</span>'}</div>
  <h2>📝 ملاحظاتي</h2><div class="panel">${nk.length?'<ul class="mlist">'+nk.map(k=>`<li><a href="#/lesson/${k}">${LESSONS.find(l=>l.id==k).title}</a><small>${esc(cut(notes[k],160))}</small></li>`).join('')+'</ul>':'<span class="status">لسه مفيش ملاحظات. تقدر تكتب ملاحظة تحت أي درس.</span>'}</div>
  <h2>📲 التطبيق والأوفلاين</h2><div class="panel"><div id="instbox"></div><p class="status">على Android: من قائمة Chrome اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية». على iPhone: زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».</p>
  <p>الدروس بتشتغل بدون إنترنت بعد أول فتح. عشان الكود كمان يشتغل أوفلاين، حمّل المكتبات مرة واحدة (حجمها كبير، يفضّل واي فاي):</p><button class="lnk alt" id="offb">📥 جهّز المكتبات للأوفلاين</button> <span class="status" id="offm">${S.get('offline',false)?'✅ اتجهزت قبل كده':''}</span></div>
  <h2>💾 نسخة احتياطية</h2><div class="panel"><p class="status">تقدمك محفوظ على الجهاز ده بس. نزّل نسخة عشان تنقله لجهاز تاني أو تحميه.</p><button class="lnk" id="bk">⬇ تنزيل نسخة</button><label class="lnk alt" style="cursor:pointer">⬆ استرجاع نسخة<input type="file" id="rs" accept=".json,application/json" hidden></label></div>`;
  $('#goalsel').onchange=e=>{S.set('goal',+e.target.value)};
  $('#nm').onchange=e=>S.set('name',e.target.value.trim());
  $('#instbox').appendChild(instBtn());
  $('#offb').onclick=async()=>{const m=$('#offm');m.textContent='جاري التحميل… ممكن ياخد كام دقيقة';try{const py=await loadPy();await py.loadPackage(['numpy','pandas','matplotlib','scikit-learn','sqlite3']);S.set('offline',true);m.textContent='✅ تمام. الكود هيشتغل بدون إنترنت'}catch(e){m.textContent='⚠️ '+e.message}};
  $('#bk').onclick=()=>{const o={};KEYS.forEach(k=>{const v=S.get(k,null);if(v!==null)o[k]=v});download('python-learn-backup.json',JSON.stringify(o),'application/json')};
  $('#rs').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(!o.prog)throw 0;KEYS.forEach(k=>{if(k in o)S.set(k,o[k])});alert('تم الاسترجاع ✅');location.hash='#/';location.reload()}catch(_){alert('الملف ده مش نسخة صحيحة')}};r.readAsText(f)};
}

// ---------- routing ----------
function post(){
  markTab();const h=location.hash;let m;
  if(h==='#/playground')playground();
  else if(h==='#/placement')placement();
  else if(h==='#/me')me();
  else if(m=h.match(/^#\/cert\/(\w+)/))certPage(m[1]);
  else if(m=h.match(/^#\/lesson\/(\d+)/))decLesson(m[1]);
  else if(h===''||h==='#/'||h==='#')decHome();
}
addEventListener('hashchange',post);post();
})();
