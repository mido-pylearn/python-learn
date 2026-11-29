LESSONS.push(
{id:15,title:"الكلاسات والكائنات OOP",mins:30,level:"المستوى 4: البرمجة الكائنية",
 goals:["تعرّف class و object","تستخدم __init__ و self","تضيف methods"],
 body:`<p>الكلاس قالب، والكائن (object) نسخة منه. الكلاس بيجمع البيانات (attributes) والسلوك (methods) في مكان واحد.</p>
 <div class="diagram">${svg("class قالب","object 1 , 2","methods")}</div>`,
 examples:[`class Dog:\n    def __init__(self, name):\n        self.name = name\n\n    def bark(self):\n        return f"{self.name} بيقول هاو"\n\nd = Dog("Rex")\nprint(d.bark())`,`class Counter:\n    def __init__(self):\n        self.n = 0\n    def inc(self):\n        self.n += 1\n\nc = Counter()\nc.inc(); c.inc()\nprint(c.n)`],
 note:"self هو الكائن نفسه، لازم يكون أول باراميتر في أي method.",
 exercises:[
  {q:"اكتب كلاس Rectangle بـ w و h وmethod اسمها area ترجّع المساحة.",start:`class Rectangle:\n    def __init__(self, w, h):\n        \n    def area(self):\n        \n`,tests:[Y("3x4","assert Rectangle(3,4).area()==12")]},
  {q:"اكتب كلاس Account فيه balance (يبدأ من 0) و deposit(x) و withdraw(x) اللي ترفع ValueError لو الرصيد مش كفاية.",start:`class Account:\n    def __init__(self):\n        \n`,tests:[Y("deposit","a=Account(); a.deposit(50); assert a.balance==50"),Y("withdraw","a=Account(); a.deposit(50); a.withdraw(20); assert a.balance==30"),Y("error","a=Account()\ntry:\n    a.withdraw(1)\n    assert False\nexcept ValueError:\n    pass")]}],
 quiz:[{q:"__init__ بتتنفذ امتى؟",o:["لما نحذف الكائن","لما نعمل كائن جديد","لما نطبع"],a:1},{q:"self بيشاور على؟",o:["الكلاس","الكائن الحالي","الدالة"],a:1}]},
{id:16,title:"الوراثة Inheritance",mins:25,level:"المستوى 4: البرمجة الكائنية",
 goals:["ترث من كلاس","تستخدم super()","تفهم override"],
 body:`<p>الكلاس الابن بيورّث attributes و methods الأب، وممكن يعدّل عليها.</p>
 <div class="diagram">${svg("Animal","يرث","Dog")}</div>`,
 examples:[`class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return "..."\n\nclass Dog(Animal):\n    def speak(self):\n        return "هاو"\n\nclass Cat(Animal):\n    def speak(self):\n        return "ميو"\n\nfor a in [Dog("Rex"), Cat("Tom")]:\n    print(a.name, a.speak())`,`class Base:\n    def __init__(self, x):\n        self.x = x\nclass Child(Base):\n    def __init__(self, x, y):\n        super().__init__(x)\n        self.y = y\nc = Child(1, 2)\nprint(c.x, c.y, isinstance(c, Base))`],
 note:"تعدد الأشكال (polymorphism): نفس الاسم speak والنتيجة بتختلف حسب الكلاس.",
 exercises:[
  {q:"اكتب Shape فيها area ترجّع 0، و Square(side) ترث منها وتعدّل area.",start:`class Shape:\n    def area(self):\n        return 0\n\nclass Square(Shape):\n    \n`,tests:[Y("square","assert Square(3).area()==9"),Y("inherit","assert isinstance(Square(2),Shape)")]}],
 quiz:[{q:"super() بتستخدم عشان؟",o:["تحذف الأب","تستدعي كود الأب","تعمل كلاس جديد"],a:1},{q:"override يعني؟",o:["الابن يعيد تعريف method للأب","نمسح الكلاس","نكرر الكود"],a:0}]},
{id:17,title:"Methods الخاصة و dataclass",mins:25,level:"المستوى 4: البرمجة الكائنية",
 goals:["تستخدم __str__ و __repr__","تعمل operator overloading","تستخدم dataclass"],
 body:`<p>الـ dunder methods (بين شرطتين سفليتين) بتخلي كائناتك تتصرف زي الأنواع الجاهزة.</p>
 <div class="diagram">${svg("__str__","__add__","__len__")}</div>`,
 examples:[`class Point:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n    def __str__(self):\n        return f"({self.x}, {self.y})"\n    def __add__(self, o):\n        return Point(self.x + o.x, self.y + o.y)\n\nprint(Point(1, 2) + Point(3, 4))`,`from dataclasses import dataclass\n\n@dataclass\nclass Book:\n    title: str\n    pages: int = 100\n\nb = Book("Python")\nprint(b)\nprint(b == Book("Python"))`],
 note:"dataclass بتكتبلك __init__ و __repr__ و __eq__ لوحدها.",
 exercises:[
  {q:"اكتب كلاس Vector(x, y) يدعم + و __str__ بشكل \"Vector(x, y)\".",start:`class Vector:\n    \n`,tests:[Y("add","assert str(Vector(1,2)+Vector(2,3))=='Vector(3, 5)'")]}],
 quiz:[{q:"أي method بتتنفذ مع print(obj)؟",o:["__init__","__str__","__add__"],a:1},{q:"@dataclass بتوفر؟",o:["تعليق","كود مكرر زي __init__","سرعة"],a:1}]},
{id:18,title:"Iterators و Generators",mins:25,level:"المستوى 5: متقدم",
 goals:["تفهم yield","تكتب generator","توفر الذاكرة مع بيانات كبيرة"],
 body:`<p>الـ generator دالة بتطلّع القيم واحدة واحدة بـ <code>yield</code> بدل ما تبني قائمة كاملة في الذاكرة.</p>
 <div class="diagram">${svg("yield","قيمة قيمة","من غير قائمة كاملة")}</div>`,
 examples:[`def count_up(n):\n    i = 1\n    while i <= n:\n        yield i\n        i += 1\n\nfor x in count_up(3):\n    print(x)`,`def fib():\n    a, b = 0, 1\n    while True:\n        yield a\n        a, b = b, a + b\n\ng = fib()\nprint([next(g) for _ in range(8)])`,`total = sum(n * n for n in range(1000))\nprint(total)`],
 note:"generator expression بأقواس عادية: (x for x in ...).",
 exercises:[
  {q:"اكتب generator اسمه evens(limit) بيطلّع الأعداد الزوجية من 0 لحد limit.",start:`def evens(limit):\n    \n`,tests:[Y("evens","assert list(evens(6))==[0,2,4,6]")]}],
 quiz:[{q:"yield بتعمل إيه؟",o:["تنهي البرنامج","ترجّع قيمة وتكمّل بعدين","تطبع"],a:1},{q:"ميزة generator؟",o:["بتوفر ذاكرة","بتغيّر النوع","بتحذف الأخطاء"],a:0}]},
{id:19,title:"Decorators و Closures",mins:25,level:"المستوى 5: متقدم",
 goals:["تفهم إن الدالة قيمة","تكتب closure","تكتب decorator بسيط"],
 body:`<p>الـ decorator دالة بتاخد دالة وترجّع دالة معدّلة، بنستخدمه بعلامة <code>@</code>.</p>
 <div class="diagram">${svg("دالتك","@decorator","دالة معدّلة")}</div>`,
 examples:[`def make_multiplier(n):\n    def mul(x):\n        return x * n\n    return mul\n\ndouble = make_multiplier(2)\nprint(double(5))`,`def shout(fn):\n    def wrapper(*a, **k):\n        return fn(*a, **k).upper()\n    return wrapper\n\n@shout\ndef hi(name):\n    return "hello " + name\n\nprint(hi("mido"))`],
 note:"استخدم functools.wraps عشان تحافظ على اسم الدالة الأصلية.",
 exercises:[
  {q:"اكتب decorator اسمه twice بيستدعي الدالة مرتين ويرجّع نتيجة آخر مرة.",start:`def twice(fn):\n    \n`,tests:[Y("twice","calls=[]\n@twice\ndef f():\n    calls.append(1)\n    return len(calls)\nassert f()==2 and len(calls)==2")]}],
 quiz:[{q:"@d فوق دالة يعني؟",o:["تعليق","f = d(f)","حذف f"],a:1},{q:"closure هي؟",o:["دالة بتفتكر متغيرات الدالة اللي حواليها","ملف","كلاس"],a:0}]},
{id:20,title:"التعابير النمطية Regex",mins:25,level:"المستوى 5: متقدم",
 goals:["تبحث في نص بنمط","تستخدم re.findall و re.sub","تتحقق من صيغة"],
 body:`<p>الـ regex لغة وصف أنماط النصوص: أرقام، حروف، إيميلات...</p>
 <div class="diagram">${svg("نمط","re","نتيجة")}</div>`,
 examples:[`import re\ntext = "اتصل 0123 أو 4567"\nprint(re.findall(r"\\d+", text))`,`import re\nprint(re.sub(r"\\s+", " ", "a   b    c"))\nprint(bool(re.fullmatch(r"[a-z]+@[a-z]+\\.com", "me@site.com")))`],
 note:"\\d رقم، \\w حرف أو رقم، \\s مسافة، + مرة أو أكتر، * صفر أو أكتر.",
 exercises:[
  {q:"اكتب دالة numbers(s) ترجّع قائمة الأرقام الصحيحة اللي في النص كأعداد int.",start:`import re\n\ndef numbers(s):\n    \n`,tests:[Y("numbers","assert numbers('a1 b22 c333')==[1,22,333]")]}],
 quiz:[{q:"أي نمط للأرقام؟",o:["\\w","\\d","\\s"],a:1},{q:"re.sub بتعمل؟",o:["تبحث","تستبدل","تقسّم"],a:1}]},
{id:21,title:"JSON والبيانات",mins:20,level:"المستوى 5: متقدم",
 goals:["تحوّل dict إلى JSON والعكس","تتعامل مع CSV","تحفظ بيانات في ملف"],
 body:`<p>JSON هو الشكل الأشهر لتبادل البيانات بين البرامج والمواقع.</p>
 <div class="diagram">${svg("dict","json.dumps","نص JSON")}</div>`,
 examples:[`import json\ndata = {"name": "Mido", "skills": ["py", "js"]}\ntext = json.dumps(data, ensure_ascii=False)\nprint(text)\nprint(json.loads(text)["skills"][0])`,`import csv, io\nrows = "name,age\\nAli,30\\nSara,25"\nr = csv.DictReader(io.StringIO(rows))\nprint([row["name"] for row in r])`],
 note:"dumps/loads للنصوص، dump/load للملفات.",
 exercises:[
  {q:"اكتب دالة to_json(d) ترجّع نص JSON مرتب المفاتيح (sort_keys=True).",start:`import json\n\ndef to_json(d):\n    \n`,tests:[Y("json","assert to_json({'b':1,'a':2})=='{\"a\": 2, \"b\": 1}'")]}],
 quiz:[{q:"json.loads بتحوّل؟",o:["dict إلى نص","نص إلى dict","ملف إلى نص"],a:1},{q:"CSV هو؟",o:["جدول نصي","صورة","فيديو"],a:0}]},
{id:22,title:"التعامل مع الوقت والتواريخ",mins:15,level:"المستوى 5: متقدم",
 goals:["تحسب فروق التواريخ","تنسّق تاريخ","تفهم datetime و timedelta"],
 body:`<p>وحدة <code>datetime</code> بتتعامل مع التواريخ والأوقات وتحسب الفروق بينهم.</p>
 <div class="diagram">${svg("date","timedelta","تاريخ جديد")}</div>`,
 examples:[`from datetime import datetime, timedelta\nt = datetime(2026, 3, 1, 14, 30)\nprint(t.strftime("%d/%m/%Y %H:%M"))\nprint(t + timedelta(hours=10))\nprint((datetime(2026,3,10) - datetime(2026,3,1)).days)`],
 note:"%Y سنة، %m شهر، %d يوم، %H ساعة، %M دقيقة.",
 exercises:[
  {q:"اكتب دالة add_days(d, n) ترجّع تاريخ بعد n يوم (d من نوع date).",start:`from datetime import date, timedelta\n\ndef add_days(d, n):\n    \n`,tests:[Y("add","from datetime import date\nassert add_days(date(2026,1,30),3)==date(2026,2,2)")]}],
 quiz:[{q:"فرق تاريخين بيرجّع؟",o:["timedelta","int","str"],a:0},{q:"%Y معناها؟",o:["الشهر","السنة","اليوم"],a:1}]},
{id:23,title:"الخوارزميات: البحث والفرز",mins:30,level:"المستوى 6: خوارزميات",
 goals:["تفهم البحث الخطي والثنائي","تكتب فرز بسيط","تقيس التعقيد بشكل مبسط"],
 body:`<p>الخوارزمية هي خطوات حل مشكلة. اختيار الخوارزمية الصح ممكن يخلي البرنامج أسرع آلاف المرات.</p>
 <div class="diagram">${svg("بحث خطي","بحث ثنائي","أسرع")}</div>`,
 examples:[`def binary_search(a, x):\n    lo, hi = 0, len(a) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if a[mid] == x:\n            return mid\n        if a[mid] < x:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n\nprint(binary_search([1, 3, 5, 7, 9], 7))`,`def bubble(a):\n    a = a[:]\n    for i in range(len(a)):\n        for j in range(len(a) - 1 - i):\n            if a[j] > a[j + 1]:\n                a[j], a[j + 1] = a[j + 1], a[j]\n    return a\n\nprint(bubble([4, 2, 9, 1]))`],
 note:"البحث الثنائي بيشتغل على قائمة مرتبة بس. تعقيده O(log n).",
 exercises:[
  {q:"اكتب دالة linear_search(a, x) ترجّع موقع x أو -1.",start:`def linear_search(a, x):\n    \n`,tests:[Y("found","assert linear_search([4,5,6],6)==2"),Y("missing","assert linear_search([4,5,6],9)==-1")]},
  {q:"اكتب دالة selection_sort(a) ترجّع قائمة مرتبة تصاعدياً من غير استخدام sorted أو sort.",start:`def selection_sort(a):\n    \n`,tests:[Y("sort","assert selection_sort([3,1,2])==[1,2,3]")]}],
 quiz:[{q:"البحث الثنائي محتاج؟",o:["قائمة مرتبة","قاموس","ملف"],a:0},{q:"تعقيد البحث الثنائي؟",o:["O(n)","O(log n)","O(n²)"],a:1}]},
{id:24,title:"الاستدعاء الذاتي Recursion",mins:25,level:"المستوى 6: خوارزميات",
 goals:["تكتب دالة تنادي نفسها","تحدد الحالة الأساسية","تستخدم memoization"],
 body:`<p>الدالة التعاودية بتحل المشكلة بتقسيمها لمشكلة أصغر من نفس النوع. لازم يكون فيه حالة أساسية توقف التكرار.</p>
 <div class="diagram">${svg("حالة أساسية","تنادي نفسها","تقترب من الأساس")}</div>`,
 examples:[`def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\n\nprint(fact(5))`,`from functools import lru_cache\n\n@lru_cache(None)\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint(fib(40))`],
 note:"من غير حالة أساسية بتحصل RecursionError.",
 exercises:[
  {q:"اكتب دالة power(a, n) بالاستدعاء الذاتي (n >= 0).",start:`def power(a, n):\n    \n`,tests:[Y("2^10","assert power(2,10)==1024"),Y("x^0","assert power(5,0)==1")]},
  {q:"اكتب دالة flatten(lst) تسطّح قائمة متداخلة لأي عمق.",start:`def flatten(lst):\n    \n`,tests:[Y("flatten","assert flatten([1,[2,[3,4]],5])==[1,2,3,4,5]")]}],
 quiz:[{q:"أهم شرط في الدالة التعاودية؟",o:["حالة أساسية","متغير عام","كلاس"],a:0},{q:"memoization معناها؟",o:["تخزين النتايج","حذف الكود","تشفير"],a:0}]}
);
