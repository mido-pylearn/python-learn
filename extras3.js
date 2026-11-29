// Accounts + cross-device sync + community Q&A. Talks to the Cloudflare Worker "pylearn-community" (KV).
(function(){
const API='https://pylearn-community.m26708999.workers.dev';
const KEYS=['prog','notes','bm','days','goal','name','pg','certs','proj','srs','ivcards','place','qp','lvl','lb','exams'];
const $=s=>document.querySelector(s),ls=localStorage;
const J=k=>{try{return JSON.parse(ls.getItem(k))}catch{return null}};
const S=(k,v)=>ls.setItem(k,JSON.stringify(v));
const sess=()=>J('acct');
async function api(p,b){
  const s=sess();
  try{const r=await fetch(API+p,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({...(s?{t:s.t}:{}),...b})});
    const j=await r.json().catch(()=>({error:'خطأ في الرد'}));
    if(r.status===401&&j.auth&&s){ls.removeItem('acct');}
    return r.ok?j:{error:j.error||('خطأ '+r.status),auth:j.auth};
  }catch(e){return{error:'مفيش اتصال بالإنترنت أو السيرفر مش متاح.'}}
}
function merge(a,b){ // a = local, b = remote
  if(a==null)return b; if(b==null)return a;
  if(Array.isArray(a)&&Array.isArray(b)){const seen=new Set(a.map(x=>JSON.stringify(x)));return a.concat(b.filter(x=>!seen.has(JSON.stringify(x))))}
  if(typeof a==='object'&&typeof b==='object'&&!Array.isArray(a)){const o={...b};for(const k in a)o[k]=(k in b)?merge(a[k],b[k]):a[k];return o}
  if(typeof a==='boolean'&&typeof b==='boolean')return a||b;
  if(typeof a==='number'&&typeof b==='number')return Math.max(a,b);
  return a;
}
const snap=()=>{const d={};KEYS.forEach(k=>{const v=J(k);if(v!=null)d[k]=v});return d};
let lastSent='';
async function pull(){
  const r=await api('/sync/get',{});if(r.error)return r;
  const d=r.d||{};KEYS.forEach(k=>{if(k in d){const m=merge(J(k),d[k]);if(JSON.stringify(m)!==JSON.stringify(J(k)))S(k,m)}});
  return push(true);
}
async function push(force){
  if(!sess())return{};const s=JSON.stringify(snap());if(!force&&s===lastSent)return{};
  const r=await api('/sync/put',{d:snap()});if(!r.error){lastSent=s;S('syncAt',Date.now())}return r;
}
setInterval(()=>{if(sess())push(false)},30000);
addEventListener('pagehide',()=>{if(sess())push(false)});
// header link
const th=$('#themeBtn');if(th){const a=document.createElement('a');a.href='#/account';a.className='navlink';a.id='acctLink';a.textContent=sess()?'👤 '+sess().u:'👤 حسابي';th.before(a)}
const upd=()=>{const a=$('#acctLink');if(a)a.textContent=sess()?'👤 '+sess().u:'👤 حسابي'};
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function account(){
  const s=sess(),app=$('#app');
  if(s){
    const at=J('syncAt');
    app.innerHTML=`<h1>👤 حسابي</h1><div class="card"><p>داخل باسم <b>${esc(s.u)}</b></p><p class="status" id="ast">${at?'آخر مزامنة: '+new Date(at).toLocaleString('ar-EG'):'لسه متزامنش'}</p>
    <button class="btn" id="sy">🔄 زامن دلوقتي</button> <button class="btn alt" id="lo">تسجيل خروج</button></div>
    <div class="note">تقدمك (الدروس والتمارين والملاحظات والإعدادات) بيتحفظ على حسابك وبيتزامن بين أجهزتك. الباسورد بيتحفظ مشفّر (PBKDF2) ومحدّش يقدر يشوفه، حتى صاحب الموقع.</div>`;
    $('#sy').onclick=async()=>{$('#ast').textContent='جاري المزامنة…';const r=await pull();$('#ast').textContent=r.error?('⚠️ '+r.error):'✅ تمت المزامنة';if(!r.error)setTimeout(()=>{if(location.hash==='#/account')account()},300)};
    $('#lo').onclick=async()=>{await api('/logout',{});ls.removeItem('acct');upd();account()};
    return;
  }
  app.innerHTML=`<h1>👤 حسابي</h1><p>اعمل حساب مجاني عشان تحفظ تقدمك وتكمل من أي جهاز، وتسأل وتجاوب في أسئلة الدروس. مش لازم إيميل.</p>
  <div class="card"><div class="chips"><button id="tl" class="on">دخول</button><button id="ts">حساب جديد</button></div>
  <label>اسم المستخدم (إنجليزي صغير/أرقام/_ من 3 لـ 20)<input id="au" class="search" autocomplete="username" dir="ltr"></label>
  <label>الباسورد (8 حروف على الأقل)<input id="ap" type="password" class="search" autocomplete="current-password" dir="ltr"></label>
  <button class="btn" id="go">دخول</button> <span class="status" id="am"></span></div>
  <div class="note">لو نسيت الباسورد مفيش استرجاع (لأننا مبنطلبش إيميل)، فاحفظه في مكان آمن. متستخدمش باسورد بتستخدمه في حسابات تانية مهمة.</div>`;
  let mode='login';
  const setm=m=>{mode=m;$('#go').textContent=m==='login'?'دخول':'إنشاء الحساب';$('#tl').classList.toggle('on',m==='login');$('#ts').classList.toggle('on',m!=='login')};
  $('#tl').onclick=()=>setm('login');$('#ts').onclick=()=>setm('signup');
  $('#go').onclick=async e=>{
    const u=$('#au').value.trim().toLowerCase(),p=$('#ap').value,am=$('#am');e.target.disabled=true;am.textContent='جاري…';
    let r;
    if(mode==='signup'){r=await api('/signup',{u,p});if(r.error){am.textContent='⚠️ '+r.error;e.target.disabled=false;return}}
    r=await api('/login',{u,p});
    if(r.error){am.textContent='⚠️ '+r.error;e.target.disabled=false;return}
    S('acct',{u:r.u,t:r.t});upd();am.textContent='جاري مزامنة تقدمك…';
    const q=await pull();if(q.error){am.textContent='⚠️ '+q.error}
    account();
  };
}
// ---- Q&A ----
async function qa(id){
  if(!$('#app')||$('#qa'))return;
  const box=document.createElement('div');box.id='qa';box.className='card';
  box.innerHTML='<h2>💬 أسئلة وأجوبة الدرس</h2><div id="qal" class="status">جاري التحميل…</div><div id="qaf"></div>';
  $('#app').appendChild(box);
  const render=posts=>{
    const top=posts.filter(p=>!p.pa),rep=p=>posts.filter(r=>r.pa===p.id);
    const one=(p,reply)=>`<div class="qap" style="border-top:1px solid #8884;padding:8px 0;${reply?'margin-inline-start:24px':''}"><b>${esc(p.u)}</b> <small class="status">${new Date(p.at).toLocaleDateString('ar-EG')}</small><div style="white-space:pre-wrap">${esc(p.x)}</div><small>${reply?'':`<a href="#" data-r="${p.id}">رد</a> · `}${p.mine?`<a href="#" data-d="${p.id}">مسح</a>`:`<a href="#" data-b="${p.id}">إبلاغ</a>`}</small></div>`;
    $('#qal').className='';$('#qal').innerHTML=top.length?top.map(p=>one(p)+rep(p).map(r=>one(r,1)).join('')).join(''):'<p class="status">مفيش أسئلة لسه. كن أول واحد يسأل!</p>';
    $('#qal').querySelectorAll('a').forEach(a=>a.onclick=async e=>{e.preventDefault();
      if(a.dataset.r){form(a.dataset.r);return}
      const r=await api(a.dataset.d?'/qa/delete':'/qa/report',{l:id,id:a.dataset.d||a.dataset.b});
      if(r.error)alert(r.error);else{render(r.posts);if(a.dataset.b)alert('تم الإبلاغ. الرسالة بتتخفى بعد 3 بلاغات.')}});
  };
  const form=pa=>{
    const f=$('#qaf');
    if(!sess()){f.innerHTML='<p><a href="#/account">سجّل دخول</a> عشان تسأل أو ترد.</p>';return}
    f.innerHTML=`<textarea id="qx" class="search" rows="3" maxlength="500" placeholder="${pa?'اكتب ردك':'اكتب سؤالك عن الدرس'} (بدون روابط)"></textarea><button class="btn" id="qs">${pa?'إرسال الرد':'إرسال'}</button> <span class="status" id="qm"></span>`;
    $('#qs').onclick=async e=>{e.target.disabled=true;const r=await api('/qa/post',{l:id,x:$('#qx').value,pa:pa||undefined});e.target.disabled=false;
      if(r.error){$('#qm').textContent='⚠️ '+r.error;if(r.auth)form(pa);return}
      render(r.posts);form()};
  };
  const r=await api('/qa/list',{l:id});
  if(r.auth||(r.error&&!sess())){$('#qal').innerHTML='<p class="status">سجّل دخول لعرض الأسئلة والمشاركة.</p>';form();return}
  if(r.error){$('#qal').textContent='⚠️ '+r.error;return}
  render(r.posts);form();
}
function post(){
  const h=location.hash,m=h.match(/^#\/lesson\/(\d+)/);
  if(h==='#/account')account();
  else if(m)setTimeout(()=>qa(+m[1]),400);
}
addEventListener('hashchange',post);setTimeout(post,300);
// add account entry to the "more" page
const mo=new MutationObserver(()=>{const a=$('#app');if(a&&/المزيد|🧰/.test(a.querySelector('h1')?.textContent||'')&&!$('#acctCard')&&location.hash==='#/more'){a.insertAdjacentHTML('beforeend','<div id="acctCard" class="card"><a class="lnk" href="#/account">👤 حسابي ومزامنة التقدم</a></div>')}});
mo.observe(document.body,{childList:true,subtree:true});
})();
