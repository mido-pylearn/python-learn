(()=>{
'use strict';
const S=store,D=window.CHALLENGES||[];
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const addDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return ymd(d)};
const TODAY=()=>ymd(new Date());
const cut=(s,n)=>String(s).length>n?String(s).slice(0,n)+'…':String(s);
const css=`
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:12px 0}
.tile{display:block;text-decoration:none;color:var(--text);background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px;text-align:center}
.tile b{display:block;font-size:28px;font-weight:400}.tile small{color:var(--muted)}
.trk{border:1px solid var(--line);border-radius:14px;background:var(--card);padding:14px 16px;margin:12px 0}
.trk h3{margin:0 0 4px}.trk .bar{margin:8px 0}
.trk a.ls{display:inline-block;margin:3px 3px 0 0;padding:3px 10px;border-radius:10px;background:var(--bg);border:1px solid var(--line);color:var(--text);text-decoration:none;font-size:14px}
.trk a.ls.ok{background:#d6f3e8;color:var(--ok);border-color:var(--ok)}
.lvbadge{font-size:12px;padding:1px 8px;border-radius:10px;background:var(--line);color:var(--muted);margin-inline-start:6px}
.cpass{color:var(--ok);font-weight:700}
pre.snip{background:var(--code);color:#e2e8f0;border-radius:10px;padding:12px;direction:ltr;text-align:left;overflow:auto;font-size:14px;white-space:pre}
.step{border:1px solid var(--line);border-radius:14px;background:var(--card);padding:14px 16px;margin:14px 0}
.step h3{margin:0 0 6px}
.rv .opt{display:block;width:100%;text-align:right;margin:6px 0;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--text);font:inherit;cursor:pointer}
.rv .opt.right{border-color:var(--ok);background:rgba(18,128,92,.15)}.rv .opt.wrong{border-color:var(--bad);background:rgba(192,57,43,.15)}
.qa{border:1px solid var(--line);border-radius:12px;background:var(--card);margin:8px 0;padding:10px 14px}
.qa summary{cursor:pointer;font-weight:600}
.lbrow{display:flex;justify-content:space-between;padding:8px 12px;border-bottom:1px solid var(--line)}
.mic.on{background:var(--bad)}
`;
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:css}));

// ---------- tabs: add "more" ----------
const tabs=document.querySelector('.tabs');
if(tabs){tabs.insertAdjacentHTML('beforeend','<a href="#/more"><b>🧰</b>المزيد</a>')}
const MORE=[['#/tracks','🧭','مسارات تعلّم'],['#/projects','🚀','مشاريع خطوة بخطوة'],['#/challenges','🏆','تحديات'],['#/review','🔁','مراجعة'],['#/interview','💼','أسئلة مقابلات'],['#/playground','✍️','ساحة التجربة'],['#/placement','🧭','اختبار المستوى'],['#/me','👤','تقدمي']];

// ---------- tracks ----------
const TRACKS=[
 {id:'data',t:'📊 تحليل البيانات',d:'من أساسيات بايثون لحد pandas والرسوم والمشاريع.',ls:[1,2,3,4,5,6,7,9,10,13,21,47,58,48,59,49,31],ch:['sum_digits','word_freq','top_k']},
 {id:'web',t:'🌐 تطوير الويب (Flask)',d:'أساسيات، كائنات، JSON وAPIs، وبعدين موقع Flask.',ls:[1,2,3,4,5,9,11,12,15,21,26,50,43,51,67,68,69,70,71],ch:['rle','is_anagram']},
 {id:'ai',t:'🤖 الذكاء الاصطناعي',d:'بايثون + NumPy وpandas + مدخل تعلّم الآلة.',ls:[1,2,3,4,5,6,7,9,10,47,58,48,59,49,54,31],ch:['top_k','fib']},
 {id:'auto',t:'⚙️ الأتمتة والسكربتات',d:'ملفات، تعابير نمطية، تواريخ، APIs وسحب بيانات.',ls:[1,2,3,4,5,12,13,14,20,21,22,26,50,52,55,72,73,74],ch:['rle','word_freq']}
 ,{id:'algo',t:'🧠 الخوارزميات وهياكل البيانات',d:'بحث وفرز، stack/queue، قوائم مترابطة، أشجار، رسوم، DP.',ls:[7,9,23,24,60,61,62,63,64,65,66],ch:['top_k','fib','is_anagram']}
 ,{id:'apps',t:'🎮 تطبيقات متنوعة',d:'أمان، صور، ألعاب، أتمتة.',ls:[1,2,3,4,5,72,73,74,75],ch:['rle']}
];
function tracks(){
  $('#app').innerHTML=`<h1>🧭 مسارات التعلّم</h1><p class="status">اختار هدفك وامشي في الدروس بالترتيب. التقدم بيتحسب من دروسك المخلّصة.</p>`+TRACKS.map(t=>{
    const ls=t.ls.map(i=>LESSONS.find(l=>l.id===i)).filter(Boolean),dn=ls.filter(l=>P(l.id).done).length,pct=Math.round(dn/ls.length*100),nx=ls.find(l=>!P(l.id).done);
    return `<div class="trk"><h3>${t.t}</h3><div class="status">${t.d}</div><div class="bar"><i style="width:${pct}%"></i></div><div class="status">${dn} من ${ls.length} درس (${pct}%)</div>
    <div>${ls.map(l=>`<a class="ls ${P(l.id).done?'ok':''}" href="#/lesson/${l.id}">${P(l.id).done?'✓ ':''}${l.title}</a>`).join('')}</div>
    <p>${nx?`<a class="lnk" href="#/lesson/${nx.id}">كمّل: ${nx.title}</a>`:'<b class="cpass">🎉 خلّصت المسار!</b>'} <a class="lnk alt" href="#/challenges">🏆 تحديات تناسب المسار</a></p></div>`}).join('');
}

