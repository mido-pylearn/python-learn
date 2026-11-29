const T=(d,e)=>({d,k:"out",e}),Y=(d,c)=>({d,k:"py",c}),NE=d=>({d,k:"nonempty"});
LESSONS.push(
{id:6,title:"النصوص Strings",mins:20,level:"المستوى 2: هياكل البيانات",
 goals:["تقطّع النص (slicing)","تستخدم دوال النصوص","تنسّق النصوص بـ f-string"],
 body:`<p>النص <code>str</code> هو سلسلة حروف، وكل حرف له رقم موقع يبدأ من <code>0</code>.</p>
 <div class="diagram">${svg("النص","[بداية:نهاية]","جزء منه")}</div>
 <p>الموقع السالب بيعدّ من الآخر: <code>s[-1]</code> آخر حرف.</p>`,
 examples:[`s = "Python"\nprint(s[0], s[-1])\nprint(s[1:4])\nprint(s[::-1])`,`t = "  hello world  "\nprint(t.strip().upper())\nprint(t.split())\nprint("-".join(["a","b","c"]))\nprint("world" in t)`,`name = "Mido"\nscore = 93.456\nprint(f"{name} جاب {score:.1f}")`],
 body2:`<h2>مهم</h2><p>النصوص ثابتة (immutable): مينفعش تغيّر حرف جواها، بتعمل نص جديد بدالها.</p>`,
 examples2:[`s = "cat"\ns = "b" + s[1:]\nprint(s)`],
 note:"الدوال المفيدة: upper, lower, strip, split, join, replace, find, startswith, len.",
 exercises:[
  {q:"عرّف s = \"programming\" واطبع أول 3 حروف منه.",start:`s = "programming"\n`,tests:[T("الناتج pro","pro")]},
  {q:"اكتب دالة is_pal(s) ترجّع True لو النص بيتقرا زي ما هو بالعكس.",start:`def is_pal(s):\n    \n`,tests:[Y("racecar","assert is_pal('racecar') is True"),Y("hello","assert is_pal('hello') is False")]},
  {q:"عدّ عدد الكلمات في \"I love Python programming\" واطبعه.",start:`text = "I love Python programming"\n`,tests:[T("الناتج 4","4")]}],
 quiz:[{q:"ناتج \"Python\"[1:3]؟",o:["Py","yt","yth"],a:1},{q:"إيه بيعمل \"a,b\".split(\",\")؟",o:["يرجّع قائمة ['a','b']","يرجّع نص","خطأ"],a:0},{q:"هل النص ممكن يتغيّر من جواه؟",o:["أيوه","لأ، immutable","بس الأرقام"],a:1}]},
{id:7,title:"القوائم Lists",mins:25,level:"المستوى 2: هياكل البيانات",
 goals:["تعمل قائمة وتعدّل عليها","تستخدم append و pop و sort","تمرّ على عناصرها"],
 body:`<p>القائمة <code>list</code> بتخزّن مجموعة قيم مرتبة، وتقدر تغيّرها.</p>
 <div class="diagram">${svg("[10, 20, 30]","append / pop","[10, 20, 30, 40]")}</div>`,
 examples:[`nums = [5, 2, 9]\nnums.append(1)\nnums.sort()\nprint(nums, len(nums))`,`fruits = ["تفاح", "موز"]\nfruits.insert(0, "مانجو")\nfruits.remove("موز")\nprint(fruits)`,`a = [1, 2, 3, 4, 5]\nprint(a[1:4], a[-2:], sum(a), max(a))\nfor i, x in enumerate(a):\n    print(i, x)`],
 note:"b = a مش نسخة، دي نفس القائمة. استخدم a.copy() أو a[:] لعمل نسخة.",
 exercises:[
  {q:"اكتب دالة second_largest(lst) ترجّع ثاني أكبر رقم (الأرقام مختلفة).",start:`def second_largest(lst):\n    \n`,tests:[Y("[3,9,1]","assert second_largest([3,9,1])==3"),Y("[10,20]","assert second_largest([10,20])==10")]},
  {q:"عرّف nums = [1,2,3,4,5,6] واطبع القائمة اللي فيها الأرقام الزوجية بس.",start:`nums = [1,2,3,4,5,6]\n`,tests:[T("[2, 4, 6]","[2, 4, 6]")]},
  {q:"اكتب دالة rev(lst) ترجّع القائمة معكوسة من غير ما تغيّر الأصلية.",start:`def rev(lst):\n    \n`,tests:[Y("rev","a=[1,2,3]; assert rev(a)==[3,2,1] and a==[1,2,3]")]}],
 quiz:[{q:"أي دالة بتضيف عنصر في الآخر؟",o:["add","append","push"],a:1},{q:"ناتج [1,2,3][-1]؟",o:["1","3","خطأ"],a:1},{q:"إيه المشكلة في b = a لقائمة؟",o:["مفيش مشكلة","الاتنين بيشاوروا على نفس القائمة","بتمسح a"],a:1}]},
{id:8,title:"Tuple و Set",mins:20,level:"المستوى 2: هياكل البيانات",
 goals:["تفرّق بين list و tuple و set","تشيل التكرار من قائمة","تستخدم عمليات المجموعات"],
 body:`<p><code>tuple</code> زي القائمة بس مينفعش تتغيّر. <code>set</code> مجموعة من غير ترتيب ومن غير تكرار.</p>
 <div class="diagram">${svg("tuple ثابت","set بدون تكرار","list متغيرة")}</div>`,
 examples:[`p = (3, 4)\nx, y = p\nprint(x, y)`,`s = {1, 2, 2, 3, 3}\nprint(s, len(s))\nprint(sorted(set([3,1,3,2,1])))`,`a = {1, 2, 3}\nb = {2, 3, 4}\nprint(a & b)\nprint(a | b)\nprint(a - b)`],
 note:"set مفيد جداً للبحث السريع ولإزالة التكرار.",
 exercises:[
  {q:"اكتب دالة unique(lst) ترجّع قائمة من غير تكرار ومرتبة.",start:`def unique(lst):\n    \n`,tests:[Y("unique","assert unique([3,1,3,2,1])==[1,2,3]")]},
  {q:"اكتب دالة common(a, b) ترجّع قائمة مرتبة بالعناصر المشتركة.",start:`def common(a, b):\n    \n`,tests:[Y("common","assert common([1,2,3],[2,3,4])==[2,3]")]}],
 quiz:[{q:"أي نوع مفيهوش تكرار؟",o:["list","set","tuple"],a:1},{q:"ناتج len({1,1,2})؟",o:["3","2","1"],a:1},{q:"أي نوع مينفعش يتغيّر؟",o:["list","set","tuple"],a:2}]},
{id:9,title:"القواميس Dictionaries",mins:25,level:"المستوى 2: هياكل البيانات",
 goals:["تخزّن بيانات مفتاح:قيمة","تقرا وتعدّل وتمرّ عليها","تعدّ العناصر بقاموس"],
 body:`<p>القاموس <code>dict</code> بيربط <b>مفتاح</b> بـ <b>قيمة</b>، زي دليل التليفون: الاسم يوصّلك للرقم.</p>
 <div class="diagram">${svg("مفتاح","dict","قيمة")}</div>`,
 examples:[`user = {"name": "Mido", "age": 22}\nuser["city"] = "Cairo"\nprint(user["name"], user.get("job", "لا يوجد"))\nprint(user)`,`prices = {"tea": 5, "coffee": 12}\nfor k, v in prices.items():\n    print(k, "->", v)`,`word_count = {}\nfor w in "a b a c b a".split():\n    word_count[w] = word_count.get(w, 0) + 1\nprint(word_count)`],
 note:"get بتمنع الخطأ لو المفتاح مش موجود. المفاتيح لازم تكون ثابتة (نص أو رقم أو tuple).",
 exercises:[
  {q:"اكتب دالة count_chars(s) ترجّع قاموس بعدد تكرار كل حرف.",start:`def count_chars(s):\n    \n`,tests:[Y("aab","assert count_chars('aab')=={'a':2,'b':1}")]},
  {q:"اكتب دالة invert(d) ترجّع قاموس المفاتيح فيه هي القيم والعكس.",start:`def invert(d):\n    \n`,tests:[Y("invert","assert invert({'a':1,'b':2})=={1:'a',2:'b'}")]}],
 quiz:[{q:"إزاي تقرا قيمة من غير خطأ لو المفتاح ناقص؟",o:["d[k]","d.get(k)","d.find(k)"],a:1},{q:"المفاتيح في dict لازم تكون؟",o:["نصوص بس","ثابتة وفريدة","أرقام بس"],a:1}]},
{id:10,title:"List Comprehension",mins:20,level:"المستوى 2: هياكل البيانات",
 goals:["تبني قائمة في سطر واحد","تفلتر بشرط","تعمل dict و set comprehension"],
 body:`<p>طريقة مختصرة لإنشاء قائمة: <code>[التعبير for x in مصدر if شرط]</code>.</p>
 <div class="diagram">${svg("المصدر","for + if","قائمة جديدة")}</div>`,
 examples:[`squares = [n * n for n in range(1, 6)]\nprint(squares)`,`evens = [n for n in range(10) if n % 2 == 0]\nprint(evens)`,`words = ["a", "bb", "ccc"]\nprint({w: len(w) for w in words})\nprint({len(w) for w in words})`],
 note:"لو التعبير بقى معقد جداً، استخدم حلقة عادية. الوضوح أهم من الاختصار.",
 exercises:[
  {q:"اطبع قائمة مكعبات الأرقام من 1 إلى 5 باستخدام comprehension.",start:``,tests:[T("المكعبات","[1, 8, 27, 64, 125]")]},
  {q:"اكتب دالة lengths(words) ترجّع قائمة بأطوال الكلمات.",start:`def lengths(words):\n    \n`,tests:[Y("lengths","assert lengths(['hi','python'])==[2,6]")]}],
 quiz:[{q:"ناتج [x*2 for x in range(3)]؟",o:["[0, 2, 4]","[2, 4, 6]","[0, 1, 2]"],a:0},{q:"فين بنحط الشرط؟",o:["قبل for","بعد for","جوه print"],a:1}]},
{id:11,title:"الدوال المتقدمة",mins:25,level:"المستوى 2: هياكل البيانات",
 goals:["تستخدم قيم افتراضية","تستعمل *args و **kwargs","تكتب lambda و تستخدم map/filter/sorted"],
 body:`<p>الدالة ممكن تاخد قيم افتراضية، وعدد غير محدد من المدخلات، وممكن تتبعت كقيمة لدالة تانية.</p>
 <div class="diagram">${svg("def","args / kwargs","lambda")}</div>`,
 examples:[`def greet(name, greeting="أهلاً"):\n    return f"{greeting} يا {name}"\nprint(greet("Mido"))\nprint(greet("Sara", greeting="مرحباً"))`,`def total(*nums):\n    return sum(nums)\nprint(total(1, 2, 3, 4))\n\ndef show(**info):\n    print(info)\nshow(a=1, b=2)`,`people = [("Ali", 30), ("Sara", 25), ("Omar", 35)]\nprint(sorted(people, key=lambda p: p[1]))\nprint(list(map(lambda x: x * 2, [1, 2, 3])))\nprint(list(filter(lambda x: x > 1, [1, 2, 3])))`],
 note:"لا تستخدم قائمة فاضية كقيمة افتراضية (def f(a=[])). استخدم None.",
 exercises:[
  {q:"اكتب دالة average(*nums) ترجّع المتوسط.",start:`def average(*nums):\n    \n`,tests:[Y("average","assert average(2,4,6)==4")]},
  {q:"رتّب القائمة words = [\"ccc\",\"a\",\"bb\"] بالطول واطبعها.",start:`words = ["ccc", "a", "bb"]\n`,tests:[T("مرتبة بالطول","['a', 'bb', 'ccc']")]}],
 quiz:[{q:"*args بتجمع المدخلات في؟",o:["list","tuple","dict"],a:1},{q:"**kwargs بتجمعها في؟",o:["tuple","set","dict"],a:2}]},
{id:12,title:"معالجة الأخطاء try / except",mins:20,level:"المستوى 2: هياكل البيانات",
 goals:["تمسك الأخطاء بدل ما البرنامج يقع","تفرّق بين أنواع الأخطاء","تستخدم finally و raise"],
 body:`<p>لما يحصل خطأ وقت التشغيل البرنامج بيقف. <code>try/except</code> بتخليك تتعامل معاه.</p>
 <div class="diagram">${svg("try","except","finally")}</div>`,
 examples:[`try:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print("مينفعش القسمة على صفر")`,`def to_int(s):\n    try:\n        return int(s)\n    except ValueError:\n        return None\nprint(to_int("42"), to_int("abc"))`,`def check_age(a):\n    if a < 0:\n        raise ValueError("العمر لا يكون سالب")\n    return a\ntry:\n    check_age(-5)\nexcept ValueError as e:\n    print("خطأ:", e)\nfinally:\n    print("انتهى")`],
 note:"امسك النوع المحدد من الخطأ، وتجنّب except: لوحدها لأنها بتخفي أخطاء حقيقية.",
 exercises:[
  {q:"اكتب دالة safe_div(a, b) ترجّع a / b أو None لو b = 0.",start:`def safe_div(a, b):\n    \n`,tests:[Y("8/2","assert safe_div(8,2)==4"),Y("8/0","assert safe_div(8,0) is None")]},
  {q:"اكتب دالة parse_numbers(items) ترجّع الأرقام الصالحة بس من قائمة نصوص.",start:`def parse_numbers(items):\n    \n`,tests:[Y("parse","assert parse_numbers(['1','x','3'])==[1,3]")]}],
 quiz:[{q:"الكود اللي بيتنفذ دايماً؟",o:["try","except","finally"],a:2},{q:"إيه الخطأ لـ int('abc')؟",o:["TypeError","ValueError","NameError"],a:1}]},
{id:13,title:"الملفات Files",mins:20,level:"المستوى 3: ملفات ووحدات",
 goals:["تكتب وتقرا ملفات نصية","تستخدم with","تتعامل مع الأسطر"],
 body:`<p>بنفتح الملف بـ <code>open</code>. استخدم <code>with</code> عشان يتقفل لوحده. (في المتصفح الملفات بتتخزن مؤقتاً في ذاكرة الصفحة.)</p>
 <div class="diagram">${svg("open","قراءة / كتابة","close تلقائي")}</div>`,
 examples:[`with open("notes.txt", "w", encoding="utf-8") as f:\n    f.write("سطر 1\\n")\n    f.write("سطر 2\\n")\n\nwith open("notes.txt", encoding="utf-8") as f:\n    print(f.read())`,`with open("n.txt", "w") as f:\n    f.writelines(["a\\n", "b\\n", "c\\n"])\nwith open("n.txt") as f:\n    lines = [l.strip() for l in f]\nprint(lines)`],
 note:"الأوضاع: r قراءة، w كتابة (بتمسح القديم)، a إضافة في الآخر.",
 exercises:[
  {q:"اكتب دالة save_lines(name, lines) تكتب كل عنصر في سطر، ودالة load_lines(name) ترجّعها.",start:`def save_lines(name, lines):\n    \n\ndef load_lines(name):\n    \n`,tests:[Y("save/load","save_lines('t.txt',['x','y']); assert load_lines('t.txt')==['x','y']")]}],
 quiz:[{q:"وضع الكتابة اللي بيمسح القديم؟",o:["r","w","a"],a:1},{q:"ليه نستخدم with؟",o:["أسرع","بيقفل الملف تلقائياً","بيشفّره"],a:1}]},
{id:14,title:"الوحدات Modules",mins:20,level:"المستوى 3: ملفات ووحدات",
 goals:["تستورد وحدات المكتبة القياسية","تستخدم math و random و datetime","تفهم import as و from"],
 body:`<p>الوحدة ملف فيه دوال جاهزة. بنستوردها بـ <code>import</code>. بايثون جاي معاها مكتبة قياسية كبيرة.</p>
 <div class="diagram">${svg("import","وحدة","دوال جاهزة")}</div>`,
 examples:[`import math\nprint(math.sqrt(16), math.pi, math.ceil(2.1))`,`import random\nrandom.seed(1)\nprint(random.randint(1, 10) in range(1, 11))\nprint(random.choice(["a","b","c"]) in "abc")`,`from datetime import date, timedelta\nd = date(2026, 1, 31)\nprint(d + timedelta(days=1))\nprint(d.strftime("%Y/%m/%d"))`,`from collections import Counter\nprint(Counter("banana").most_common(2))`],
 note:"import math as m و from math import sqrt شكلين مختصرين. تجنّب from x import *.",
 exercises:[
  {q:"اطبع الجذر التربيعي لـ 144 باستخدام math.",start:``,tests:[T("12.0","12.0")]},
  {q:"اكتب دالة days_between(a, b) ترجّع عدد الأيام بين تاريخين (date).",start:`from datetime import date\n\ndef days_between(a, b):\n    \n`,tests:[Y("days","from datetime import date\nassert days_between(date(2026,1,1),date(2026,1,11))==10")]}],
 quiz:[{q:"أي وحدة للأرقام العشوائية؟",o:["math","random","time"],a:1},{q:"إزاي تستورد sqrt بس؟",o:["import sqrt","from math import sqrt","math.sqrt import"],a:1}]}
);
