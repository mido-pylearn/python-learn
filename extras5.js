// Step-by-step lessons, mental-model boxes, reference solutions, level exams, weekly plan. Original implementation of common learning-app patterns.
(function(){
const $=s=>document.querySelector(s);
const J=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch{return d}};
const S=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const P=id=>(J('prog',{})[id])||{};
const lvN=l=>+(l.level.match(/\d+/)||[0])[0];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const MM={
1:'البرنامج زي وصفة طبخ: سطور مرتبة، والكمبيوتر بينفذها واحد ورا التاني. print هي «قول بصوت عالي».',
2:'المتغير زي علبة عليها اسم. بتحط جواها قيمة، وتقدر تغيّر اللي جواها بعدين، والنوع هو شكل اللي جوا العلبة (رقم، نص، صح/غلط).',
3:'if زي مفترق طرق: بتسأل سؤال إجابته صح أو غلط، وبتختار الطريق على حسب الإجابة. else هو الطريق التاني.',
4:'الحلقة زي ماكينة تصوير: تكرر نفس الشغل على كل ورقة. for لما تعرف عدد المرات، while لما تكرر لحد ما شرط يتحقق.',
5:'الدالة زي ماكينة قهوة: بتدخل لها حاجات (المدخلات)، بتشتغل، وبتطلع لك ناتج (return). اكتبها مرة واستخدمها ألف مرة.',
6:'النص زي قطار والحروف عربياته مرقّمة من الصفر. التقطيع [1:4] معناه: خد العربيات من رقم 1 لحد قبل 4.',
7:'القائمة زي رف كتب: العناصر مترتبة ولكل واحد رقم مكان، وتقدر تضيف وتشيل وتبدّل الكتب.',
8:'tuple زي بطاقة اتطبعت: مينفعش تتعدل. set زي كيس بلي: مفيهوش ترتيب ومفيش تكرار.',
9:'القاموس زي دليل التليفون: بتدوّر بالاسم (المفتاح) فتطلع لك الرقم (القيمة) على طول من غير ما تقلّب كل الصفحات.',
10:'List comprehension هي طريقة تكتب بيها «حلقة + شرط + تجميع» في سطر واحد، زي ما تقول: هات لي مربعات كل الأرقام الزوجية.',
11:'*args زي حقيبة تقبل أي عدد من الحاجات، و lambda دالة صغيرة من غير اسم لمرة واحدة.',
12:'try/except زي شبكة الأمان في السيرك: لو حصل خطأ، بدل ما البرنامج يقع، بتمسكه وتتصرف.',
13:'الملف زي كراسة: لازم تفتحها (open) قبل ما تقرا أو تكتب، وتقفلها بعدين. with بتقفلها لوحدها.',
14:'الوحدة (module) زي علبة أدوات جاهزة: بتعمل import وتاخد منها الأداة اللي محتاجها بدل ما تصنعها من الأول.',
15:'الكلاس زي قالب بسكوت، والكائنات هي البسكوت اللي بيطلع منه. كل واحدة ليها خصائص وأفعال.',
16:'الوراثة زي الابن اللي بياخد صفات أبوه وتقدر تضيف عليها أو تعدّل فيها.',
17:'الدوال اللي بتبدأ وتنتهي بـ __ زي أزرار سرية، بايثون بتضغطها لوحدها لما تعمل print أو + على الكائن بتاعك.',
18:'الـ generator زي صنبور بيجيب المية نقطة نقطة لما تطلب، مش بيملا حوض كامل في الذاكرة قبل ما تحتاجه.',
19:'الـ decorator زي كيس هدايا: بتلف الدالة بغلاف يضيف لها سلوك (زي القياس أو التسجيل) من غير ما تغيّر الدالة نفسها.',
20:'الـ regex زي بحث بنمط: بدل ما تدوّر على كلمة محددة، بتوصف الشكل (مثلاً: 3 أرقام وبعدها شرطة).',
21:'JSON هو الحاوية اللي بتتبعت بيها البيانات بين البرامج، زي صندوق شحن متفق على شكله بين الطرفين.',
22:'التاريخ في بايثون هو رقم واحد بيمثل لحظة، وبنقدر نطرح منه تاريخ تاني فيطلع لنا الفرق الزمني.',
23:'البحث الخطي زي تدوّر على اسم في كشف من أول سطر، والبحث الثنائي زي تفتح القاموس من النص وتقرر أي نص تكمّل.',
24:'الاستدعاء الذاتي زي العرائس الروسية: كل عروسة جواها عروسة أصغر، لحد ما توصل لأصغر واحدة (الحالة الأساسية).',
25:'assert زي حارس البوابة: بتقول له «أنا متأكد إن ده صح»، ولو غلط بيوقف البرنامج فوراً.',
26:'pip زي متجر تطبيقات للمكتبات، والـ venv زي غرفة نظيفة لكل مشروع عشان المكتبات متتلخبطش.',
40:'المتغير جوه الدالة زي ورقة على مكتبك الخاص، والمتغير العام زي سبورة الفصل. وقائمة بتتعدل من أكتر من مكان هي نسخة واحدة عليها كذا اسم.',
42:'with زي الباب اللي بيقفل نفسه وراك: أي مورد فتحته (ملف، اتصال) بيتقفل صح حتى لو حصل خطأ.',
43:'قاعدة البيانات زي ملف إكسل كبير جداً، وSQL هي لغة بتسأل بيها أسئلة زي «هات لي كل الطلاب اللي درجتهم فوق 90».',
45:'asyncio زي طباخ ماهر: بيحط الأكل على النار وبدل ما يقف يتفرج، يقطّع الخضار لحد ما يخلص.',
47:'NumPy بتخلّيك تعمل عملية على آلاف الأرقام مرة واحدة، زي ما تقول لكل الفصل «اتقدموا خطوة» بدل ما تقول لكل طالب لوحده.',
48:'جدول pandas زي ورقة إكسل، وكل عمود فيها قائمة، وبتفلتر وتجمع وتحسب بأوامر بسيطة.',
54:'تعلّم الآلة زي تدريب طفل: تورّيه أمثلة كتير بإجاباتها، وبعدين يخمّن الإجابة لأمثلة جديدة.',
60:'المكدس زي طبق فوق طبق: آخر طبق حطيته هو أول واحد تاخده. الطابور زي طابور الفرن: اللي جه الأول يخدم الأول.',
61:'القائمة المترابطة زي لعبة البحث عن الكنز: كل ورقة بتقولك فين الورقة اللي بعدها.',
62:'الشجرة زي شجرة العيلة: جد ثم أبناء ثم أحفاد. وشجرة البحث الثنائية بتقسم الاختيارات نصين في كل خطوة.',
63:'الرسم (Graph) زي خريطة مترو: محطات وخطوط بينها. BFS بتفتش الأقرب الأول، و DFS بتغوص في طريق لحد الآخر.',
64:'البرمجة الديناميكية زي ما تكتب نتيجة حسابك على ورقة جنبك، فمتعيدش حساب نفس الحاجة مرتين.',
65:'Big-O بتقيس إزاي الوقت بيكبر لما الداتا تكبر. والـ heap زي طابور VIP: الأهم بيطلع الأول.',
76:'match/case زي موظف استقبال بيوجهك لمكتبك حسب شكل ورقتك مش بس اسمك.',
77:'argparse زي موظف شباك بيستلم منك الاستمارة، يتأكد من البيانات، ويقولك لو ناقصك حاجة.',
78:'float زي مسطرة بتقيس بالتقريب، و Decimal زي ميزان ذهب بيحسب بدقة. للفلوس استخدم الميزان.',
79:'النص زي رسالة بالعربي، وbytes هي نفس الرسالة بعد ما اتحولت لشفرة مورس. UTF-8 هو دليل التحويل المتفق عليه.',
80:'duck typing: مش مهم مين أبوك، المهم تعرف تعمل المطلوب. زي سواق مش مهم نوع عربيته، المهم يعرف يسوق.'
};
const css=document.createElement('style');css.textContent=`
.mm{background:linear-gradient(135deg,rgba(55,118,171,.12),rgba(255,212,59,.18));border-inline-start:4px solid var(--accent)}
.stepbar{position:fixed;bottom:0;left:0;right:0;z-index:20;background:var(--card);border-top:1px solid var(--line);padding:10px 14px;display:flex;gap:10px;align-items:center;justify-content:center;box-shadow:0 -4px 14px #0002}
.stepbar button{padding:9px 16px;border:0;border-radius:10px;background:#3776ab;color:#fff;font:inherit;cursor:pointer}.stepbar button:disabled{opacity:.4;cursor:default}
.stepbar .dots{display:flex;gap:5px;flex-wrap:wrap;justify-content:center;max-width:55vw}.stepbar .dots i{width:9px;height:9px;border-radius:50%;background:var(--line)}.stepbar .dots i.on{background:#f59f00}.stepbar .dots i.cur{background:#3776ab;transform:scale(1.4)}
.stepbtn{padding:6px 12px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--text);font:inherit;cursor:pointer;margin:6px 0}
.refbtn{margin-top:8px;padding:6px 12px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--text);font:inherit;cursor:pointer}
.refbox{margin-top:8px;background:#0f172a;color:#e8ecf5;padding:12px;border-radius:10px;direction:ltr;text-align:left;white-space:pre-wrap;font-family:'JetBrains Mono',monospace;font-size:14px}
.ex5{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 16px;margin:14px 0}
.ex5 .rw{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-top:1px solid var(--line)}
.ex5 a.b,.pl a.b,.pl button,.exm button.go{padding:8px 14px;border-radius:10px;border:0;background:#3776ab;color:#fff;text-decoration:none;cursor:pointer;font:inherit;display:inline-block}
.pl .day{border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:8px 0;background:var(--card)}.pl .day.today{border-color:#f59f00;box-shadow:0 0 0 2px #f59f0044}
.pl .day .ls a{display:block;padding:4px 0;color:var(--text)}.pl label{display:block;margin:10px 0 4px;font-weight:700}
.pl .opts{display:flex;gap:8px;flex-wrap:wrap}.pl .opts button{background:var(--card);color:var(--text);border:1px solid var(--line)}.pl .opts button.sel{background:#3776ab;color:#fff;border-color:#3776ab}
.onb{background:linear-gradient(135deg,#fff4c2,#ffe8a1);color:#1d2433;border-radius:14px;padding:12px 16px;margin:14px 0;display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}`;
document.head.appendChild(css);
// ---------- mental model + reference solutions + step mode ----------
let SOLS=window.SOLS||{};
function lessonEnhance(id){
  const app=$('#app');if(!app||!$('#b1')||app.dataset.e5===id)return;app.dataset.e5=id;
  if(MM[id]&&!$('#mm'))$('#b1').insertAdjacentHTML('beforebegin',`<div class="card mm" id="mm">🧠 <b>الصورة الذهنية:</b> ${MM[id]}</div>`);
  // reference solutions
  [...document.querySelectorAll('#exs > .card')].forEach((c,i)=>{
    const sol=SOLS[id+'.'+i];if(!sol)return;
    const btn=document.createElement('button');btn.className='refbtn';btn.textContent='👀 الحل المرجعي';
    const box=document.createElement('div');let warned=false;
    btn.onclick=()=>{
      const passed=(c.querySelector('b')?.textContent||'').includes('✅');
      if(box.innerHTML){box.innerHTML='';btn.textContent='👀 الحل المرجعي';return}
      if(!passed&&!warned){warned=true;btn.textContent='جرّب الأول! اضغط تاني لو عايز تشوف الحل';return}
      box.innerHTML='<div class="status" style="margin-top:8px">'+(passed?'حلك نجح. قارنه بالحل المرجعي، فيه أكتر من طريقة صح:':'حل مرجعي. حاول تفهمه ثم اكتبه بنفسك:')+'</div><pre class="refbox">'+esc(sol)+'</pre>';btn.textContent='إخفاء الحل'};
    c.appendChild(btn);c.appendChild(box)});
  // step mode toggle
  const stt=app.querySelector('div.status');
  const tg=document.createElement('button');tg.className='stepbtn';tg.id='stepTg';
  const on=()=>!!app.querySelector('.stepbar');
  const sync=()=>{tg.textContent=on()?'📖 اعرض الدرس كله':'🪜 وضع خطوة بخطوة'};
  tg.onclick=()=>{if(on()){stopSteps();S('stepmode',false)}else{startSteps();S('stepmode',true)}sync()};
  (stt||app.firstChild).after(tg);sync();
  if(J('stepmode',false)){startSteps();sync()}
}
let groups=[],cur=0;
function startSteps(){
  const app=$('#app');if(!$('#b1'))return;
  const kids=[...app.children];groups=[];let g=[];
  const push=()=>{if(g.length)groups.push({els:g,label:''});g=[]};
  let phase=0,exCards=[];
  for(const el of kids){
    if(el.classList.contains('stepbar')||el.id==='stepTg')continue;
    const tag=el.tagName,isH2=tag==='H2';
    if(phase===0){
      if(el.id==='ex1'){push();g=[el];groups.push({els:g,label:'جرّب الأمثلة'});g=[];phase=1;continue}
      if(el.matches('a.status,h1')||el===app.querySelector('div.status'))continue;
      g.push(el);continue}
    if(el.classList.contains('nav')||el.id==='exs')continue;
    if(el.classList.contains('note')){push();groups.push({els:[el],label:'ملاحظة'});continue}
    if(isH2&&/تمارين/.test(el.textContent)){push();phase=2;continue}
    if(isH2&&/اختبار/.test(el.textContent)){push();phase=3;g=[el];continue}
    if(el.id==='quiz'){g.push(el);groups.push({els:g,label:'اختبار'});g=[];phase=4;continue}
    if(phase===4){groups[groups.length-1].els.push(el);continue}
    if(phase===1){g.push(el);continue}
  }
  push();
  // insert exercises before quiz group
  const exs=[...document.querySelectorAll('#exs > .card')].map((c,i)=>({els:[c],label:'تمرين '+(i+1),ex:true}));
  const qi=groups.findIndex(x=>x.label==='اختبار');
  groups.splice(qi<0?groups.length:qi,0,...exs);
  groups.forEach((x,i)=>{if(!x.label)x.label=i===0?'الشرح':'تابع الشرح'});
  const hdr=[...app.querySelectorAll('h2')].find(h=>/تمارين/.test(h.textContent));
  if(hdr){hdr.dataset.step='1'}
  const bar=document.createElement('div');bar.className='stepbar';app.appendChild(bar);app.style.paddingBottom='80px';
  cur=0;showStep();
}
function showStep(){
  const app=$('#app'),bar=app.querySelector('.stepbar');if(!bar)return;
  const all=new Set();groups.forEach(x=>x.els.forEach(e=>all.add(e)));
  all.forEach(e=>e.style.display='none');
  const hdr=[...app.querySelectorAll('h2')].find(h=>/تمارين/.test(h.textContent));if(hdr)hdr.style.display=groups[cur]?.ex?'':'none';
  groups[cur].els.forEach(e=>e.style.display='');
  bar.innerHTML=`<button id="sp">→ السابق</button><div style="text-align:center"><div class="dots">${groups.map((_,i)=>`<i class="${i<cur?'on':''} ${i===cur?'cur':''}"></i>`).join('')}</div><small class="status">${cur+1} / ${groups.length} · ${groups[cur].label}</small></div><button id="sn">${cur===groups.length-1?'خلصت 🎉':'التالي ←'}</button>`;
  $('#sp').disabled=cur===0;
  $('#sn').onclick=()=>{if(cur<groups.length-1){cur++;showStep();scrollTo(0,0)}else{const n=document.querySelector('.nav a:last-child');if(n&&n.href)location.href=n.href}};
  $('#sp').onclick=()=>{if(cur>0){cur--;showStep();scrollTo(0,0)}};
}
function stopSteps(){
  const app=$('#app');app.querySelector('.stepbar')?.remove();app.style.paddingBottom='';
  [...app.children].forEach(e=>e.style.display='');
  app.querySelectorAll('#exs > .card').forEach(e=>e.style.display='');groups=[];
}
// ---------- level exams ----------
const levels=()=>{const m={};LESSONS.forEach(l=>{m[lvN(l)]=l.level});return Object.keys(m).map(Number).sort((a,b)=>a-b).map(n=>({n,title:m[n]}))};
const shuf=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
function examCard(){
  const ex=J('exams',{});
  const el=document.createElement('div');el.className='ex5';el.id='exm5';
  el.innerHTML=`<b>🛡️ اختبارات المستويات</b> <small class="status">· 10 أسئلة، النجاح من 70% ويدّيك 100 XP</small>`+levels().map(L=>{
    const ls=LESSONS.filter(l=>lvN(l)===L.n),d=ls.filter(l=>P(l.id).done).length,e=ex[L.n];
    return `<div class="rw"><span>${L.title.replace(/^المستوى \d+: /,'')} <small class="status">(${d}/${ls.length} دروس)${e?` · أفضل نتيجة ${e.best}% ${e.pass?'✅':''}`:''}</small></span><a class="b" href="#/exam/${L.n}">${e?.pass?'أعد':'ابدأ'}</a></div>`}).join('');
  return el;
}
function exam(n){
  const ls=LESSONS.filter(l=>lvN(l)===n),title=(levels().find(x=>x.n===n)||{}).title||'';
  const pool=[];ls.forEach(l=>(l.quiz||[]).forEach(q=>{const idx=q.o.map((_,k)=>k).sort(()=>Math.random()-.5);pool.push({q:q.q,o:idx.map(k=>q.o[k]),a:idx.indexOf(q.a),l:l.id,t:l.title})}));
  const picks=shuf(pool).slice(0,10);const app=$('#app');
  if(!picks.length){app.innerHTML='<a href="#/" class="status">← رجوع</a><div class="card">مفيش أسئلة للمستوى ده.</div>';return}
  let i=0,right=0;const wrong=[];
  const step=()=>{
    if(i>=picks.length){
      const pct=Math.round(right/picks.length*100),pass=pct>=70,ex=J('exams',{}),old=ex[n]||{best:0,pass:false};
      ex[n]={best:Math.max(old.best,pct),pass:old.pass||pass,at:Date.now()};S('exams',ex);
      app.innerHTML=`<div class="card pq"><h1>${pass?'🏆 نجحت في الاختبار':'💪 قربت، حاول تاني'}</h1><p>${title}<br>نتيجتك ${right} من ${picks.length} (${pct}%).${pass&&!old.pass?' كسبت 100 XP.':''}</p>${wrong.length?'<b>راجع الدروس دي:</b><ul>'+[...new Map(wrong.map(w=>[w.l,w])).values()].map(w=>`<li><a href="#/lesson/${w.l}">${w.t}</a></li>`).join('')+'</ul>':'<p>كل إجاباتك صح!</p>'}<p><a class="btn" href="#/exam/${n}" style="display:inline-block;text-decoration:none">اختبار جديد</a> <a href="#/" class="status">الرئيسية</a></p></div>`;return}
    const q=picks[i];
    app.innerHTML=`<a href="#/" class="status">← خروج</a><div class="card pq"><div class="status">${title} · سؤال ${i+1} من ${picks.length}</div><div style="height:6px;background:var(--line);border-radius:4px;margin:6px 0"><i style="display:block;height:100%;width:${i/picks.length*100}%;background:#f59f00;border-radius:4px"></i></div><h3>${q.q}</h3>${q.o.map((o,j)=>`<button class="opt" data-j="${j}">${o}</button>`).join('')}<div id="pf"></div></div>`;
    app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
      const j=+b.dataset.j;app.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(+x.dataset.j===q.a)x.classList.add('right')});
      if(j===q.a)right++;else{b.classList.add('wrong');wrong.push(q)}
      $('#pf').innerHTML=`<p>${j===q.a?'✅ صح!':'❌ غلط'}</p><button class="btn" id="nx">${i+1<picks.length?'التالي':'النتيجة'}</button>`;
      $('#nx').onclick=()=>{i++;step()}});
  };step();
}
// ---------- onboarding + weekly plan ----------
const GOALS={web:['🌐 تطوير ويب',[26,50,51,68,69,71,55]],data:['📊 تحليل بيانات وذكاء اصطناعي',[47,48,49,58,59,54]],auto:['⚙️ أتمتة الشغل',[72,73,77,50,52,55]],games:['🎮 ألعاب وتطبيقات',[53,75,32,28]],gen:['🧭 تعلّم عام',[]]};
function buildPlan(a){
  const undone=l=>!P(l.id).done;const ORD=[...LESSONS].sort((x,y)=>lvN(x)-lvN(y)||x.id-y.id);
  let q=[];
  if(a.exp!=='pro')q.push(...ORD.filter(l=>lvN(l)<=3&&undone(l)));
  q.push(...GOALS[a.goal][1].map(id=>LESSONS.find(l=>l.id===id)).filter(l=>l&&undone(l)));
  q.push(...ORD.filter(undone));q=[...new Map(q.map(l=>[l.id,l])).values()];
  const days=a.days,sel=new Set(Array.from({length:days},(_,i)=>Math.floor(i*7/days)));
  const plan=[];
  for(let d=0;d<7;d++){
    if(!sel.has(d)){plan.push([]);continue}
    let used=0;const day=[];
    while(q.length&&(day.length===0||used+q[0].mins<=a.min*1.25)){const l=q.shift();day.push(l.id);used+=l.mins}
    plan.push(day)}
  return plan;
}
function planPage(){
  const app=$('#app');let a=J('plan',null)?.a||{exp:'zero',goal:'gen',min:30,days:5};
  const wd=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  const form=()=>{app.innerHTML=`<a href="#/" class="status">← الرئيسية</a><h1>📅 خطتي الأسبوعية</h1><div class="pl card">
  <label>خبرتك في البرمجة؟</label><div class="opts" data-k="exp">${[['zero','مبتدئ من الصفر'],['some','عندي فكرة بسيطة'],['pro','اتعلمت لغة تانية']].map(o=>`<button data-v="${o[0]}" class="${a.exp===o[0]?'sel':''}">${o[1]}</button>`).join('')}</div>
  <label>هدفك؟</label><div class="opts" data-k="goal">${Object.entries(GOALS).map(([k,v])=>`<button data-v="${k}" class="${a.goal===k?'sel':''}">${v[0]}</button>`).join('')}</div>
  <label>وقتك في اليوم؟</label><div class="opts" data-k="min">${[15,30,60,90].map(m=>`<button data-v="${m}" class="${a.min===m?'sel':''}">${m} دقيقة</button>`).join('')}</div>
  <label>كام يوم في الأسبوع؟</label><div class="opts" data-k="days">${[3,5,7].map(m=>`<button data-v="${m}" class="${a.days===m?'sel':''}">${m} أيام</button>`).join('')}</div>
  <p><button id="mk">✨ اعمل خطتي</button></p></div>`;
    app.querySelectorAll('.opts').forEach(o=>o.querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=o.dataset.k;a[k]=isNaN(b.dataset.v)?b.dataset.v:+b.dataset.v;o.querySelectorAll('button').forEach(x=>x.classList.remove('sel'));b.classList.add('sel')}));
    $('#mk').onclick=()=>{S('plan',{a,start:ymd(new Date()),days:buildPlan(a),t:Date.now()});S('onb',1);view()}};
  const view=()=>{
    const pl=J('plan',null);if(!pl)return form();
    const st=new Date(pl.start+'T00:00:00'),td=ymd(new Date());let tot=0,dn=0;
    const rows=pl.days.map((ids,i)=>{const d=new Date(st);d.setDate(d.getDate()+i);ids.forEach(id=>{tot++;if(P(id).done)dn++});
      return `<div class="day ${ymd(d)===td?'today':''}"><b>${wd[d.getDay()]}</b> <small class="status">${ymd(d)}${ymd(d)===td?' · النهاردة':''}</small>${ids.length?`<div class="ls">${ids.map(id=>{const l=LESSONS.find(x=>x.id===id);return `<a href="#/lesson/${id}">${P(id).done?'✅':'📘'} ${l.title} <small class="status">${l.mins} د</small></a>`}).join('')}<small class="status">⚡ وأنهي اليوم بـ <a href="#/practice" style="display:inline">تمرين سريع</a></small></div>`:'<div class="status">يوم راحة 😴</div>'}</div>`}).join('');
    app.innerHTML=`<a href="#/" class="status">← الرئيسية</a><h1>📅 خطتي الأسبوعية</h1><div class="pl"><div class="card">${GOALS[pl.a.goal][0]} · ${pl.a.min} دقيقة × ${pl.a.days} أيام<div style="height:10px;background:var(--line);border-radius:6px;overflow:hidden;margin:8px 0"><i style="display:block;height:100%;width:${tot?Math.round(dn/tot*100):0}%;background:linear-gradient(90deg,#ffd43b,#f59f00)"></i></div><small class="status">خلّصت ${dn} من ${tot} دروس الأسبوع ده</small></div>${rows}<p><button id="ed">✏️ عدّل إجاباتي واعمل خطة جديدة</button></p></div>`;
    $('#ed').onclick=form};
  view();
}
function homeAdd(tries=0){
  const x=$('#xpc')||$('#app .hero');if(!x){if(tries<10)setTimeout(()=>homeAdd(tries+1),200);return}
  if($('#exm5'))return;
  const pl=J('plan',null);let ins=x;
  const b=document.createElement('div');
  if(!pl&&!J('onb',0)){b.className='onb';b.innerHTML='<span>👋 أول مرة هنا؟ جاوب على 4 أسئلة وخد خطة أسبوعية على مقاسك.</span><a class="b" style="padding:8px 14px;border-radius:10px;background:#1d2433;color:#fff;text-decoration:none" href="#/plan">اعمل خطتي</a>'}
  else{b.className='ex5';b.id='plan5';b.innerHTML=`<b>📅 خطتي الأسبوعية</b> <a class="b" href="#/plan" style="float:left">${pl?'افتح الخطة':'اعمل خطة'}</a>`}
  ins.after(b);b.after(examCard());
}
function post(){
  const h=location.hash,m=h.match(/^#\/lesson\/(\d+)/);
  document.querySelectorAll('.stepbar').forEach(e=>{if(!m)e.remove()});
  if(m){const id=m[1];setTimeout(()=>lessonEnhance(id),80)}
  else if(h==='#/plan')setTimeout(planPage,60);
  else if(h.startsWith('#/exam/'))setTimeout(()=>exam(+h.split('/')[2]),60);
  else if(h===''||h==='#/'||h==='#')setTimeout(()=>homeAdd(),700);
}
addEventListener('hashchange',()=>{const a=$('#app');if(a){a.dataset.e5='';a.style.paddingBottom=''}post()});setTimeout(post,800);
})();