// ---------- guided projects ----------
const PROJ=[
{id:'bot',t:'🤖 بوت تيليجرام (قائمة مهام)',d:'بوت بيستقبل أوامر /add و /list و /done ويرد عليك. بتبنيه بـ requests من غير مكتبات إضافية.',
 note:'البوت نفسه بيشتغل على جهازك أو سيرفر (محتاج إنترنت وتوكن). اللي بيشتغل هنا في المتصفح هو منطق البوت فقط.',
 steps:[
 {t:'1. اعمل البوت واحصل على التوكن',h:'<p>افتح تيليجرام وكلّم <code>@BotFather</code>، ابعت <code>/newbot</code> واختار اسم. هيديك <b>token</b> شكله طويل.</p><p><b>مهم:</b> التوكن زي كلمة السر. متكتبوش في الكود ولا ترفعه على GitHub. هنحطه في متغير بيئة.</p>',code:'# في الـ terminal (Windows PowerShell):\n$env:BOT_TOKEN="ضع_التوكن_هنا"\n# Linux/Mac:\nexport BOT_TOKEN="ضع_التوكن_هنا"\npip install requests'},
 {t:'2. منطق البوت (شغّله هنا)',h:'<p>نفصل المنطق في دالة <code>handle(chat, text)</code> بترجّع الرد. كده نقدر نختبرها من غير إنترنت.</p>',code:'tasks = {}   # chat_id -> list of tasks\n\ndef handle(chat, text):\n    items = tasks.setdefault(chat, [])\n    text = text.strip()\n    if text.startswith("/add "):\n        items.append(text[5:].strip())\n        return f"اتضافت: {items[-1]}"\n    if text == "/list":\n        if not items:\n            return "القائمة فاضية"\n        return "\\n".join(f"{i+1}. {t}" for i, t in enumerate(items))\n    if text.startswith("/done "):\n        try:\n            return f"اتمسحت: {items.pop(int(text[6:]) - 1)}"\n        except (ValueError, IndexError):\n            return "رقم غلط"\n    return "الأوامر: /add نص ، /list ، /done رقم"\n\nprint(handle(1, "/add اشتري لبن"))\nprint(handle(1, "/add ذاكر بايثون"))\nprint(handle(1, "/list"))\nprint(handle(1, "/done 1"))\nprint(handle(1, "/list"))',run:1},
 {t:'3. وصّله بتيليجرام',h:'<p>تيليجرام بيدّيك الرسائل الجديدة عن طريق <code>getUpdates</code>، وترد بـ <code>sendMessage</code>. احفظ الكود في <code>bot.py</code> (مع دالة handle من الخطوة 2 فوقه).</p>',code:'import os, time, requests\n\nTOKEN = os.environ["BOT_TOKEN"]\nAPI = f"https://api.telegram.org/bot{TOKEN}"\n\ndef main():\n    offset = None\n    while True:\n        r = requests.get(f"{API}/getUpdates", params={"timeout": 30, "offset": offset}, timeout=40).json()\n        for u in r.get("result", []):\n            offset = u["update_id"] + 1\n            msg = u.get("message") or {}\n            if "text" in msg:\n                reply = handle(msg["chat"]["id"], msg["text"])\n                requests.post(f"{API}/sendMessage", json={"chat_id": msg["chat"]["id"], "text": reply}, timeout=15)\n        time.sleep(1)\n\nmain()'},
 {t:'4. خلّيه يفتكر المهام',h:'<p>دلوقتي المهام بتضيع لما البوت يقفل. احفظها في ملف JSON: ضيف الدالتين دول واستدعي <code>save()</code> بعد كل تغيير.</p>',code:'import json, os\nFILE = "tasks.json"\n\ndef load():\n    if os.path.exists(FILE):\n        with open(FILE, encoding="utf-8") as f:\n            return {int(k): v for k, v in json.load(f).items()}\n    return {}\n\ndef save():\n    with open(FILE, "w", encoding="utf-8") as f:\n        json.dump(tasks, f, ensure_ascii=False)\n\ntasks = load()'},
 {t:'5. شغّله وانشره',h:'<ul><li>على جهازك: <code>python bot.py</code> (لازم الجهاز يفضل شغال).</li><li>لو عايزه شغال دايماً: استضافة مجانية أو رخيصة بتدعم تشغيل Python مستمر. شروط الخطط المجانية بتتغير، فشوف موقع الاستضافة قبل ما تختار.</li><li>حط التوكن في إعدادات الاستضافة كمتغير بيئة <code>BOT_TOKEN</code>.</li></ul><p>تطوير: أضف <code>/clear</code>، وتذكير بالوقت، ورد بأزرار.</p>'}]},
{id:'scrape',t:'🛒 متتبّع أسعار',d:'سكربت بيجيب سعر منتج، يقارنه بآخر مرة، وينبّهك لو نزل.',
 note:'سحب البيانات من موقع بيتطلب إنك تراجع شروط الموقع وملف robots.txt. الجزء اللي بيشتغل هنا هو تحليل HTML ومقارنة الأسعار.',
 steps:[
 {t:'1. اختار صفحة مسموح تسحب منها',h:'<p>راجع <code>robots.txt</code> وشروط الموقع، وابدأ بصفحة منتج واحدة. ممكن كمان تجرّب على صفحة بتعملها بنفسك. حدد مكان السعر في الـ HTML (انقر يمين ← Inspect).</p>',code:'pip install requests beautifulsoup4'},
 {t:'2. حمّل الصفحة',h:'<p>اطلب الصفحة بـ requests ومعاها <code>User-Agent</code> واضح، وخلّي بين الطلبات وقت (لا تضغط على الموقع).</p>',code:'import requests\n\nURL = "https://example.com/product/123"   # غيّره\nr = requests.get(URL, headers={"User-Agent": "price-tracker/1.0"}, timeout=15)\nr.raise_for_status()\nhtml = r.text'},
 {t:'3. استخرج السعر (شغّله هنا)',h:'<p>هنا HTML تجريبي. بنستخدم <code>re</code> عشان نسحب الرقم ونحوّله لـ float. على موقع حقيقي استخدم BeautifulSoup: <code>soup.select_one(".price").text</code>.</p>',code:'import re\n\nhtml = \'\'\'<div class="product"><h1>سماعة</h1><span class="price">EGP 1,249.50</span></div>\'\'\'\n\ndef parse_price(html):\n    m = re.search(r\'class="price">[^0-9]*([\\d,]+(?:\\.\\d+)?)\', html)\n    return float(m.group(1).replace(",", "")) if m else None\n\nprint(parse_price(html))',run:1},
 {t:'4. سجّل التاريخ وقارن (شغّله هنا)',h:'<p>بنخزّن كل قراءة في CSV. هنا استخدمنا <code>io.StringIO</code> بدل ملف حقيقي عشان تشتغل في المتصفح؛ على جهازك استبدلها بـ <code>open("prices.csv","a")</code>.</p>',code:'import csv, io, datetime\n\nlog = io.StringIO()\nlog.write("date,price\\n2026-01-01,1300\\n")\n\ndef last_price(f):\n    f.seek(0)\n    rows = list(csv.DictReader(f))\n    return float(rows[-1]["price"]) if rows else None\n\ndef record(f, price):\n    prev = last_price(f)\n    f.seek(0, 2)\n    f.write(f"{datetime.date.today()},{price}\\n")\n    return prev\n\nprev = record(log, 1249.5)\nprint("السعر السابق:", prev)\nprint("نزل!" if prev and 1249.5 < prev else "مفيش تغيير")',run:1},
 {t:'5. نبّهني',h:'<p>أبسط تنبيه: <code>print</code> أو رسالة تيليجرام بالبوت اللي عملته في المشروع الأول (<code>sendMessage</code>). أو إيميل بـ <code>smtplib</code>.</p>',code:'def notify(text):\n    print("🔔", text)   # بدّلها بـ sendMessage لو عندك بوت\n\nnotify("السعر نزل من 1300 لـ 1249.5")'},
 {t:'6. شغّله كل يوم تلقائياً',h:'<ul><li>Windows: Task Scheduler. Linux/Mac: <code>cron</code>.</li><li>من غير ما يفضل جهازك شغال: GitHub Actions بجدول زمني (<code>on: schedule</code> بـ cron) بيشغّل السكربت ويحفظ الـ CSV في الريبو. ضع أي أسرار في GitHub Secrets.</li></ul>'}]},
{id:'site',t:'🌐 موقع صغير بـ Flask (ملاحظات)',d:'موقع فيه فورم، تخزين في قاعدة بيانات، وصفحة بتعرض الملاحظات.',
 note:'Flask بيحتاج Python على جهازك أو استضافة. اللي بيشتغل هنا هو جزء قاعدة البيانات (sqlite3).',
 steps:[
 {t:'1. التجهيز',h:'<p>اعمل مجلد للمشروع وبيئة افتراضية.</p>',code:'mkdir notes-site && cd notes-site\npython -m venv venv\n# Windows: venv\\Scripts\\activate   |   Linux/Mac: source venv/bin/activate\npip install flask'},
 {t:'2. أول صفحة',h:'<p>احفظ الكود في <code>app.py</code> وشغّل <code>flask run</code> (أو <code>python app.py</code>)، وافتح <code>http://127.0.0.1:5000</code>.</p>',code:'from flask import Flask\napp = Flask(__name__)\n\n@app.route("/")\ndef home():\n    return "أهلاً من Flask!"\n\nif __name__ == "__main__":\n    app.run(debug=True)'},
 {t:'3. قاعدة البيانات (شغّلها هنا)',h:'<p>نخزن الملاحظات في SQLite. هنا بنجرّب الدوال على قاعدة في الذاكرة.</p>',code:'import sqlite3\n\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE notes (id INTEGER PRIMARY KEY, text TEXT NOT NULL)")\n\ndef add_note(text):\n    db.execute("INSERT INTO notes (text) VALUES (?)", (text,))\n    db.commit()\n\ndef all_notes():\n    return [r[0] for r in db.execute("SELECT text FROM notes ORDER BY id DESC")]\n\nadd_note("أول ملاحظة")\nadd_note("تعلمت Flask")\nprint(all_notes())',run:1},
 {t:'4. الفورم والقالب',h:'<p>اعمل مجلد <code>templates</code> وجواه <code>index.html</code>، وعدّل <code>app.py</code> ليستخدم الدوال من الخطوة 3 (مع <code>sqlite3.connect("notes.db")</code> بدل الذاكرة).</p>',code:'# app.py\nfrom flask import Flask, render_template, request, redirect\n# ... دوال add_note و all_notes من الخطوة 3 ...\napp = Flask(__name__)\n\n@app.route("/", methods=["GET", "POST"])\ndef home():\n    if request.method == "POST" and request.form.get("text", "").strip():\n        add_note(request.form["text"].strip())\n        return redirect("/")\n    return render_template("index.html", notes=all_notes())\n\n<!-- templates/index.html -->\n<form method="post"><input name="text" required><button>إضافة</button></form>\n<ul>{% for n in notes %}<li>{{ n }}</li>{% endfor %}</ul>'},
 {t:'5. أمان وتجهيز للنشر',h:'<ul><li>Jinja بيعمل escape تلقائي للنص، متستخدمش <code>|safe</code> على مدخلات المستخدم.</li><li>أطفئ <code>debug=True</code> في النشر.</li><li>استخدم سيرفر إنتاج زي <code>gunicorn</code> بدل <code>flask run</code>.</li></ul>',code:'pip install gunicorn\npip freeze > requirements.txt\n# تشغيل الإنتاج:\ngunicorn app:app'},
 {t:'6. انشره',h:'<p>ارفع المشروع على GitHub (من غير ملفات venv ولا الأسرار) وانشره على استضافة بتدعم Python مثل PythonAnywhere أو Render. شروط وحدود الخطة المجانية بتتغير، فراجع موقعهم. بعد النشر جرّب الفورم من موبايلك.</p>'}]}
];
function projects(){
  const pr=S.get('proj',{});
  $('#app').innerHTML=`<h1>🚀 مشاريع خطوة بخطوة</h1><p class="status">كل مشروع بتبنيه بنفسك على جهازك. الأجزاء المعلّم عليها ▶ بتشتغل هنا في المتصفح.</p>`+PROJ.map(p=>{const dn=Object.values(pr[p.id]||{}).filter(Boolean).length;return `<div class="trk"><h3>${p.t}</h3><div class="status">${p.d}</div><div class="bar"><i style="width:${Math.round(dn/p.steps.length*100)}%"></i></div><div class="status">${dn}/${p.steps.length} خطوات</div><a class="lnk" href="#/project/${p.id}">${dn?'كمّل':'ابدأ'}</a></div>`}).join('');
}
function project(id){
  const p=PROJ.find(x=>x.id===id);if(!p)return projects();
  const pr=S.get('proj',{});pr[id]??={};
  $('#app').innerHTML=`<a href="#/projects" class="status">← المشاريع</a><h1>${p.t}</h1><div class="note">${p.note}</div><div id="steps"></div>`;
  p.steps.forEach((s,i)=>{
    const d=document.createElement('div');d.className='step';
    d.innerHTML=`<h3>${s.t}</h3>${s.h}<label class="status"><input type="checkbox"> خلّصت الخطوة دي</label>`;
    const cb=d.querySelector('input');cb.checked=!!pr[id][i];cb.onchange=()=>{pr[id][i]=cb.checked;S.set('proj',pr)};
    if(s.code){
      if(s.run){d.insertBefore(editor(s.code),cb.parentElement);d.querySelector('.run').textContent='▶ شغّل هنا'}
      else{const pre=document.createElement('pre');pre.className='snip';pre.textContent=s.code;const b=document.createElement('button');b.className='btn alt';b.textContent='📋 نسخ';b.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(s.code);b.textContent='✓ اتنسخ'};d.insertBefore(pre,cb.parentElement);d.insertBefore(b,cb.parentElement)}
    }
    $('#steps').appendChild(d);
  });
}

