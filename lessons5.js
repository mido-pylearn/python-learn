LESSONS.push(
{id:37,title:"التغليف و property",mins:20,level:"المستوى 4: البرمجة الكائنية",
 goals:["تحمي بيانات الكائن","تستخدم property","تتحقق من القيم عند التعيين"],
 body:`<p>التغليف (Encapsulation) معناه إنك تتحكم في إزاي بيانات الكائن بتتقرا وتتغيّر. في بايثون بنبدأ اسم الخاصية بشرطة سفلية <code>_x</code> للدلالة إنها داخلية، وبنستخدم <code>@property</code> للتحكم.</p>
 <div class="diagram">${svg("_balance داخلية","property","قراءة آمنة")}</div>`,
 examples:[`class Temp:\n    def __init__(self, c):\n        self.celsius = c\n\n    @property\n    def celsius(self):\n        return self._c\n\n    @celsius.setter\n    def celsius(self, v):\n        if v < -273.15:\n            raise ValueError("تحت الصفر المطلق")\n        self._c = v\n\n    @property\n    def fahrenheit(self):\n        return self._c * 9 / 5 + 32\n\nt = Temp(100)\nprint(t.fahrenheit)\ntry:\n    t.celsius = -500\nexcept ValueError as e:\n    print(e)`],
 note:"property بتخليك تضيف تحقق بدون ما تغيّر طريقة استخدام الكلاس من برّه.",
 exercises:[{q:"اكتب كلاس Person فيه age كـ property ترفع ValueError لو القيمة سالبة.",start:`class Person:\n    def __init__(self, age):\n        self.age = age\n    \n`,tests:[Y("ok","assert Person(5).age==5"),Y("neg","try:\n    Person(-1)\n    assert False\nexcept ValueError:\n    pass")]}],
 quiz:[{q:"@property بتخلي method؟",o:["تتعامل كأنها خاصية","تتحذف","تبقى static"],a:0},{q:"_x معناها؟",o:["ممنوع الوصول بالقوة","اتفاق إنها داخلية","ثابتة"],a:1}]},
{id:38,title:"classmethod و staticmethod والتركيب",mins:20,level:"المستوى 4: البرمجة الكائنية",
 goals:["تفرّق بين instance و class و static","تعمل constructors بديلة","تفهم composition"],
 body:`<p><code>@classmethod</code> بتاخد الكلاس نفسه <code>cls</code>، و<code>@staticmethod</code> دالة عادية جوه الكلاس. والتركيب (composition) معناه كائن جواه كائنات تانية بدل الوراثة.</p>
 <div class="diagram">${svg("instance","classmethod","staticmethod")}</div>`,
 examples:[`class User:\n    count = 0\n    def __init__(self, name):\n        self.name = name\n        User.count += 1\n\n    @classmethod\n    def from_email(cls, email):\n        return cls(email.split("@")[0])\n\n    @staticmethod\n    def valid(name):\n        return len(name) >= 3\n\nu = User.from_email("mido@mail.com")\nprint(u.name, User.count, User.valid("ab"))`,`class Engine:\n    def start(self):\n        return "برrrr"\n\nclass Car:\n    def __init__(self):\n        self.engine = Engine()\n    def start(self):\n        return self.engine.start()\n\nprint(Car().start())`],
 note:"قاعدة: \"has-a\" يعني تركيب، و\"is-a\" يعني وراثة. فضّل التركيب لما تقدر.",
 exercises:[{q:"اكتب كلاس Circle فيه classmethod اسمها from_diameter(d) بتبني دايرة نصف قطرها d/2، و area() بتحسب pi*r*r.",start:`import math\n\nclass Circle:\n    def __init__(self, r):\n        self.r = r\n    \n`,tests:[Y("from_d","assert Circle.from_diameter(10).r==5"),Y("area","import math\nassert abs(Circle(1).area()-math.pi)<1e-9")]}],
 quiz:[{q:"أول باراميتر في classmethod؟",o:["self","cls","مفيش"],a:1},{q:"Car فيها Engine ده؟",o:["وراثة","تركيب","decorator"],a:1}]},
{id:39,title:"الكلاسات المجردة والـ dunder المتقدمة",mins:25,level:"المستوى 4: البرمجة الكائنية",
 goals:["تعمل abstract class","تضيف __len__ و __getitem__ و __iter__","تخلي كائنك يتصرف كحاوية"],
 body:`<p>الكلاس المجرد بيفرض إن الأبناء يعرّفوا methods معينة. وبعض الـ dunder بتخلي الكائن زي القائمة.</p>
 <div class="diagram">${svg("abc","abstractmethod","يجبر الابن")}</div>`,
 examples:[`from abc import ABC, abstractmethod\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self): ...\n\nclass Sq(Shape):\n    def __init__(self, s): self.s = s\n    def area(self): return self.s ** 2\n\nprint(Sq(3).area())\ntry:\n    Shape()\nexcept TypeError as e:\n    print("مينفعش نعمل كائن من كلاس مجرد")`,`class Playlist:\n    def __init__(self, *songs):\n        self.songs = list(songs)\n    def __len__(self):\n        return len(self.songs)\n    def __getitem__(self, i):\n        return self.songs[i]\n    def __contains__(self, s):\n        return s in self.songs\n\np = Playlist("a", "b", "c")\nprint(len(p), p[1], "c" in p)\nfor s in p:\n    print(s)`],
 note:"لو عرّفت __getitem__ و __len__ تقدر تلف على الكائن بـ for.",
 exercises:[{q:"اكتب كلاس Stack فيه push و pop و __len__.",start:`class Stack:\n    def __init__(self):\n        self.items = []\n    \n`,tests:[Y("stack","s=Stack(); s.push(1); s.push(2); assert len(s)==2 and s.pop()==2 and len(s)==1")]}],
 quiz:[{q:"abstractmethod بتفرض؟",o:["الابن يعرّف الـ method","الأب يعرّفها","تتحذف"],a:0},{q:"__len__ بتتنادى مع؟",o:["len(obj)","print","for"],a:0}]},
{id:40,title:"النطاق Scope والتغيّر Mutability",mins:20,level:"المستوى 3: ملفات ووحدات",
 goals:["تفهم local و global","تفهم الفرق بين mutable و immutable","تتجنب أخطاء القوائم المشتركة"],
 body:`<p>المتغير جوه الدالة local. للتعديل على متغير برّه استخدم <code>global</code> (والأفضل تتجنبه). وكمان فيه أنواع تتغيّر (list, dict, set) وأنواع لا (int, str, tuple).</p>
 <div class="diagram">${svg("local","global","LEGB")}</div>`,
 examples:[`x = 10\ndef f():\n    x = 5\n    return x\nprint(f(), x)\n\ndef g():\n    global x\n    x = 99\ng()\nprint(x)`,`def add_item(item, lst=None):\n    if lst is None:\n        lst = []\n    lst.append(item)\n    return lst\nprint(add_item(1), add_item(2))\n\na = [1, 2]\nb = a\nb.append(3)\nprint(a)\nc = a.copy()\nc.append(4)\nprint(a, c)`,`import copy\nm = [[1], [2]]\nn = copy.deepcopy(m)\nn[0].append(9)\nprint(m, n)`],
 note:"LEGB: بايثون بتدور على الاسم في Local ثم Enclosing ثم Global ثم Built-in.",
 exercises:[{q:"اكتب دالة append_to(x, lst=None) ترجّع قائمة جديدة فيها x (لو lst موجودة ضيف عليها). لازم نداء بدون lst يرجّع قائمة جديدة كل مرة.",start:`def append_to(x, lst=None):\n    \n`,tests:[Y("fresh","assert append_to(1)==[1] and append_to(2)==[2]"),Y("given","assert append_to(3,[1])==[1,3]")]}],
 quiz:[{q:"أي نوع mutable؟",o:["tuple","list","str"],a:1},{q:"b = a لقائمة بيعمل؟",o:["نسخة","نفس الكائن","خطأ"],a:1}]},
{id:41,title:"تلميحات الأنواع Type Hints",mins:15,level:"المستوى 3: ملفات ووحدات",
 goals:["تكتب تلميحات للأنواع","تستخدم Optional و list[int]","تفهم إنها للتوثيق وأدوات الفحص"],
 body:`<p>التلميحات بتوضح نوع المدخلات والمخرجات. بايثون مش بتفرضها وقت التشغيل لكن الأدوات (mypy, VS Code) بتستفيد منها.</p>
 <div class="diagram">${svg("x: int","-> str","أوضح")}</div>`,
 examples:[`from typing import Optional\n\ndef greet(name: str, times: int = 1) -> str:\n    return ("مرحباً " + name + " ") * times\n\ndef find(xs: list[int], t: int) -> Optional[int]:\n    return xs.index(t) if t in xs else None\n\nprint(greet("Mido", 2))\nprint(find([5, 6], 6), find([5, 6], 9))`],
 note:"التلميحات اختيارية لكنها بتقلل الأخطاء في المشاريع الكبيرة.",
 exercises:[{q:"اكتب دالة mean(xs: list[float]) -> float ترجّع المتوسط.",start:`def mean(xs: list[float]) -> float:\n    \n`,tests:[Y("mean","assert mean([1,2,3])==2")]}],
 quiz:[{q:"هل بايثون بتفرض التلميحات؟",o:["أيوه","لأ، للتوثيق والأدوات","بس في الدوال"],a:1}]},
{id:42,title:"Context Managers و with",mins:20,level:"المستوى 3: ملفات ووحدات",
 goals:["تفهم __enter__ و __exit__","تستخدم contextlib","تضمن تنظيف الموارد"],
 body:`<p><code>with</code> بتضمن إن كود التنظيف يتنفذ حتى لو حصل خطأ، وده مش للملفات بس.</p>
 <div class="diagram">${svg("enter","الجسم","exit دايماً")}</div>`,
 examples:[`class Timer:\n    def __enter__(self):\n        print("ابدأ")\n        return self\n    def __exit__(self, *exc):\n        print("انتهى")\n\nwith Timer():\n    print("شغل")`,`from contextlib import contextmanager\n\n@contextmanager\ndef tag(name):\n    print(f"<{name}>")\n    yield\n    print(f"</{name}>")\n\nwith tag("p"):\n    print("نص")`],
 note:"contextmanager أسهل من كتابة كلاس كامل للحالات البسيطة.",
 exercises:[{q:"اكتب context manager اسمه collect بيستخدم contextmanager ويرجّع قائمة فاضية بعد yield (استخدمها واكتب فيها).",start:`from contextlib import contextmanager\n\n@contextmanager\ndef collect():\n    \n`,tests:[Y("collect","with collect() as c:\n    c.append(1)\nassert c==[1]")]}],
 quiz:[{q:"__exit__ بتتنفذ؟",o:["دايماً عند الخروج","بس لو نجح","مرة واحدة في البرنامج"],a:0}]},
{id:43,title:"قواعد البيانات SQLite",mins:30,level:"المستوى 3: ملفات ووحدات",
 goals:["تنشئ جدول","تضيف وتقرا بيانات بـ SQL","تستخدم parameters آمنة"],
 body:`<p><code>sqlite3</code> جاية مع بايثون وبتخزّن قاعدة بيانات كاملة في ملف واحد. هنا بنشتغل في الذاكرة <code>:memory:</code>.</p>
 <div class="diagram">${svg("Python","SQL","جدول")}</div>`,
 examples:[`import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, age INT)")\ndb.executemany("INSERT INTO users (name, age) VALUES (?, ?)", [("Ali", 30), ("Sara", 25), ("Omar", 35)])\nfor row in db.execute("SELECT name, age FROM users WHERE age > ? ORDER BY age", (26,)):\n    print(row)`,`import sqlite3\ndb = sqlite3.connect(":memory:")\ndb.execute("CREATE TABLE t (x INT)")\ndb.executemany("INSERT INTO t VALUES (?)", [(i,) for i in range(1, 6)])\nprint(db.execute("SELECT SUM(x), AVG(x), COUNT(*) FROM t").fetchone())`],
 note:"استخدم ? دايماً بدل ما تلصق القيم في النص، عشان تمنع SQL Injection.",
 exercises:[{q:"اكتب دالة total_age(rows) بتعمل جدول في الذاكرة من قائمة (name, age) وترجّع مجموع الأعمار بـ SQL.",start:`import sqlite3\n\ndef total_age(rows):\n    \n`,tests:[Y("sum","assert total_age([('a',10),('b',5)])==15")]}],
 quiz:[{q:"ليه نستخدم ? في الاستعلام؟",o:["عشان السرعة","عشان نمنع SQL Injection","مفيش فرق"],a:1},{q:"SELECT بتعمل؟",o:["تحذف","تقرا بيانات","تعدّل جدول"],a:1}]},
{id:44,title:"itertools و collections",mins:25,level:"المستوى 3: ملفات ووحدات",
 goals:["تستخدم Counter و defaultdict و deque","تستخدم product و permutations","تكتب كود أقصر وأسرع"],
 body:`<p>المكتبة القياسية فيها أدوات جاهزة بتوفر عليك وقت كبير.</p>
 <div class="diagram">${svg("collections","itertools","أدوات جاهزة")}</div>`,
 examples:[`from collections import Counter, defaultdict, deque\nprint(Counter("mississippi").most_common(2))\ngroups = defaultdict(list)\nfor w in ["apple", "avocado", "banana"]:\n    groups[w[0]].append(w)\nprint(dict(groups))\nq = deque([1, 2, 3])\nq.appendleft(0); q.pop()\nprint(q)`,`from itertools import permutations, combinations, product, chain\nprint(list(permutations("abc", 2))[:3])\nprint(list(combinations([1, 2, 3], 2)))\nprint(len(list(product([0, 1], repeat=3))))\nprint(list(chain([1], [2, 3])))`],
 note:"deque أسرع من list لو بتضيف وتشيل من البداية.",
 exercises:[{q:"اكتب دالة pairs(lst) ترجّع عدد كل الأزواج المختلفة (combinations) من عناصر lst.",start:`from itertools import combinations\n\ndef pairs(lst):\n    \n`,tests:[Y("pairs","assert pairs([1,2,3,4])==6")]}],
 quiz:[{q:"أنسب أداة لعدّ التكرار؟",o:["Counter","deque","chain"],a:0},{q:"combinations بتهتم بالترتيب؟",o:["أيوه","لأ","أحياناً"],a:1}]},
{id:45,title:"البرمجة غير المتزامنة asyncio",mins:30,level:"المستوى 5: متقدم",
 goals:["تفهم async و await","تشغّل مهام بالتوازي بـ gather","تعرف إمتى تستخدمها"],
 body:`<p>الـ asyncio مناسبة للشغل اللي بيستنى (شبكة، ملفات): بدل ما البرنامج يقف يستنى، بيروح يشتغل على مهمة تانية. (في المتصفح استخدم <code>await</code> مباشرة. على جهازك استخدم <code>asyncio.run(main())</code>.)</p>
 <div class="diagram">${svg("مهمة 1","event loop","مهمة 2")}</div>`,
 examples:[`import asyncio\n\nasync def job(name, delay):\n    await asyncio.sleep(delay)\n    return f"{name} خلصت"\n\nresults = await asyncio.gather(job("A", 0.2), job("B", 0.1))\nprint(results)`],
 body2:`<h2>على جهازك</h2><pre class="out">import asyncio

async def main():
    r = await asyncio.gather(job("A", 1), job("B", 1))
    print(r)          # بياخد ثانية واحدة مش اتنين

asyncio.run(main())</pre>`,
 note:"async مش بتخلي الكود أسرع للعمليات الحسابية الثقيلة. استخدم multiprocessing لده.",
 exercises:[{q:"اكتب دالة async اسمها double(x) ترجّع x*2 بعد sleep(0)، ثم اطبع نتيجة gather لـ double(1) و double(2).",start:`import asyncio\n\nasync def double(x):\n    \n`,tests:[T("[2, 4]","[2, 4]")]}],
 quiz:[{q:"await بتعمل؟",o:["تنتظر نتيجة من غير ما توقف باقي المهام","تحذف","تكرر"],a:0},{q:"asyncio مناسبة لـ؟",o:["شغل الانتظار (شبكة)","حسابات ثقيلة","طباعة"],a:0}]},
{id:46,title:"Threads و Multiprocessing (مفهوم)",mins:20,level:"المستوى 5: متقدم",
 goals:["تفرّق بين thread و process","تفهم الـ GIL","تختار الأنسب"],
 body:`<p>تقدر تشغّل أكتر من حاجة في نفس الوقت بطريقتين: <b>threads</b> (خيوط داخل نفس البرنامج) و<b>processes</b> (برامج منفصلة). بسبب GIL في بايثون، الـ threads مفيدة للانتظار (I/O) مش للحسابات الثقيلة.</p>
 <pre class="out">from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor

with ThreadPoolExecutor(8) as ex:        # مناسبة للشبكة والملفات
    pages = list(ex.map(download, urls))

with ProcessPoolExecutor() as ex:        # مناسبة للحسابات الثقيلة
    results = list(ex.map(heavy, data))</pre>
 <table class="tbl"><tr><th>الحالة</th><th>الأداة</th></tr><tr><td>انتظار شبكة/ملفات كتير</td><td>asyncio أو threads</td></tr><tr><td>حسابات ثقيلة</td><td>multiprocessing</td></tr><tr><td>مهمة بسيطة</td><td>مفيش داعي</td></tr></table>`,
 examples:[`import time\ndef work(n):\n    return sum(i * i for i in range(n))\nt = time.time()\nprint(work(200000))\nprint(time.time() - t < 5)`],
 note:"الكود فوق بيشتغل على جهازك. المتصفح مش بيدعم threads حقيقية.",
 exercises:[{q:"اكتب دالة chunks(lst, n) تقسّم القائمة لمجموعات حجم كل منها n (نفس فكرة تقسيم الشغل على processes).",start:`def chunks(lst, n):\n    \n`,tests:[Y("chunks","assert chunks([1,2,3,4,5],2)==[[1,2],[3,4],[5]]")]}],
 quiz:[{q:"الـ GIL بتحد من؟",o:["تشغيل threads للحسابات الثقيلة بالتوازي","الذاكرة","الملفات"],a:0},{q:"للحسابات الثقيلة نستخدم؟",o:["multiprocessing","sleep","print"],a:0}]},
{id:47,title:"NumPy: الحسابات العددية (شرح)",mins:25,level:"المستوى 7: مكتبات ومشاريع",
 goals:["تفهم فكرة المصفوفات","تعرف أساسيات NumPy","تحاكيها بكود بايثون عادي"],
 body:`<p>NumPy أساس الحسابات العلمية. بدل القوائم بتستخدم <b>مصفوفات</b> بتنفّذ العمليات على كل العناصر مرة واحدة وبسرعة كبيرة. (المكتبة بتتثبّت على جهازك أو في Google Colab: <code>pip install numpy</code>).</p>
 <pre class="out">import numpy as np
a = np.array([1, 2, 3, 4])
print(a * 2)            # [2 4 6 8]
print(a.mean(), a.sum())# 2.5 10
m = np.array([[1, 2], [3, 4]])
print(m.T)              # المنقول
print(m @ m)            # ضرب المصفوفات
print(np.arange(0, 10, 2))   # [0 2 4 6 8]
print(a[a > 2])         # فلترة: [3 4]</pre>
 <div class="diagram">${svg("قائمة","np.array","عمليات جماعية")}</div><p>هنا هنحاكي الفكرة بكود بايثون عادي:</p>`,
 examples:[`a = [1, 2, 3, 4]\nprint([x * 2 for x in a])\nprint(sum(a) / len(a))\nm = [[1, 2], [3, 4]]\nprint([list(r) for r in zip(*m)])`],
 note:"أي عملية على مصفوفة كاملة (vectorized) أسرع بكتير من حلقة for.",
 exercises:[{q:"اكتب دالة transpose(m) ترجّع منقول المصفوفة (قائمة من قوائم).",start:`def transpose(m):\n    \n`,tests:[Y("t","assert transpose([[1,2],[3,4],[5,6]])==[[1,3,5],[2,4,6]]")]},{q:"اكتب دالة dot(a, b) ترجّع الضرب الداخلي لمتجهين.",start:`def dot(a, b):\n    \n`,tests:[Y("dot","assert dot([1,2,3],[4,5,6])==32")]}],
 quiz:[{q:"NumPy مشهورة بـ؟",o:["المصفوفات والحسابات السريعة","المواقع","الألعاب"],a:0},{q:"a * 2 على مصفوفة؟",o:["بتكرر المصفوفة","بتضرب كل عنصر","خطأ"],a:1}]},
{id:48,title:"pandas: تحليل البيانات (شرح)",mins:30,level:"المستوى 7: مكتبات ومشاريع",
 goals:["تفهم DataFrame","تعرف تقرا CSV وتفلتر وتجمّع","تحاكي الفكرة بقواميس"],
 body:`<p>pandas هي المكتبة الأشهر لتحليل الجداول. الـ <b>DataFrame</b> هو جدول بصفوف وأعمدة. (بتتثبّت بـ <code>pip install pandas</code> أو استخدم Google Colab.)</p>
 <pre class="out">import pandas as pd
df = pd.read_csv("sales.csv")
print(df.head())                    # أول 5 صفوف
print(df.describe())                # إحصائيات
big = df[df["amount"] &gt; 100]        # فلترة
print(df.groupby("city")["amount"].sum())
df["tax"] = df["amount"] * 0.14     # عمود جديد
df.to_csv("out.csv", index=False)</pre>
 <div class="diagram">${svg("CSV","DataFrame","تقرير")}</div><p>نفس المنطق بكود بايثون عادي:</p>`,
 examples:[`rows = [{"city": "Cairo", "amount": 120}, {"city": "Giza", "amount": 80}, {"city": "Cairo", "amount": 50}]\ntotals = {}\nfor r in rows:\n    totals[r["city"]] = totals.get(r["city"], 0) + r["amount"]\nprint(totals)\nprint([r for r in rows if r["amount"] > 100])`],
 note:"لو الداتا كبيرة أو معقدة استخدم pandas، ولو صغيرة قواميس وقوائم تكفي.",
 exercises:[{q:"اكتب دالة group_sum(rows, key, value) ترجّع قاموس مجموع value لكل key (محاكاة groupby).",start:`def group_sum(rows, key, value):\n    \n`,tests:[Y("g","assert group_sum([{'c':'a','v':1},{'c':'a','v':2},{'c':'b','v':5}],'c','v')=={'a':3,'b':5}")]}],
 quiz:[{q:"DataFrame هو؟",o:["جدول","صورة","ملف صوت"],a:0},{q:"groupby بتعمل؟",o:["تجمّع الصفوف حسب عمود","تحذف","ترسم"],a:0}]},
{id:49,title:"matplotlib: الرسوم البيانية (شرح)",mins:20,level:"المستوى 7: مكتبات ومشاريع",
 goals:["ترسم خط وأعمدة","تضيف عناوين","تحفظ الصورة"],
 body:`<p>matplotlib بترسم الرسوم البيانية. (بتتثبّت بـ <code>pip install matplotlib</code> أو استخدم Colab.)</p>
 <pre class="out">import matplotlib.pyplot as plt
x = [1, 2, 3, 4]
y = [10, 20, 15, 30]
plt.plot(x, y, marker="o")
plt.title("المبيعات")
plt.xlabel("الشهر"); plt.ylabel("القيمة")
plt.savefig("chart.png")
plt.show()

plt.bar(["A", "B", "C"], [5, 7, 3])    # أعمدة
plt.hist(data, bins=10)                 # توزيع</pre>
 <div class="diagram">${svg("بيانات","plt","رسم")}</div><p>وهنا رسم بسيط بالنصوص (كود بايثون عادي):</p>`,
 examples:[`data = {"A": 5, "B": 7, "C": 3}\nfor k, v in data.items():\n    print(k, "█" * v, v)`],
 note:"اختار نوع الرسم حسب السؤال: خط للتغيّر مع الوقت، أعمدة للمقارنة، hist للتوزيع.",
 exercises:[{q:"اكتب دالة bars(data) ترجّع نص فيه سطر لكل مفتاح بصيغة \"A:###\" (عدد # = القيمة).",start:`def bars(data):\n    \n`,tests:[Y("bars","assert bars({'A':3,'B':1})=='A:###\\nB:#'")]}],
 quiz:[{q:"أنسب رسم للمقارنة بين فئات؟",o:["bar","hist","plot فقط"],a:0}]},
{id:50,title:"التعامل مع الـ APIs و requests (شرح)",mins:25,level:"المستوى 7: مكتبات ومشاريع",
 goals:["تفهم HTTP و JSON APIs","تستخدم requests","تعالج الأخطاء وtimeout"],
 body:`<p>الـ API طريقة تخلي برنامجك يكلم خدمة على الإنترنت. بتبعت طلب HTTP وبترجع JSON. (<code>pip install requests</code>)</p>
 <pre class="out">import requests

r = requests.get("https://api.github.com/users/octocat", timeout=10)
r.raise_for_status()            # يرفع خطأ لو الحالة مش 200
data = r.json()
print(data["name"], data["public_repos"])

requests.post(url, json={"name": "Mido"}, headers={"Authorization": "Bearer TOKEN"})</pre>
 <div class="diagram">${svg("برنامجك","HTTP","API")}</div><p>ده شكل معالجة رد JSON (بيانات تجريبية):</p>`,
 examples:[`import json\nresponse = '{"user": {"name": "Octo", "repos": 8}, "items": [{"id": 1}, {"id": 2}]}'\ndata = json.loads(response)\nprint(data["user"]["name"], len(data["items"]))`],
 note:"أي مفتاح سري (API key) متحطوش في الكود، استخدم متغيرات البيئة.",
 exercises:[{q:"اكتب دالة ids(resp_text) بتاخد نص JSON فيه المفتاح items (قائمة من dict فيها id) وترجّع قائمة الـ ids.",start:`import json\n\ndef ids(resp_text):\n    \n`,tests:[Y("ids","assert ids('{\"items\":[{\"id\":1},{\"id\":7}]}')==[1,7]")]}],
 quiz:[{q:"أنسب timeout؟",o:["من غير","محدد","صفر"],a:1},{q:"الـ API key يتحط؟",o:["في الكود","في متغيرات البيئة","في GitHub"],a:1}]},
{id:51,title:"Flask: أول موقع ويب (شرح)",mins:35,level:"المستوى 7: مكتبات ومشاريع",
 goals:["تفهم الـ routes","تعمل صفحة وAPI بـ Flask","تفهم القوالب Templates"],
 body:`<p>Flask إطار عمل صغير وسهل لعمل مواقع وAPIs بـ بايثون. (على جهازك: <code>pip install flask</code>)</p>
 <pre class="out">from flask import Flask, jsonify, request, render_template_string

app = Flask(__name__)

@app.route("/")
def home():
    return "أهلاً بيك!"

@app.route("/hello/&lt;name&gt;")
def hello(name):
    return render_template_string("&lt;h1&gt;مرحباً {{ name }}&lt;/h1&gt;", name=name)

@app.route("/api/add", methods=["POST"])
def add():
    d = request.get_json()
    return jsonify(result=d["a"] + d["b"])

if __name__ == "__main__":
    app.run(debug=True)       # افتح http://127.0.0.1:5000</pre>
 <div class="diagram">${svg("المتصفح","route","دالة")}</div>
 <h2>مشروع صغير</h2><p>اعمل ملف app.py بالكود فوق وشغّله بـ <code>python app.py</code>. بعد كده جرّب إضافة قائمة مهام (to-do) كـ API: GET لعرض المهام و POST لإضافة. للنشر المجاني ممكن تستخدم PythonAnywhere أو Render.</p>
 <p>هنا بنحاكي منطق الـ routes بقاموس:</p>`,
 examples:[`routes = {}\ndef route(path):\n    def deco(fn):\n        routes[path] = fn\n        return fn\n    return deco\n\n@route("/")\ndef home():\n    return "أهلاً"\n\n@route("/about")\ndef about():\n    return "عننا"\n\nprint(routes["/about"](), list(routes))`],
 note:"ده بالظبط اللي بيعمله @app.route: بيسجّل الدالة تحت مسار.",
 exercises:[{q:"اكتب دالة dispatch(routes, path) ترجّع نتيجة الدالة المسجّلة أو \"404\" لو المسار مش موجود.",start:`def dispatch(routes, path):\n    \n`,tests:[Y("ok","assert dispatch({'/':lambda:'hi'},'/')=='hi'"),Y("404","assert dispatch({},'/x')=='404'")]}],
 quiz:[{q:"@app.route بتعمل؟",o:["بتربط مسار بدالة","بتحذف الدالة","بتشغل السيرفر"],a:0},{q:"أمر تثبيت Flask؟",o:["pip install flask","python flask","get flask"],a:0}]},
{id:52,title:"سحب بيانات الويب Web Scraping (شرح)",mins:20,level:"المستوى 7: مكتبات ومشاريع",
 goals:["تفهم HTML و selectors","تستخدم BeautifulSoup","تلتزم بآداب السحب"],
 body:`<p>الـ scraping بياخد بيانات من صفحات ويب. استخدمه بس على مواقع بتسمح (راجع robots.txt وشروط الموقع)، ولو فيه API رسمي فضّله.</p>
 <pre class="out">import requests
from bs4 import BeautifulSoup

html = requests.get("https://example.com", timeout=10).text
soup = BeautifulSoup(html, "html.parser")
print(soup.title.text)
for a in soup.select("a"):
    print(a.get("href"), a.text)</pre>
 <div class="diagram">${svg("HTML","BeautifulSoup","بيانات")}</div><p>تمرن على استخراج الروابط بـ regex من نص HTML:</p>`,
 examples:[`import re\nhtml = '<a href="/a">One</a> <a href="/b">Two</a>'\nprint(re.findall(r'href="([^"]+)">([^<]+)<', html))`],
 note:"اعمل تأخير بين الطلبات وماتحمّلش على السيرفر.",
 exercises:[{q:"اكتب دالة links(html) ترجّع قائمة قيم href من نص HTML.",start:`import re\n\ndef links(html):\n    \n`,tests:[Y("links","assert links('<a href=\"/x\">a</a><a href=\"/y\">b</a>')==['/x','/y']")]}],
 quiz:[{q:"أول حاجة تعملها قبل السحب؟",o:["تراجع robots.txt والشروط","تسحب كل حاجة","تخفي هويتك"],a:0}]},
{id:53,title:"واجهات سطح المكتب والألعاب: tkinter و pygame (شرح)",mins:25,level:"المستوى 7: مكتبات ومشاريع",
 goals:["تعمل نافذة بـ tkinter","تفهم حلقة اللعبة في pygame","تعرف الفرق بينهم"],
 body:`<pre class="out"># tkinter (جاهزة مع بايثون)
import tkinter as tk
root = tk.Tk()
root.title("عدّاد")
n = tk.IntVar(value=0)
tk.Label(root, textvariable=n, font=("Arial", 30)).pack()
tk.Button(root, text="زود", command=lambda: n.set(n.get() + 1)).pack()
root.mainloop()</pre>
 <pre class="out"># pygame: pip install pygame
import pygame
pygame.init()
screen = pygame.display.set_mode((400, 300))
x = 0
running = True
while running:                      # حلقة اللعبة
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            running = False
    x += 2
    screen.fill((20, 20, 30))
    pygame.draw.circle(screen, (255, 200, 0), (x % 400, 150), 20)
    pygame.display.flip()
pygame.quit()</pre>
 <div class="diagram">${svg("أحداث","تحديث","رسم")}</div><p>حلقة اللعبة: استقبل الأحداث، حدّث الحالة، ارسم. نحاكي التحديث:</p>`,
 examples:[`x, speed = 0, 3\nfor frame in range(5):\n    x = (x + speed) % 10\n    print(frame, x)`],
 note:"المشاريع دي بتشتغل على جهازك مش في المتصفح.",
 exercises:[{q:"اكتب دالة step(x, speed, width) ترجّع الموقع الجديد مع الالتفاف عند width.",start:`def step(x, speed, width):\n    \n`,tests:[Y("step","assert step(8,3,10)==1 and step(0,3,10)==3")]}],
 quiz:[{q:"حلقة اللعبة بتعمل؟",o:["أحداث ثم تحديث ثم رسم","رسم فقط","طباعة"],a:0}]},
{id:54,title:"مدخل إلى تعلّم الآلة Machine Learning (شرح)",mins:30,level:"المستوى 7: مكتبات ومشاريع",
 goals:["تفهم فكرة التدريب والتنبؤ","تعرف scikit-learn","تبني نموذج بسيط"],
 body:`<p>تعلّم الآلة: بدل ما نكتب القواعد بإيدينا، بنديّ البرنامج أمثلة وهو بيتعلّم القاعدة. الخطوات: بيانات، تقسيم تدريب/اختبار، تدريب نموذج، قياس الدقة.</p>
 <pre class="out">from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier

X, y = load_iris(return_X_y=True)
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2, random_state=0)
model = KNeighborsClassifier(3).fit(Xtr, ytr)
print(model.score(Xte, yte))      # الدقة</pre>
 <div class="diagram">${svg("بيانات","تدريب","تنبؤ")}</div><p>فكرة أقرب جار (KNN) بكود بسيط:</p>`,
 examples:[`def nearest(train, x):\n    return min(train, key=lambda p: abs(p[0] - x))[1]\n\ndata = [(1, "صغير"), (2, "صغير"), (9, "كبير"), (10, "كبير")]\nprint(nearest(data, 3), nearest(data, 8))`],
 note:"أهم حاجة في ML هي جودة البيانات، مش تعقيد النموذج.",
 exercises:[{q:"اكتب دالة accuracy(pred, true) ترجّع نسبة التطابق (بين 0 و 1).",start:`def accuracy(pred, true):\n    \n`,tests:[Y("acc","assert accuracy([1,0,1,1],[1,1,1,0])==0.5")]}],
 quiz:[{q:"ليه بنقسم البيانات تدريب/اختبار؟",o:["نقيس الأداء على بيانات جديدة","عشان السرعة","مفيش سبب"],a:0}]},
{id:55,title:"Git و GitHub للمبتدئين",mins:20,level:"المستوى 9: أدوات المحترفين",
 goals:["تفهم commit و branch","تستخدم الأوامر الأساسية","تنشر مشروعك"],
 body:`<p>Git بيحفظ تاريخ مشروعك وتقدر ترجع لأي نسخة. GitHub موقع بيستضيف المشاريع وتشارك فيها.</p>
 <pre class="out">git init
git add .
git commit -m "أول نسخة"
git branch feature       # فرع جديد
git switch feature
git switch main
git merge feature
git remote add origin https://github.com/user/repo.git
git push -u origin main</pre>
 <div class="diagram">${svg("add","commit","push")}</div>`,
 examples:[`history = []\ndef commit(msg, files):\n    history.append({"msg": msg, "files": dict(files)})\nfiles = {"a.py": "print(1)"}\ncommit("v1", files)\nfiles["a.py"] = "print(2)"\ncommit("v2", files)\nprint([c["msg"] for c in history], history[0]["files"]["a.py"])`],
 note:"اعمل commit صغير ورسالته واضحة. وماترفعش كلمات سر أو مفاتيح.",
 exercises:[{q:"اكتب دالة log(history) ترجّع رسائل الـ commits من الأحدث للأقدم.",start:`def log(history):\n    \n`,tests:[Y("log","assert log([{'msg':'a'},{'msg':'b'}])==['b','a']")]}],
 quiz:[{q:"git commit بتعمل؟",o:["بتحفظ لقطة من التغييرات","بترفع للإنترنت","بتحذف"],a:0},{q:"push بتعمل؟",o:["ترفع الـ commits لـ GitHub","تسحب","تعمل فرع"],a:0}]},
{id:56,title:"تصحيح الأخطاء والكود النظيف",mins:25,level:"المستوى 9: أدوات المحترفين",
 goals:["تقرا رسالة الخطأ","تستخدم print و pdb و logging","تكتب كود نظيف وتوثّقه"],
 body:`<p>أغلب وقت المبرمج بيروح في تصحيح الأخطاء. اقرأ رسالة الخطأ من آخر سطر لفوق: نوع الخطأ ثم السطر.</p>
 <pre class="out">import pdb; pdb.set_trace()     # وقف هنا وافحص المتغيرات
# أوامر: n (التالي) s (ادخل) c (كمّل) p x (اطبع) q (اخرج)</pre>
 <div class="diagram">${svg("خطأ","فحص","إصلاح")}</div>
 <ul><li>أسماء واضحة: <code>total_price</code> مش <code>tp</code>.</li><li>دالة تعمل حاجة واحدة.</li><li>docstring يشرح الدالة.</li><li>لا تكرر الكود (DRY).</li><li>اتبع PEP 8 (أدوات: black, flake8).</li></ul>`,
 examples:[`import logging\nlogging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s", force=True)\nlogging.info("بدأ البرنامج")\n\ndef area(w, h):\n    """ترجّع مساحة المستطيل."""\n    return w * h\n\nprint(area.__doc__, area(2, 3))`,`import traceback\ntry:\n    int("abc")\nexcept ValueError:\n    print(traceback.format_exc().splitlines()[-1])`],
 note:"أسهل طريقة لإيجاد الخطأ: قلّل المشكلة لأصغر مثال يعيد الخطأ.",
 exercises:[{q:"الدالة دي فيها خطأ: بتحسب المتوسط غلط. صلّحها لترجّع sum/len.",start:`def avg(xs):\n    return sum(xs) / (len(xs) + 1)\n`,tests:[Y("avg","assert avg([2,4])==3")]}],
 quiz:[{q:"أول حاجة تعملها لما يحصل خطأ؟",o:["تقرا الرسالة","تعيد كتابة الكود","تقفل"],a:0},{q:"DRY معناها؟",o:["لا تكرر نفسك","اكتب كتير","اكتب بسرعة"],a:0}]},
{id:57,title:"خريطة الطريق: إيه بعد كده؟",mins:15,level:"المستوى 9: أدوات المحترفين",
 goals:["تحدد مسارك","تعرف المشاريع اللي تبنيها","تعرف خطوات الشغل"],
 body:`<p>بعد الأساسيات اختار مسار واشتغل على مشاريع حقيقية. أفضل طريقة تتعلم هي إنك تبني حاجة.</p>
 <table class="tbl"><tr><th>المسار</th><th>تتعلم</th><th>مشروع مقترح</th></tr>
 <tr><td>تطوير ويب</td><td>Flask/Django, SQL, HTML/JS</td><td>مدوّنة أو متجر صغير</td></tr>
 <tr><td>تحليل بيانات</td><td>pandas, matplotlib, SQL</td><td>تحليل بيانات مبيعات</td></tr>
 <tr><td>ذكاء اصطناعي</td><td>numpy, scikit-learn, PyTorch</td><td>تصنيف صور أو نصوص</td></tr>
 <tr><td>أتمتة</td><td>os, requests, selenium</td><td>بوت يملّا نماذج أو يرتب ملفات</td></tr>
 <tr><td>ألعاب</td><td>pygame</td><td>لعبة ثعبان أو طيارة</td></tr></table>
 <h2>خطة 30 يوم</h2><ol><li>أسبوع 1: كرر المستويات 1 و2 وحل التدريب 1.</li><li>أسبوع 2: OOP والملفات والأخطاء.</li><li>أسبوع 3: مشروعين من المستوى 7.</li><li>أسبوع 4: مسار واحد تختاره وأول مشروعك الخاص.</li></ol>
 <p>اسأل 🤖 المساعد الذكي عن أي حاجة، واطلب منه يراجع كودك.</p>`,
 examples:[`plan = {"أسبوع 1": "أساسيات", "أسبوع 2": "OOP", "أسبوع 3": "مشاريع", "أسبوع 4": "مسارك"}\nfor w, t in plan.items():\n    print(w, "->", t)`],
 note:"اكتب كود كل يوم ولو 20 دقيقة. الاستمرار أهم من الكمية.",
 exercises:[{q:"اكتب دالة days_left(total, done) ترجّع عدد الأيام المتبقية (total - done) وما تقلش عن 0.",start:`def days_left(total, done):\n    \n`,tests:[Y("dl","assert days_left(30,10)==20 and days_left(30,40)==0")]}],
 quiz:[{q:"أفضل طريقة للتعلم؟",o:["بناء مشاريع","مشاهدة فقط","حفظ الكود"],a:0}]}
);
