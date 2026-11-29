LESSONS.push(
{id:25,title:"الاختبارات والتحقق assert",mins:20,level:"المستوى 6: خوارزميات",
 goals:["تكتب اختبارات بسيطة","تستخدم assert","تفهم unittest"],
 body:`<p>الاختبار كود بيتأكد إن كودك شغال صح. أبسط شكل هو <code>assert</code>: لو الشرط غلط بيرفع خطأ.</p>
 <div class="diagram">${svg("كودك","assert","نجح أو فشل")}</div>`,
 examples:[`def add(a, b):\n    return a + b\n\nassert add(2, 3) == 5\nassert add(-1, 1) == 0\nprint("كل الاختبارات نجحت")`,`import unittest\n\nclass T(unittest.TestCase):\n    def test_upper(self):\n        self.assertEqual("a".upper(), "A")\n\nr = unittest.TextTestRunner().run(unittest.defaultTestLoader.loadTestsFromTestCase(T))\nprint(r.wasSuccessful())`],
 note:"اكتب الاختبار للحالات العادية وللحالات الحدّية (قائمة فاضية، صفر، سالب).",
 exercises:[
  {q:"اكتب دالة is_even(n) ثم 3 assert تختبرها، واطبع \"ok\" في الآخر.",start:`def is_even(n):\n    \n`,tests:[T("ok","ok")]}],
 quiz:[{q:"assert False بيعمل؟",o:["بيطبع","بيرفع AssertionError","مفيش حاجة"],a:1},{q:"أفضل وقت تكتب الاختبار؟",o:["مع الكود","مفيش داعي","في الآخر بس"],a:0}]},
{id:26,title:"المكتبات و pip والبيئات",mins:15,level:"المستوى 7: مكتبات ومشاريع",
 goals:["تفهم pip و venv","تعرف أشهر المكتبات","تعرف تختار مكتبة لمشكلتك"],
 body:`<p>مكتبات بايثون الخارجية بتتثبّت بـ <code>pip</code>. الأفضل تشتغل جوه بيئة افتراضية لكل مشروع.</p>
 <div class="diagram">${svg("pip install","بيئة venv","مكتبة جاهزة")}</div>
 <div class="card"><b>الأوامر على جهازك (مش بتشتغل هنا في المتصفح):</b><pre class="out">python -m venv .venv
source .venv/bin/activate   # على ويندوز: .venv\\Scripts\\activate
pip install requests numpy pandas
pip freeze > requirements.txt</pre></div>
 <h2>أشهر المكتبات</h2><ul><li><b>requests</b>: طلبات HTTP والـ APIs.</li><li><b>numpy / pandas</b>: الأرقام وتحليل البيانات.</li><li><b>matplotlib</b>: الرسوم البيانية.</li><li><b>flask / django / fastapi</b>: مواقع وAPIs.</li><li><b>pytest</b>: اختبارات.</li><li><b>pygame</b>: ألعاب.</li><li><b>scikit-learn / PyTorch</b>: تعلّم الآلة.</li><li><b>beautifulsoup4 / selenium</b>: سحب بيانات الويب وأتمتة المتصفح.</li><li><b>tkinter</b>: واجهات سطح مكتب (جاهزة مع بايثون).</li></ul>`,
 examples:[`import sys, platform\nprint(sys.version_info[:2] >= (3, 8))\nprint(type(platform.python_version()))`],
 note:"المتصفح هنا بيشغّل بايثون المحدودة. للمكتبات الخارجية ثبّت بايثون على جهازك أو استخدم Google Colab.",
 exercises:[{q:"اطبع True لو إصدار بايثون 3 أو أحدث (استخدم sys.version_info).",start:`import sys\n`,tests:[T("True","True")]}],
 quiz:[{q:"أمر تثبيت مكتبة؟",o:["pip install","python get","install pip"],a:0},{q:"venv بتعمل؟",o:["بتشغّل أسرع","بيئة معزولة لمكتبات المشروع","بتفتح الملفات"],a:1}]},
{id:27,title:"أسلوب بايثون Pythonic",mins:20,level:"المستوى 7: مكتبات ومشاريع",
 goals:["تكتب كود مقروء","تستخدم الأدوات الجاهزة","تتجنب الأخطاء الشائعة"],
 body:`<p>بايثونك يبقى أحسن لما تستخدم الأدوات الجاهزة وتكتب كود واضح (PEP 8).</p>
 <div class="diagram">${svg("واضح","جاهز","pythonic")}</div>`,
 examples:[`names = ["a", "b", "c"]\nfor i, n in enumerate(names, 1):\n    print(i, n)\nfor x, y in zip([1, 2], ["x", "y"]):\n    print(x, y)`,`nums = [3, 1, 2]\nprint(any(n > 2 for n in nums), all(n > 0 for n in nums))\nprint(sorted(nums, reverse=True), min(nums), max(nums))`,`a, b = 1, 2\na, b = b, a\nprint(a, b)\nfirst, *rest = [1, 2, 3, 4]\nprint(first, rest)\nx = 5\nprint("كبير" if x > 3 else "صغير")`],
 note:"أسماء snake_case للمتغيرات والدوال، وCamelCase للكلاسات.",
 exercises:[
  {q:"اكتب دالة swap_pairs(lst) ترجّع قائمة tuples من العنصرين المتجاورين باستخدام zip (lst[::2], lst[1::2]).",start:`def swap_pairs(lst):\n    \n`,tests:[Y("pairs","assert swap_pairs([1,2,3,4])==[(1,2),(3,4)]")]}],
 quiz:[{q:"zip بتعمل؟",o:["تضغط ملفات","تجمع قوائم عنصر بعنصر","تفرز"],a:1},{q:"أسلوب تسمية الدوال؟",o:["snake_case","CamelCase","UPPER"],a:0}]},
{id:28,title:"مشروع 1: لعبة تخمين الرقم",mins:30,level:"المستوى 7: مكتبات ومشاريع",
 goals:["تجمّع الشروط والحلقات والدوال","تكتب منطق لعبة","تختبر كودك"],
 body:`<p>مشروع صغير: البرنامج يختار رقم سري، واللاعب يخمّن والبرنامج يقول أعلى أو أقل. هنا بنفصل <b>المنطق</b> عن الإدخال عشان نقدر نختبره.</p>
 <div class="diagram">${svg("رقم سري","تخمين","أعلى / أقل")}</div>`,
 examples:[`def judge(secret, guess):\n    if guess == secret:\n        return "صح"\n    return "أقل" if guess > secret else "أعلى"\n\ndef play(secret, guesses):\n    for n, g in enumerate(guesses, 1):\n        r = judge(secret, g)\n        print(n, g, r)\n        if r == "صح":\n            return n\n    return None\n\nprint(play(42, [50, 30, 42]))`],
 note:"في الجهاز الحقيقي استبدل قائمة guesses بـ input() واستخدم random.randint(1, 100) للسر.",
 exercises:[
  {q:"اكتب دالة judge(secret, guess) ترجّع \"صح\" أو \"أقل\" (لو التخمين أكبر) أو \"أعلى\".",start:`def judge(secret, guess):\n    \n`,tests:[Y("صح","assert judge(5,5)=='صح'"),Y("أقل","assert judge(5,9)=='أقل'"),Y("أعلى","assert judge(5,1)=='أعلى'")]},
  {q:"عدّل اللعبة: اكتب max_tries(secret, guesses, limit) ترجّع True لو اللاعب فاز في limit محاولات أو أقل.",start:`def max_tries(secret, guesses, limit):\n    \n`,tests:[Y("win","assert max_tries(7,[1,7],2) is True"),Y("lose","assert max_tries(7,[1,2,7],2) is False")]}],
 quiz:[{q:"ليه فصلنا judge عن الإدخال؟",o:["عشان نختبرها بسهولة","مفيش سبب","عشان تبقى أبطأ"],a:0}]},
{id:29,title:"مشروع 2: قائمة المهام To-Do",mins:35,level:"المستوى 7: مكتبات ومشاريع",
 goals:["تصمم كلاس","تحفظ وتحمّل من JSON","تبني نظام صغير كامل"],
 body:`<p>نبني مدير مهام: إضافة، إنجاز، حذف، وحفظ في ملف JSON. المشروع بيجمّع الكلاسات والقوائم والملفات.</p>
 <div class="diagram">${svg("add","done","save")}</div>`,
 examples:[`import json\n\nclass Todo:\n    def __init__(self):\n        self.items = []\n    def add(self, text):\n        self.items.append({"text": text, "done": False})\n    def done(self, i):\n        self.items[i]["done"] = True\n    def pending(self):\n        return [t["text"] for t in self.items if not t["done"]]\n    def save(self, path):\n        with open(path, "w", encoding="utf-8") as f:\n            json.dump(self.items, f, ensure_ascii=False)\n    def load(self, path):\n        with open(path, encoding="utf-8") as f:\n            self.items = json.load(f)\n\nt = Todo()\nt.add("ذاكر بايثون"); t.add("اشتري خبز"); t.done(0)\nt.save("todo.json")\nu = Todo(); u.load("todo.json")\nprint(u.pending())`],
 note:"فكرة للتطوير: أضف أولوية وتاريخ استحقاق وبحث بالنص.",
 exercises:[
  {q:"اكتب كلاس Todo فيه add(text) و remove(i) و count() ترجّع عدد المهام.",start:`class Todo:\n    def __init__(self):\n        self.items = []\n    \n`,tests:[Y("add","t=Todo(); t.add('a'); t.add('b'); assert t.count()==2"),Y("remove","t=Todo(); t.add('a'); t.add('b'); t.remove(0); assert t.count()==1")]}],
 quiz:[{q:"أنسب نوع بيانات لتخزين مهام وحالتها؟",o:["list من dict","int","tuple واحدة"],a:0}]},
{id:30,title:"مشروع 3: آلة حاسبة وتحليل تعابير",mins:35,level:"المستوى 7: مكتبات ومشاريع",
 goals:["تحلل نص رياضي","تتعامل مع الأخطاء","تبني parser بسيط"],
 body:`<p>نبني حاسبة بتحسب تعبير نصي زي <code>"2 + 3 * 4"</code> بدون eval (لأنها خطيرة مع مدخلات المستخدم).</p>
 <div class="diagram">${svg("نص","tokens","ناتج")}</div>`,
 examples:[`import re\n\ndef calc(expr):\n    tokens = re.findall(r"\\d+\\.?\\d*|[+\\-*/]", expr)\n    # أولاً الضرب والقسمة\n    out = [float(tokens[0])]\n    i = 1\n    while i < len(tokens):\n        op, n = tokens[i], float(tokens[i + 1])\n        if op == "*":\n            out[-1] *= n\n        elif op == "/":\n            out[-1] /= n\n        else:\n            out += [op, n]\n        i += 2\n    res = out[0]\n    for j in range(1, len(out), 2):\n        res = res + out[j + 1] if out[j] == "+" else res - out[j + 1]\n    return res\n\nprint(calc("2 + 3 * 4"))\nprint(calc("10 / 4 - 1"))`],
 note:"لا تستخدم eval() على مدخلات من المستخدم أبداً. ممكن تنفّذ كود ضار.",
 exercises:[
  {q:"اكتب دالة tokens(expr) ترجّع قائمة الأرقام والعمليات من نص مثل \"1+22*3\".",start:`import re\n\ndef tokens(expr):\n    \n`,tests:[Y("tokens","assert tokens('1+22*3')==['1','+','22','*','3']")]}],
 quiz:[{q:"ليه نتجنب eval؟",o:["بطيئة","ممكن تنفّذ كود ضار","مش موجودة"],a:1}]},
{id:31,title:"مشروع 4: تحليل بيانات الدرجات",mins:30,level:"المستوى 7: مكتبات ومشاريع",
 goals:["تحلل بيانات بالقواميس","تحسب متوسطات وترتيب","تستخدم statistics"],
 body:`<p>عندنا درجات طلاب، ونطلّع تقرير: المتوسط، الأعلى، ترتيب الطلاب، ومين نجح.</p>
 <div class="diagram">${svg("بيانات","تحليل","تقرير")}</div>`,
 examples:[`import statistics as st\n\nscores = {"Ali": 78, "Sara": 92, "Omar": 55, "Nour": 88}\nprint("المتوسط:", st.mean(scores.values()))\nprint("الوسيط:", st.median(scores.values()))\nfor name, s in sorted(scores.items(), key=lambda kv: -kv[1]):\n    print(name, s, "نجح" if s >= 60 else "راسب")`],
 note:"في العالم الحقيقي استخدم pandas للجداول الكبيرة.",
 exercises:[
  {q:"اكتب دالة top(scores, n) ترجّع أسماء أعلى n طلاب.",start:`def top(scores, n):\n    \n`,tests:[Y("top","assert top({'a':1,'b':3,'c':2},2)==['b','c']")]},
  {q:"اكتب دالة grade(s) ترجّع A لـ 90+ و B لـ 80+ و C لـ 70+ وإلا F.",start:`def grade(s):\n    \n`,tests:[Y("A","assert grade(95)=='A'"),Y("B","assert grade(80)=='B'"),Y("F","assert grade(10)=='F'")]}],
 quiz:[{q:"أي وحدة بتحسب المتوسط والوسيط؟",o:["statistics","random","json"],a:0}]},
{id:32,title:"مشروع 5: لعبة XO",mins:35,level:"المستوى 7: مكتبات ومشاريع",
 goals:["تمثل اللوحة بقائمة","تكتب منطق الفوز","تنظّم الكود في دوال"],
 body:`<p>نبني منطق لعبة XO: لوحة 9 خانات، ودالة تحدد الفائز.</p>
 <div class="diagram">${svg("لوحة 3×3","فحص الصفوف","فائز؟")}</div>`,
 examples:[`LINES = [(0,1,2),(3,4,5),(6,7,8),(0,3,6),(1,4,7),(2,5,8),(0,4,8),(2,4,6)]\n\ndef winner(b):\n    for a, c, d in LINES:\n        if b[a] != " " and b[a] == b[c] == b[d]:\n            return b[a]\n    return None\n\ndef show(b):\n    for r in range(0, 9, 3):\n        print("|".join(b[r:r+3]))\n\nboard = list("XOXOXO   ")\nboard[8] = "X"\nshow(board)\nprint(winner(board))`],
 note:"فكرة للتطوير: لاعب كمبيوتر بيختار خانة عشوائية بـ random.choice.",
 exercises:[
  {q:"اكتب دالة is_full(b) ترجّع True لو مفيش خانة فاضية (\" \").",start:`def is_full(b):\n    \n`,tests:[Y("full","assert is_full(list('XOXOXOXOX')) is True"),Y("not full","assert is_full(list('XO       ')) is False")]}],
 quiz:[{q:"كام خط فوز في XO؟",o:["6","8","9"],a:1}]},
{id:33,title:"ورقة مرجعية 1: الأساسيات",mins:10,level:"المستوى 8: مراجع وتدريب",
 goals:["تراجع الصيغ الأساسية بسرعة"],
 body:`<div class="card"><b>الأنواع والعمليات</b><pre class="out">int float str bool None
+ - * / // % **       # // قسمة صحيحة، % باقي، ** أس
== != &lt; &gt; &lt;= &gt;=    and or not
len(x) type(x) int(x) str(x) float(x)</pre></div>
 <div class="card"><b>التحكم</b><pre class="out">if c: ... elif c2: ... else: ...
for x in seq: ...        while c: ...
break  continue  pass    range(a, b, step)</pre></div>
 <div class="card"><b>الدوال</b><pre class="out">def f(a, b=1, *args, **kw): return a
lambda x: x * 2
map  filter  sorted(key=)  enumerate  zip  any  all  sum  min  max</pre></div>
 <div class="card"><b>النصوص</b><pre class="out">s[a:b]  s[::-1]  s.split()  ",".join(l)
s.strip()  s.lower()  s.upper()  s.replace(a,b)
s.startswith(p)  s.find(x)  f"{x:.2f}"</pre></div>`,
 examples:[`print(7 // 2, 7 % 2, 2 ** 10)\nprint(sorted([3, 1, 2], reverse=True))`],
 note:"احتفظ بالصفحة دي مفتوحة وانت بتحل التمارين.",
 exercises:[{q:"اطبع ناتج 17 % 5 ثم 17 // 5 كل واحد في سطر.",start:``,tests:[T("2 ثم 3","2\n3")]}],
 quiz:[{q:"// معناها؟",o:["قسمة عشرية","قسمة صحيحة","أس"],a:1},{q:"** معناها؟",o:["ضرب","أس","باقي"],a:1}]},
{id:34,title:"ورقة مرجعية 2: هياكل البيانات والكلاسات",mins:10,level:"المستوى 8: مراجع وتدريب",
 goals:["تراجع القوائم والقواميس والكلاسات"],
 body:`<div class="card"><b>list</b><pre class="out">a = [1,2]  a.append(x)  a.insert(i,x)  a.pop()  a.remove(x)
a.sort()  a.reverse()  a[1:3]  a.copy()  a + b  x in a</pre></div>
 <div class="card"><b>dict / set / tuple</b><pre class="out">d = {"k": 1}  d["k"]  d.get("k", 0)  d.items()  d.keys()  d.values()
s = {1,2}  s.add(3)  s &amp; t  s | t  s - t
t = (1, 2)  x, y = t</pre></div>
 <div class="card"><b>Comprehension</b><pre class="out">[f(x) for x in seq if c]   {k: v for ...}   {x for ...}</pre></div>
 <div class="card"><b>class</b><pre class="out">class A(Base):
    def __init__(self, x):
        super().__init__()
        self.x = x
    def __str__(self): return str(self.x)</pre></div>
 <div class="card"><b>أخطاء وملفات</b><pre class="out">try: ... except ValueError as e: ... finally: ...
raise ValueError("msg")
with open(p, "r", encoding="utf-8") as f: f.read()</pre></div>`,
 examples:[`d = {"a": 1, "b": 2}\nprint({v: k for k, v in d.items()})`],
 note:"المرجع للمراجعة، التعلم الحقيقي بالتجربة.",
 exercises:[{q:"اطبع قائمة مربعات الأعداد الفردية من 1 إلى 9.",start:``,tests:[T("المربعات","[1, 9, 25, 49, 81]")]}],
 quiz:[{q:"أي دالة للقاموس ترجّع قيمة مع افتراضي؟",o:["get","find","fetch"],a:0},{q:"set بتشيل؟",o:["الترتيب","التكرار","الأرقام"],a:1}]},
{id:35,title:"تدريب 1: مسائل المبتدئين",mins:40,level:"المستوى 8: مراجع وتدريب",
 goals:["تحل مسائل متنوعة بسرعة","تتمرن على التفكير"],
 body:`<p>مجموعة مسائل قصيرة بدون شرح. حاول تحل كل واحدة لوحدك قبل ما تسأل المساعد الذكي.</p>`,
 examples:[`print("ابدأ")`],
 note:"لو علقت، اسأل 🤖 المساعد الذكي: \"ساعدني في حل المسألة رقم كذا من غير ما تديني الحل كامل\".",
 exercises:[
  {q:"اكتب دالة fizzbuzz(n) ترجّع \"FizzBuzz\" لو n يقبل القسمة على 3 و5، \"Fizz\" على 3، \"Buzz\" على 5، وإلا نص n.",start:`def fizzbuzz(n):\n    \n`,tests:[Y("15","assert fizzbuzz(15)=='FizzBuzz'"),Y("9","assert fizzbuzz(9)=='Fizz'"),Y("10","assert fizzbuzz(10)=='Buzz'"),Y("7","assert fizzbuzz(7)=='7'")]},
  {q:"اكتب دالة is_prime(n) ترجّع True لو n عدد أولي.",start:`def is_prime(n):\n    \n`,tests:[Y("primes","assert is_prime(2) and is_prime(13) and is_prime(97)"),Y("non primes","assert not is_prime(1) and not is_prime(15)")]},
  {q:"اكتب دالة factorial(n) بدون recursion.",start:`def factorial(n):\n    \n`,tests:[Y("fact","assert factorial(0)==1 and factorial(5)==120")]},
  {q:"اكتب دالة vowels(s) ترجّع عدد الحروف المتحركة (aeiou).",start:`def vowels(s):\n    \n`,tests:[Y("vowels","assert vowels('Python is fun')==3")]},
  {q:"اكتب دالة digits_sum(n) ترجّع مجموع أرقام العدد.",start:`def digits_sum(n):\n    \n`,tests:[Y("sum","assert digits_sum(1234)==10")]},
  {q:"اكتب دالة max_of(lst) ترجّع أكبر رقم من غير max().",start:`def max_of(lst):\n    \n`,tests:[Y("max","assert max_of([3,9,2])==9")]},
  {q:"اكتب دالة anagram(a, b) ترجّع True لو الكلمتين نفس الحروف.",start:`def anagram(a, b):\n    \n`,tests:[Y("anagram","assert anagram('listen','silent') and not anagram('a','b')")]},
  {q:"اكتب دالة fib_list(n) ترجّع أول n رقم من متتالية فيبوناتشي تبدأ 0 و1.",start:`def fib_list(n):\n    \n`,tests:[Y("fib","assert fib_list(7)==[0,1,1,2,3,5,8]")]}],
 quiz:[{q:"أي دالة بتعدّ العناصر؟",o:["len","size","count_all"],a:0}]},
{id:36,title:"تدريب 2: مسائل متوسطة وأسئلة مقابلات",mins:45,level:"المستوى 8: مراجع وتدريب",
 goals:["تحل مسائل شائعة في المقابلات","تقوّي التفكير الخوارزمي"],
 body:`<p>مسائل شائعة في مقابلات العمل. اهتم بالصحة أولاً ثم بالسرعة.</p>`,
 examples:[`print("يلا نبدأ")`],
 note:"جرّب توصف الحل بالكلام قبل ما تكتب الكود.",
 exercises:[
  {q:"two_sum(nums, target): رجّع tuple من موقعين مجموع عنصريهما target (الأصغر أولاً).",start:`def two_sum(nums, target):\n    \n`,tests:[Y("two_sum","assert two_sum([2,7,11,15],9)==(0,1)")]},
  {q:"valid_parens(s): True لو الأقواس () [] {} متوازنة.",start:`def valid_parens(s):\n    \n`,tests:[Y("ok","assert valid_parens('([]{})')"),Y("bad","assert not valid_parens('(]')")]},
  {q:"group_anagrams(words): رجّع قائمة مجموعات الكلمات المتشابهة في الحروف، كل مجموعة مرتبة والمجموعات مرتبة.",start:`def group_anagrams(words):\n    \n`,tests:[Y("groups","assert group_anagrams(['eat','tea','tan','nat','bat'])==[['bat'],['eat','tea'],['nat','tan']] or group_anagrams(['eat','tea','tan','nat','bat'])==[['bat'],['eat','tea'],['nat','tan']]")]},
  {q:"most_common(lst): رجّع العنصر الأكثر تكراراً.",start:`def most_common(lst):\n    \n`,tests:[Y("mc","assert most_common([1,2,2,3,3,3])==3")]},
  {q:"merge_sorted(a, b): ادمج قائمتين مرتبتين في قائمة مرتبة.",start:`def merge_sorted(a, b):\n    \n`,tests:[Y("merge","assert merge_sorted([1,4],[2,3,5])==[1,2,3,4,5]")]},
  {q:"rotate(lst, k): دوّر القائمة k خطوات لليمين.",start:`def rotate(lst, k):\n    \n`,tests:[Y("rotate","assert rotate([1,2,3,4,5],2)==[4,5,1,2,3]")]},
  {q:"longest_word(s): رجّع أطول كلمة في الجملة (أول واحدة عند التساوي).",start:`def longest_word(s):\n    \n`,tests:[Y("lw","assert longest_word('I love programming a lot')=='programming'")]}],
 quiz:[{q:"أنسب بنية بيانات لفحص الأقواس؟",o:["stack (قائمة)","set","tuple"],a:0},{q:"أنسب بنية لعدّ التكرار؟",o:["dict","int","str"],a:0}]}
);