// ---------- challenges + local leaderboard ----------
const LVN={1:'سهل',2:'متوسط',3:'صعب'};
const RANKS=[[0,'مبتدئ 🌱'],[50,'متدرّب 📘'],[150,'محترف 🥈'],[300,'خبير 🥇'],[500,'أسطورة 🏆']];
const rankOf=p=>RANKS.filter(r=>p>=r[0]).pop()[1];
const lb=()=>S.get('lb',{});
function player(){let n=S.get('player','')||S.get('name','');if(!n){n=(prompt('اسمك على لوحة الترتيب (على الجهاز ده بس)')||'').trim()||'أنا';S.set('player',n)}return n}
const pts=n=>Object.keys((lb()[n]||{}).solved||{}).reduce((a,k)=>a+((D.find(c=>c.id===k)||{}).pts||0),0);
function board(){
  const b=lb(),names=Object.keys(b).sort((x,y)=>pts(y)-pts(x));
  if(!names.length)return '<span class="status">لسه محدش حل تحدي. حل أول واحد وهتظهر هنا.</span>';
  return names.map((n,i)=>`<div class="lbrow"><span>${['🥇','🥈','🥉'][i]||(i+1)+'.'} ${esc(n)} <small class="status">${rankOf(pts(n))}</small></span><b>${pts(n)} نقطة · ${Object.keys(b[n].solved).length} تحدي</b></div>`).join('');
}
function challenges(){
  const me=S.get('player','')||S.get('name','')||'أنا',b=lb(),sv=(b[me]||{}).solved||{};
  const total=D.reduce((a,c)=>a+c.pts,0);
  $('#app').innerHTML=`<h1>🏆 تحديات البرمجة</h1><p class="status">${D.length} تحدي على 3 مستويات. كل تحدي ليه اختبارات بتتأكد من حلك. النقاط: سهل 10، متوسط 20، صعب 40 (المجموع ${total}).</p>
  <div class="panel"><b>لوحة الترتيب</b> <span class="status">(محلية على الجهاز ده فقط، مش أونلاين. تقدر تضيف لاعبين تانيين على نفس الجهاز بتغيير الاسم.)</span><div id="lbox">${board()}</div>
  <p>اللاعب الحالي: <b>${esc(me)}</b> (${pts(me)} نقطة) <button class="lnk alt" id="chpl">تغيير اللاعب</button></p></div>`+
  [1,2,3].map(lv=>`<h3 class="lvl">${LVN[lv]} · ${D.find(c=>c.lv===lv).pts} نقطة</h3><div class="lessons">${D.filter(c=>c.lv===lv).map(c=>`<a href="#/challenge/${c.id}" class="${sv[c.id]?'done':''}"><span class="num">${sv[c.id]?'✓':c.pts}</span><span class="grow">${c.title}<small>${c.iv?'💼 مناسب للمقابلات':''}</small></span></a>`).join('')}</div>`).join('');
  $('#chpl').onclick=()=>{const n=(prompt('اسم اللاعب (اكتب اسم جديد أو اسم موجود)',me)||'').trim();if(n){S.set('player',n);challenges()}};
}
function challenge(id){
  const c=D.find(x=>x.id===id);if(!c)return challenges();
  const me=player();
  $('#app').innerHTML=`<a href="#/challenges" class="status">← التحديات</a><h1>${c.title} <span class="lvbadge">${LVN[c.lv]} · ${c.pts} نقطة</span></h1><div class="card">${c.q}</div><div id="ced"></div><div id="csol"></div>`;
  const solved=()=>((lb()[me]||{}).solved||{})[c.id];
  const ed=editor(c.start,{tests:c.tests,onPass(){const b=lb();b[me]??={solved:{}};if(!b[me].solved[c.id]){b[me].solved[c.id]=TODAY();S.set('lb',b);msg.innerHTML=`<b class="cpass">🎉 حلّيت التحدي! +${c.pts} نقطة (إجمالي ${pts(me)}) · ${rankOf(pts(me))}</b>`}else msg.innerHTML='<b class="cpass">✅ حلّ صحيح (اتحسب قبل كده)</b>'}});
  $('#ced').appendChild(ed);
  const msg=document.createElement('div');msg.className='status';if(solved())msg.innerHTML=`<b class="cpass">✓ حليته بتاريخ ${solved()}</b>`;$('#ced').appendChild(msg);
  const sb=document.createElement('button');sb.className='btn alt';sb.textContent='🔓 اعرض حل مرجعي';sb.onclick=()=>{if(confirm('حاول لوحدك الأول! تعرض الحل؟')){$('#csol').innerHTML='<h3>حل مرجعي (فيه أكتر من طريقة)</h3>';$('#csol').appendChild(editor(c.sol))}};$('#ced').appendChild(sb);
}

