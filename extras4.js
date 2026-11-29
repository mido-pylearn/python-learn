// XP + levels, daily quests, quick practice, share card. Ideas from habit-based learning apps; original implementation.
(function(){
const $=s=>document.querySelector(s);
const J=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch{return d}};
const S=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>ymd(new Date());
const TITLES=['مبتدئ','متحمّس','مستكشف','مبرمج صغير','مطوّر','محترف','خبير','أستاذ','أسطورة','ملك بايثون'];
const start=L=>50*L*(L-1);
function stats(){
  const prog=J('prog',{}),lb=J('lb',{}),qp=J('qp',{right:0,total:0});
  let done=0,ex=0,quiz=0;
  for(const id in prog){const p=prog[id]||{};if(p.done)done++;ex+=Object.values(p.ex||{}).filter(Boolean).length;quiz+=p.quiz||0}
  let ch=0;for(const u in lb)ch+=Object.keys(lb[u].solved||{}).length;
  const xp=done*50+ex*10+quiz*3+ch*25+qp.right*3+qp.total+Object.values(J('exams',{})).filter(e=>e&&e.pass).length*100;
  let L=1;while(start(L+1)<=xp)L++;
  return{xp,done,ex,ch,L,title:TITLES[Math.min(L-1,TITLES.length-1)],from:start(L),to:start(L+1),qp}
}
function dayCount(k){const d=J('days',{})[today()]||{};return d[k]||0}
function bumpDay(k,n){const d=J('days',{}),t=today();d[t]??={};d[t][k]=(d[t][k]||0)+n;S('days',d)}
const QUESTS=[['📘','خلّص درس واحد',()=>dayCount('les')>=1],['✍️','حل تمرينين',()=>dayCount('ex')>=2],['⚡','تمرين سريع (5 أسئلة)',()=>dayCount('qp')>=5]];
const css=document.createElement('style');css.textContent=`
.xpc{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 16px;margin:14px 0}
.xpc .lv{font-size:1.15rem;font-weight:700}.xpc .xb{height:10px;background:var(--line);border-radius:6px;overflow:hidden;margin:8px 0}
.xpc .xb i{display:block;height:100%;background:linear-gradient(90deg,#ffd43b,#f59f00)}
.xpc .qs{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.xpc .q{padding:6px 10px;border-radius:10px;border:1px solid var(--line);font-size:.9rem}
.xpc .q.ok{background:#d3f9d8;color:#0b5d1e;border-color:#8ce99a}
.xpc .row{display:flex;gap:8px;flex-wrap:wrap}.xpc a.b,.xpc button{padding:8px 14px;border-radius:10px;border:0;background:#3776ab;color:#fff;text-decoration:none;cursor:pointer;font:inherit}
.xpc button.alt{background:#e5e8ee;color:#1d2433}
.pq .opt{display:block;width:100%;text-align:start;margin:6px 0;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:inherit;cursor:pointer;font:inherit}
.pq .opt.right{background:#d3f9d8;border-color:#51cf66;color:#0b5d1e}.pq .opt.wrong{background:#ffe3e3;border-color:#ff6b6b;color:#a61e1e}
.toast4{position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:#1d2433;color:#fff;padding:12px 18px;border-radius:12px;z-index:99;box-shadow:0 4px 16px #0006}`;
document.head.appendChild(css);
function card(){
  const s=stats(),pct=Math.round((s.xp-s.from)/(s.to-s.from)*100);
  const el=document.createElement('div');el.className='xpc';el.id='xpc';
  el.innerHTML=`<div class="lv">⭐ المستوى ${s.L}: ${s.title} <small class="status">· ${s.xp} نقطة XP</small></div><div class="xb"><i style="width:${pct}%"></i></div><small class="status">باقي ${s.to-s.xp} نقطة للمستوى ${s.L+1}</small>
  <b style="display:block;margin-top:8px">مهام النهاردة</b><div class="qs">${QUESTS.map(q=>`<span class="q ${q[2]()?'ok':''}">${q[2]()?'✅':q[0]} ${q[1]}</span>`).join('')}</div>
  <div class="row"><a class="b" href="#/practice">⚡ تمرين سريع</a><button class="alt" id="shr">📤 شارك تقدمي</button></div>`;
  return el;
}
function home(){
  if($('#xpc'))return;const h=$('#app .hero');if(!h)return;h.after(card());
  $('#shr').onclick=share;
}
// ---- quick practice ----
function practice(){
  const pool=[];LESSONS.forEach(l=>(l.quiz||[]).forEach(q=>{const idx=q.o.map((_,k)=>k).sort(()=>Math.random()-.5);pool.push({q:q.q,o:idx.map(k=>q.o[k]),a:idx.indexOf(q.a),l:l.id,t:l.title})}));
  const picks=pool.sort(()=>Math.random()-.5).slice(0,5);let i=0,right=0;
  const app=$('#app');
  const step=()=>{
    if(i>=picks.length){
      const qp=J('qp',{right:0,total:0});qp.right+=right;qp.total+=picks.length;S('qp',qp);bumpDay('qp',picks.length);
      app.innerHTML=`<div class="card pq"><h1>⚡ خلّصت التمرين</h1><p>نتيجتك ${right} من ${picks.length}. كسبت ${right*3+picks.length} XP.</p><p><a class="btn" href="#/practice" style="display:inline-block;text-decoration:none">تمرين تاني</a> <a href="#/">الرئيسية</a></p></div>`;return}
    const q=picks[i];
    app.innerHTML=`<a href="#/" class="status">← خروج</a><div class="card pq"><div class="status">سؤال ${i+1} من ${picks.length} · من درس: ${q.t}</div><div class="xb" style="height:6px;background:var(--line);border-radius:4px;margin:6px 0"><i style="display:block;height:100%;width:${i/picks.length*100}%;background:#3776ab"></i></div><h3>${q.q}</h3>${q.o.map((o,j)=>`<button class="opt" data-j="${j}">${o}</button>`).join('')}<div id="pf"></div></div>`;
    app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
      const j=+b.dataset.j;app.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(+x.dataset.j===q.a)x.classList.add('right')});
      if(j===q.a)right++;else b.classList.add('wrong');
      $('#pf').innerHTML=`<p>${j===q.a?'✅ صح!':'❌ الإجابة الصحيحة متعلّمة بالأخضر.'} <a href="#/lesson/${q.l}">راجع الدرس</a></p><button class="btn" id="nx">${i+1<picks.length?'التالي':'النتيجة'}</button>`;
      $('#nx').onclick=()=>{i++;step()}});
  };
  step();
}
// ---- share card (drawn locally on a canvas, nothing is uploaded) ----
async function share(){
  const s=stats(),c=document.createElement('canvas');c.width=1080;c.height=1080;const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,1080,1080);gr.addColorStop(0,'#2b5b87');gr.addColorStop(1,'#3776ab');g.fillStyle=gr;g.fillRect(0,0,1080,1080);
  g.fillStyle='#ffd43b';g.fillRect(0,0,1080,16);g.textAlign='center';g.direction='rtl';
  const name=J('name','')||'متعلّم بايثون';
  g.fillStyle='#fff';g.font='bold 64px sans-serif';g.fillText('رحلتي في تعلّم بايثون',540,170);
  g.font='bold 46px sans-serif';g.fillText(name,540,260);
  g.fillStyle='#ffd43b';g.font='bold 150px sans-serif';g.fillText('⭐ '+s.L,540,470);
  g.fillStyle='#fff';g.font='bold 60px sans-serif';g.fillText('المستوى: '+s.title,540,560);
  g.font='46px sans-serif';
  const streak=(()=>{const d=J('days',{});let n=0,t=new Date();while(d[ymd(t)]){n++;t.setDate(t.getDate()-1)}return n})();
  [['📘 دروس مخلّصة',s.done+' / '+LESSONS.length],['✍️ تمارين صح',s.ex],['🔥 أيام متتالية',streak],['💎 نقاط XP',s.xp]].forEach((r,k)=>{g.textAlign='right';g.fillText(r[0],900,680+k*80);g.textAlign='left';g.fillText(String(r[1]),180,680+k*80)});
  g.textAlign='center';g.fillStyle='#cfe3f5';g.font='36px sans-serif';g.fillText('mido-pylearn.github.io/python-learn',540,1030);
  c.toBlob(async b=>{
    const f=new File([b],'my-python-progress.png',{type:'image/png'});
    try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'تقدمي في بايثون'});return}}catch(e){if(e.name==='AbortError')return}
    const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='my-python-progress.png';a.click();
  });
}
// ---- level-up toast ----
function toast(m){const t=document.createElement('div');t.className='toast4';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),4500)}
let lastL=J('lvl',0);
function lvl(){const s=stats();if(!lastL){lastL=s.L;S('lvl',s.L);return}if(s.L>lastL){toast('🎉 ارتقيت للمستوى '+s.L+': '+s.title);lastL=s.L;S('lvl',s.L)}}
function post(){const h=location.hash;
  if(h==='#/practice')setTimeout(practice,50);
  else if(h===''||h==='#/'||h==='#')setTimeout(home,500);
  lvl();}
addEventListener('hashchange',post);setTimeout(post,700);setInterval(lvl,5000);
// account page: show level
new MutationObserver(()=>{if(location.hash==='#/account'&&$('#app h1')&&!$('#xpc')&&!$('#acctCard4')){const s=stats();$('#app h1').insertAdjacentHTML('afterend',`<div id="acctCard4" class="card">⭐ المستوى ${s.L}: ${s.title} · ${s.xp} XP</div>`)}}).observe(document.body,{childList:true,subtree:true});
})();