// ---------- spaced repetition ----------
const BOXDAYS=[1,2,4,8,16,32];
const srs=()=>S.get('srs',{});
const IVQA_CARDS=()=>S.get('ivcards',{});
function lessonCards(){const a=[];LESSONS.forEach(l=>{if(P(l.id).quiz!=null)l.quiz.forEach((q,i)=>a.push({id:`l${l.id}q${i}`,type:'mcq',q:q.q,o:q.o,a:q.a,src:`درس ${l.id}: ${l.title}`,lid:l.id}))});
  Object.keys(IVQA_CARDS()).forEach(k=>{const x=IV[+k];if(x)a.push({id:'iv'+k,type:'qa',q:x[0],ans:x[1],src:'أسئلة المقابلات'})});return a}
function dueCards(){const st=srs(),t=TODAY();return lessonCards().filter(c=>!st[c.id]||st[c.id].due<=t)}
function review(){
  const all=lessonCards(),due=dueCards();let queue=due.slice(0,10),done=0,right=0;
  const root=$('#app');
  if(!all.length){root.innerHTML='<h1>🔁 المراجعة</h1><div class="note">لسه مفيش أسئلة للمراجعة. جاوب على اختبار أي درس (أو اضغط «أضف للمراجعة» في أسئلة المقابلات) وهتظهر هنا بتواريخ مراجعة ذكية.</div>';return}
  const st=srs();
  function grade(c,ok){const s=st[c.id]||{box:0};s.box=ok?Math.min(5,s.box+1):0;s.due=addDays(BOXDAYS[s.box]);st[c.id]=s;S.set('srs',st);done++;if(ok)right++}
  function next(){
    if(!queue.length){const left=dueCards().length;root.innerHTML=`<h1>🔁 المراجعة</h1><div class="panel"><h2>${done?`خلّصت ${done} سؤال (${right} صح)`:'مفيش أسئلة مستحقة النهارده 🎉'}</h2><p class="status">${left?`لسه ${left} سؤال مستحق.`:'ارجع بكرة، الموقع هيحدد لك الأسئلة اللي حان وقت مراجعتها.'} الأسئلة اللي بتغلط فيها بتظهر بعد يوم، والصح بتتباعد (2 ثم 4 ثم 8 أيام...).</p>${left?'<button class="lnk" id="rvgo">كمّل</button>':''}</div>`;const g=$('#rvgo');if(g)g.onclick=review;return}
    const c=queue.shift();root.innerHTML=`<h1>🔁 المراجعة</h1><p class="status">متبقي ${queue.length+1} · ${c.src}</p><div class="card rv"><b>${c.q}</b><div id="rb"></div></div>`;
    const rb=$('#rb');
    if(c.type==='mcq'){c.o.forEach((o,j)=>{const b=document.createElement('button');b.className='opt';b.textContent=o;b.onclick=()=>{rb.querySelectorAll('.opt').forEach((x,k)=>{x.disabled=true;if(k===c.a)x.classList.add('right')});const ok=j===c.a;if(!ok)b.classList.add('wrong');grade(c,ok);const n=document.createElement('button');n.className='lnk';n.textContent='التالي ←';n.onclick=next;rb.appendChild(n)};rb.appendChild(b)})}
    else{const sh=document.createElement('button');sh.className='lnk';sh.textContent='اعرض الإجابة';sh.onclick=()=>{rb.innerHTML=`<div class="aibox">${c.ans}</div>`;[['✅ كنت عارفها',1],['❌ نسيتها',0]].forEach(([t,v])=>{const b=document.createElement('button');b.className='lnk '+(v?'':'alt');b.textContent=t;b.onclick=()=>{grade(c,!!v);next()};rb.appendChild(b)})};rb.appendChild(sh)}
  }
  next();
}

// ---------- interview ----------
const IV=[
["الفرق بين list و tuple؟","الـ list قابلة للتعديل (mutable) والـ tuple لا (immutable). الـ tuple أخف وممكن تستخدم كمفتاح في dict (لو عناصرها hashable)، والـ list لا."],
["إيه الفرق بين <code>==</code> و <code>is</code>؟","<code>==</code> بيقارن القيم، و <code>is</code> بيقارن هل الاتنين نفس الكائن في الذاكرة. استخدم <code>is</code> مع None فقط: <code>x is None</code>."],
["إيه مشكلة الـ mutable default argument؟","في <code>def f(x, l=[])</code> القائمة بتتعمل مرة واحدة وقت تعريف الدالة وبتتشارك بين كل الاستدعاءات. الحل: <code>l=None</code> وجوه الدالة <code>if l is None: l = []</code>."],
["الفرق بين shallow copy و deep copy؟","النسخ السطحي (<code>copy.copy</code>) بينسخ الحاوية بس وبيشاركك نفس الكائنات الداخلية. <code>copy.deepcopy</code> بينسخ كل المستويات فالتعديل الداخلي ميأثرش على الأصل."],
["إيه هي <code>*args</code> و <code>**kwargs</code>؟","<code>*args</code> بتجمع المعاملات الموضعية الزيادة في tuple، و <code>**kwargs</code> بتجمع المعاملات المسمّاة في dict. بتستخدمهم لما عدد المعاملات مش معروف أو لتمرير المعاملات لدالة تانية."],
["ما هو الـ decorator؟","دالة بتاخد دالة وترجّع دالة جديدة تضيف عليها سلوك (زي قياس الوقت أو التحقق من الصلاحيات). <code>@d</code> فوق <code>f</code> يعادل <code>f = d(f)</code>."],
["الفرق بين generator و list؟","الـ generator (بـ <code>yield</code> أو تعبير بين أقواس) بيطلّع القيم واحدة واحدة عند الطلب (lazy) فبيوفر الذاكرة، بينما الـ list بتخزن كل العناصر مرة واحدة."],
["إيه هو الـ GIL؟","قفل في CPython بيسمح لـ thread واحد بس ينفّذ كود بايثون في نفس اللحظة. فالـ threads مش بتسرّع العمليات الحسابية الثقيلة، لكن مفيدة لعمليات الإدخال والإخراج (I/O). للحساب الثقيل استخدم multiprocessing."],
["الفرق بين <code>@staticmethod</code> و <code>@classmethod</code>؟","الـ classmethod بتاخد الكلاس (<code>cls</code>) كأول معامل وتستخدمها للـ constructors البديلة. الـ staticmethod مش بتاخد self ولا cls، دالة عادية موضوعة داخل الكلاس للتنظيم."],
["إيه الـ list comprehension ومتى لا تستخدمها؟","طريقة مختصرة لبناء قائمة: <code>[x*x for x in nums if x>0]</code>. متستخدمهاش لما التعبير يبقى معقد ومش مقروء، أو لما مش محتاج النتيجة (استخدم for عادية)."],
["إزاي بيدير بايثون الذاكرة؟","بيستخدم عدّاد مرجعي (reference counting) علشان يحذف الكائن لما عدد المراجع يوصل صفر، ومعاه garbage collector لكشف الدوائر (circular references)."],
["إيه الفرق بين <code>__str__</code> و <code>__repr__</code>؟","<code>__str__</code> لعرض مقروء للمستخدم (print)، و <code>__repr__</code> لتمثيل واضح للمطور وغالباً يشبه الكود اللي يعيد إنشاء الكائن. لو مفيش __str__ بيستخدم __repr__."],
["ما هو <code>with</code> و context manager؟","بيضمن تنفيذ كود التنظيف (زي إغلاق الملف) حتى لو حصل خطأ. أي كائن عنده <code>__enter__</code> و <code>__exit__</code> (أو <code>@contextmanager</code>) ينفع يستخدم مع with."],
["إيه الفرق بين <code>append</code> و <code>extend</code>؟","<code>append(x)</code> بتضيف x كعنصر واحد. <code>extend(it)</code> بتضيف كل عناصر الـ iterable واحد واحد. <code>[1].append([2])</code> يعطي [1,[2]] لكن extend يعطي [1,2]."],
["ما هي الـ time complexity لـ <code>x in lst</code> مقابل <code>x in set</code>؟","في list بتكون O(n) لأنها بتبحث عنصر عنصر، وفي set (و dict) بتكون O(1) في المتوسط لأنها hash table."],
["إيه الفرق بين <code>sort()</code> و <code>sorted()</code>؟","<code>lst.sort()</code> بتعدّل القائمة نفسها وترجّع None. <code>sorted(it)</code> بترجّع قائمة جديدة وتشتغل على أي iterable ومبتغيّرش الأصل."],
["إيه هو <code>if __name__ == '__main__':</code>؟","الكود جواه بيشتغل لما الملف يتشغّل مباشرة، ومش بيشتغل لما حد يعمله import. بيخلي الملف يتستخدم كبرنامج وكوحدة في نفس الوقت."],
["كيف تتعامل مع الاستثناءات؟ وإيه فايدة <code>finally</code> و <code>else</code>؟","<code>try</code> للكود المحتمل خطأه، <code>except</code> لمعالجة نوع محدد (متستخدمش except فاضية)، <code>else</code> بتتنفذ لو مفيش خطأ، و <code>finally</code> بتتنفذ دايماً (للتنظيف)."],
["إيه الفرق بين المعاملات الموضعية والمسمّاة، وإيه الـ keyword-only؟","الموضعية بالترتيب والمسمّاة بالاسم <code>f(a=1)</code>. بعد <code>*</code> في تعريف الدالة بتبقى المعاملات keyword-only: <code>def f(a, *, b)</code> لازم <code>f(1, b=2)</code>."],
["متى تستخدم dataclass؟","لما تعمل كلاس مهمته تخزين بيانات: <code>@dataclass</code> بيولّد <code>__init__</code> و <code>__repr__</code> و <code>__eq__</code> تلقائياً من الحقول المعرّفة بالـ type hints."],
["ما الفرق بين المكتبة العادية و pip packages؟","المكتبة القياسية (زي os و json) جاية مع بايثون. الـ pip packages بتتحمّل من PyPI (زي requests). والأفضل تعزلها في virtual environment لكل مشروع."],
["إيه هو الـ asyncio ومتى أستخدمه؟","بيسمح بتنفيذ عمليات I/O كتير (طلبات شبكة مثلاً) بالتبادل في thread واحد باستخدام <code>async def</code> و <code>await</code>. مفيد للـ APIs والسكرابينج، مش لحسابات ثقيلة."]
];
function interview(){
  const ic=IVQA_CARDS();
  $('#app').innerHTML=`<h1>💼 أسئلة مقابلات بايثون</h1><p class="status">اقرا السؤال، جاوب في دماغك، وبعدين افتح الإجابة. زرار «أضف للمراجعة» بيدخل السؤال في المراجعة المتباعدة.</p>
  <h2>أسئلة نظرية (${IV.length})</h2>`+IV.map((x,i)=>`<details class="qa"><summary>${i+1}. ${x[0]}</summary><p>${x[1]}</p><button class="lnk alt" data-i="${i}">${ic[i]?'✓ في المراجعة':'➕ أضف للمراجعة'}</button></details>`).join('')+
  `<h2>تدريب كود شبه المقابلات</h2><div class="lessons">${D.filter(c=>c.iv).map(c=>`<a href="#/challenge/${c.id}"><span class="num">${c.pts}</span><span class="grow">${c.title}<small>${LVN[c.lv]}</small></span></a>`).join('')}</div>`;
  document.querySelectorAll('.qa button').forEach(b=>b.onclick=()=>{const c=IVQA_CARDS();c[b.dataset.i]=1;S.set('ivcards',c);b.textContent='✓ في المراجعة'});
}

// ---------- voice mode ----------
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let voiceRead=S.get('voiceRead',false);
function speak(text){
  if(!voiceRead||!window.speechSynthesis)return;
  const t=text.replace(/```[\s\S]*?```/g,' الكود ظاهر على الشاشة. ').replace(/[`*#]/g,'').slice(0,900);
  speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);
  const ar=/[\u0600-\u06ff]/.test(t);u.lang=ar?'ar-EG':'en-US';
  const v=speechSynthesis.getVoices().find(x=>x.lang.toLowerCase().startsWith(ar?'ar':'en'));if(v)u.voice=v;speechSynthesis.speak(u);
}
const _ra=window.renderAI;
window.renderAI=function(t,b){_ra.apply(this,arguments);try{if(b&&b.closest&&b.closest('#log'))speak(t)}catch(e){}};
function decAssistant(){
  const row=$('#app .askrow');if(!row||$('#micb'))return;
  const bar=document.createElement('div');bar.className='pgbar';bar.style.margin='8px 0';
  bar.innerHTML=`<button class="btn mic" id="micb" ${SR?'':'disabled'}>🎤 اتكلّم</button><select id="vlang" class="sm"><option value="ar-EG">عربي</option><option value="en-US">English</option></select><label class="status"><input type="checkbox" id="vread"> اقرأ الردود بصوت</label><span class="status" id="vmsg">${SR?'':'متصفحك مش بيدعم التعرّف على الصوت (جرّب Chrome على أندرويد أو الكمبيوتر).'}</span>`;
  row.before(bar);
  $('#vread').checked=voiceRead;$('#vread').onchange=e=>{voiceRead=e.target.checked;S.set('voiceRead',voiceRead);if(!voiceRead&&window.speechSynthesis)speechSynthesis.cancel()};
  let rec=null;
  $('#micb').onclick=()=>{
    if(!SR)return;if(rec){rec.stop();return}
    rec=new SR();rec.lang=$('#vlang').value;rec.interimResults=false;rec.maxAlternatives=1;
    $('#micb').classList.add('on');$('#micb').textContent='⏹ بسمعك…';
    rec.onresult=e=>{$('#q').value=e.results[0][0].transcript;$('#vmsg').textContent='';$('#send').click()};
    rec.onerror=e=>{$('#vmsg').textContent=e.error==='not-allowed'?'محتاج تسمح باستخدام الميكروفون من إعدادات المتصفح.':'مسمعتش حاجة، جرّب تاني.'};
    rec.onend=()=>{rec=null;$('#micb').classList.remove('on');$('#micb').textContent='🎤 اتكلّم'};
    try{rec.start()}catch(_){rec=null}
  };
}

// ---------- more + home ----------
function more(){$('#app').innerHTML=`<h1>🧰 المزيد</h1><div class="grid">${MORE.map(m=>`<a class="tile" href="${m[0]}"><b>${m[1]}</b>${m[2]}</a>`).join('')}</div>`}
function decHome(){
  const p=$('#app .panel');if(!p)return;
  const due=dueCards().length,f=document.createElement('div');f.className='panel';
  f.innerHTML=`<b>استكشف</b><div class="grid">${MORE.slice(0,5).map(m=>`<a class="tile" href="${m[0]}"><b>${m[1]}</b>${m[2]}${m[0]==='#/review'&&due?`<br><small>${due} مستحق</small>`:''}</a>`).join('')}</div>`;
  p.after(f);
}
function post(){
  const h=location.hash;let m;
  if(h==='#/tracks')tracks();
  else if(h==='#/projects')projects();
  else if(m=h.match(/^#\/project\/(\w+)/))project(m[1]);
  else if(h==='#/challenges')challenges();
  else if(m=h.match(/^#\/challenge\/(\w+)/))challenge(m[1]);
  else if(h==='#/review')review();
  else if(h==='#/interview')interview();
  else if(h==='#/more')more();
  else if(h==='#/assistant')decAssistant();
  else if(h===''||h==='#/'||h==='#')decHome();
  const t=document.querySelector('.tabs a[href="#/more"]');if(t){t.classList.toggle('on',['#/tracks','#/projects','#/challenges','#/review','#/interview','#/more'].includes(h)||/^#\/(project|challenge)\//.test(h))}
}
addEventListener('hashchange',post);post();
})();
