Object.assign(LESSONS.find(l=>l.id==47),{
 title:"NumPy: الحسابات العددية",mins:30,
 goals:["تعمل مصفوفات بـ NumPy","تعمل عمليات جماعية سريعة","تفلتر وتحسب إحصاء"],
 body:`<p>NumPy أساس الحسابات العلمية. بدل القوائم بتستخدم <b>مصفوفات</b> (<code>ndarray</code>) بتنفّذ العمليات على كل العناصر مرة واحدة. <b>الكود هنا بيشتغل فعلاً في المتصفح</b> (أول تشغيل بيحمّل المكتبة وبياخد وقت).</p>
 <div class="diagram">${svg("قائمة","np.array","عمليات جماعية")}</div>`,
 examples:[`import numpy as np\na = np.array([1, 2, 3, 4])\nprint(a * 2)\nprint(a.mean(), a.sum(), a.max())\nprint(a[a > 2])`,`import numpy as np\nm = np.array([[1, 2], [3, 4]])\nprint(m.shape)\nprint(m.T)\nprint(m @ m)\nprint(m.sum(axis=0), m.sum(axis=1))`,`import numpy as np\nprint(np.arange(0, 10, 2))\nprint(np.linspace(0, 1, 5))\nprint(np.zeros((2, 3)))\nprint(np.arange(6).reshape(2, 3))`],
 note:"أي عملية على مصفوفة كاملة (vectorized) أسرع بكتير من حلقة for.",
 exercises:[
  {q:"عرّف arr = np.arange(1, 11) ثم عرّف evens = arr[arr % 2 == 0] (الأعداد الزوجية).",start:`import numpy as np\n`,tests:[Y("evens","assert list(evens)==[2,4,6,8,10]")]},
  {q:"اكتب دالة normalize(a) بتاخد مصفوفة NumPy وترجّع (a - المتوسط) / الانحراف المعياري (np.std).",start:`import numpy as np\n\ndef normalize(a):\n    \n`,tests:[Y("mean 0","import numpy as np\nr=normalize(np.array([1.0,2.0,3.0,4.0]))\nassert abs(r.mean())<1e-9"),Y("std 1","import numpy as np\nr=normalize(np.array([1.0,2.0,3.0,4.0]))\nassert abs(r.std()-1)<1e-9")]},
  {q:"اطبع حاصل الضرب الداخلي للمتجهين [1,2,3] و [4,5,6] باستخدام np.dot.",start:`import numpy as np\n`,tests:[T("32","32")]}],
 quiz:[{q:"NumPy مشهورة بـ؟",o:["المصفوفات والحسابات السريعة","المواقع","الألعاب"],a:0},{q:"a * 2 على مصفوفة؟",o:["بتكرر المصفوفة","بتضرب كل عنصر","خطأ"],a:1},{q:"a[a > 2] بتعمل؟",o:["تفلتر العناصر الأكبر من 2","تحذف a","تطبع"],a:0}]});
Object.assign(LESSONS.find(l=>l.id==48),{
 title:"pandas: تحليل البيانات",mins:35,
 goals:["تعمل DataFrame","تفلتر وتجمّع (groupby)","تضيف أعمدة وتحسب إحصاء"],
 body:`<p>pandas هي المكتبة الأشهر لتحليل الجداول. الـ <b>DataFrame</b> جدول بصفوف وأعمدة. <b>الكود بيشتغل في المتصفح</b> (أول مرة بيحمّل المكتبة، استنى شوية).</p>
 <div class="diagram">${svg("بيانات","DataFrame","تقرير")}</div>`,
 examples:[`import pandas as pd\ndf = pd.DataFrame({"city": ["Cairo", "Giza", "Cairo", "Alex"], "amount": [120, 80, 50, 200]})\nprint(df)\nprint(df["amount"].sum(), df["amount"].mean())`,`import pandas as pd\ndf = pd.DataFrame({"city": ["Cairo", "Giza", "Cairo", "Alex"], "amount": [120, 80, 50, 200]})\nprint(df[df["amount"] > 100])\nprint(df.groupby("city")["amount"].sum())\ndf["tax"] = df["amount"] * 0.14\nprint(df.sort_values("amount", ascending=False).head(2))`,`import pandas as pd, io\ncsv = "name,score\\nAli,78\\nSara,92\\nOmar,55"\ndf = pd.read_csv(io.StringIO(csv))\nprint(df.describe())\nprint(df.loc[df["score"].idxmax(), "name"])`],
 note:"في ملفاتك الحقيقية بتستخدم pd.read_csv('file.csv'). هنا بنكتب الداتا جوه الكود.",
 exercises:[
  {q:"عرّف df فيه عمودين name و score للأسماء Ali وSara وOmar بدرجات 78 و92 و55، ثم عرّف passed = df[df.score >= 60].",start:`import pandas as pd\n`,tests:[Y("rows","assert len(df)==3"),Y("passed","assert list(passed.name)==['Ali','Sara']")]},
  {q:"اكتب دالة city_totals(df) ترجّع قاموس مجموع amount لكل city (عن طريق groupby ثم to_dict).",start:`import pandas as pd\n\ndef city_totals(df):\n    \n`,tests:[Y("groupby","import pandas as pd\ndf=pd.DataFrame({'city':['a','a','b'],'amount':[1,2,5]})\nassert city_totals(df)=={'a':3,'b':5}")]},
  {q:"اكتب دالة add_total(df) ترجّع df جديد فيه عمود total = price * qty.",start:`import pandas as pd\n\ndef add_total(df):\n    \n`,tests:[Y("total","import pandas as pd\nd=pd.DataFrame({'price':[2,3],'qty':[5,4]})\nassert list(add_total(d)['total'])==[10,12]")]}],
 quiz:[{q:"DataFrame هو؟",o:["جدول","صورة","ملف صوت"],a:0},{q:"groupby بتعمل؟",o:["تجمّع الصفوف حسب عمود","تحذف","ترسم"],a:0},{q:"df[df['x'] > 5] بتعمل؟",o:["تفلتر الصفوف","تحذف العمود","تطبع"],a:0}]});
Object.assign(LESSONS.find(l=>l.id==49),{
 title:"matplotlib: الرسوم البيانية",mins:25,
 goals:["ترسم خط وأعمدة","تضيف عناوين","تعرض الرسم هنا في الصفحة"],
 body:`<p>matplotlib بترسم الرسوم البيانية. هنا الرسم بيظهر تحت الكود مباشرة بعد التشغيل (مش محتاج plt.show). أول تشغيل بيحمّل المكتبة وبياخد وقت.</p>
 <div class="diagram">${svg("بيانات","plt","رسم")}</div>`,
 examples:[`import matplotlib.pyplot as plt\nx = [1, 2, 3, 4]\ny = [10, 20, 15, 30]\nplt.plot(x, y, marker="o")\nplt.title("Sales")\nplt.xlabel("Month")\nplt.ylabel("Value")\nplt.grid(True)`,`import matplotlib.pyplot as plt\nplt.bar(["A", "B", "C"], [5, 7, 3], color=["#3776ab", "#ffd43b", "#2e9e6b"])\nplt.title("Bars")`,`import numpy as np\nimport matplotlib.pyplot as plt\nx = np.linspace(0, 2 * np.pi, 100)\nplt.plot(x, np.sin(x), label="sin")\nplt.plot(x, np.cos(x), label="cos")\nplt.legend()\nplt.title("Sin and Cos")`],
 note:"اختار نوع الرسم حسب السؤال: خط للتغيّر مع الوقت، أعمدة للمقارنة، hist للتوزيع.",
 exercises:[
  {q:"عرّف top = اسم الشهر صاحب أعلى مبيعات (max مع key=sales.get)، وارسم أعمدة المبيعات بـ plt.bar مع عنوان. (الرسم يظهر تحت الكود)",start:`import matplotlib.pyplot as plt\nsales = {"Jan": 5, "Feb": 8, "Mar": 6}\n`,tests:[Y("top","assert top=='Feb'")]},
  {q:"اكتب دالة bars(data) ترجّع نص فيه سطر لكل مفتاح بصيغة \"A:###\" (عدد # = القيمة).",start:`def bars(data):\n    \n`,tests:[Y("bars","assert bars({'A':3,'B':1})=='A:###\\nB:#'")]}],
 quiz:[{q:"أنسب رسم للمقارنة بين فئات؟",o:["bar","hist","plot فقط"],a:0},{q:"plt.title بتعمل؟",o:["تضيف عنوان","تحفظ","تمسح"],a:0}]});
Object.assign(LESSONS.find(l=>l.id==54),{
 title:"مدخل إلى تعلّم الآلة Machine Learning",mins:35,
 goals:["تفهم فكرة التدريب والتنبؤ","تدرّب نموذج بـ scikit-learn","تقيس الدقة"],
 body:`<p>تعلّم الآلة: بدل ما نكتب القواعد بإيدينا، بنديّ البرنامج أمثلة وهو بيتعلّم القاعدة. الخطوات: بيانات، تقسيم تدريب/اختبار، تدريب نموذج، قياس الدقة. <b>الكود بيشتغل في المتصفح</b> (التحميل أول مرة تقيل شوية).</p>
 <div class="diagram">${svg("بيانات","تدريب","تنبؤ")}</div>`,
 examples:[`from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\n\nX, y = load_iris(return_X_y=True)\nXtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2, random_state=0)\nmodel = KNeighborsClassifier(3).fit(Xtr, ytr)\nprint("الدقة:", round(model.score(Xte, yte), 2))`,`from sklearn.linear_model import LinearRegression\nimport numpy as np\nX = np.array([[1], [2], [3], [4]])\ny = np.array([2, 4, 6, 8])\nm = LinearRegression().fit(X, y)\nprint(round(float(m.predict([[10]])[0]), 1))`],
 note:"أهم حاجة في ML هي جودة البيانات، مش تعقيد النموذج.",
 exercises:[{q:"اكتب دالة accuracy(pred, true) ترجّع نسبة التطابق (بين 0 و 1).",start:`def accuracy(pred, true):\n    \n`,tests:[Y("acc","assert accuracy([1,0,1,1],[1,1,1,0])==0.5")]},
  {q:"درّب LinearRegression على X=[[1],[2],[3]] و y=[3,5,7] ثم اطبع التنبؤ للقيمة 4 مقرّباً لأقرب رقم صحيح.",start:`from sklearn.linear_model import LinearRegression\n`,tests:[T("9","9")]}],
 quiz:[{q:"ليه بنقسم البيانات تدريب/اختبار؟",o:["نقيس الأداء على بيانات جديدة","عشان السرعة","مفيش سبب"],a:0},{q:"fit بتعمل؟",o:["تدرّب النموذج","تتنبأ","تحذف"],a:0}]});
LESSONS.push(
{id:58,title:"NumPy المتقدم: Broadcasting والإحصاء",mins:25,level:"المستوى 7: مكتبات ومشاريع",
 goals:["تفهم broadcasting","تستخدم العشوائية والإحصاء","تحل مسائل بدون حلقات"],
 body:`<p>الـ broadcasting بتخلي NumPy تنفّذ العملية بين مصفوفات مختلفة الشكل (مثلاً تضيف رقم لكل صف). والعشوائية بـ <code>np.random</code> مع <code>seed</code> عشان النتيجة تتكرر.</p>
 <div class="diagram">${svg("مصفوفة","+ رقم","على كل عنصر")}</div>`,
 examples:[`import numpy as np\nm = np.array([[1, 2, 3], [4, 5, 6]])\nprint(m + 10)\nprint(m * np.array([1, 0, -1]))\nprint(m.mean(axis=1))`,`import numpy as np\nrng = np.random.default_rng(42)\nx = rng.integers(0, 100, size=8)\nprint(x.shape, x.min() >= 0, x.max() < 100)\nprint(np.sort(x).tolist() == sorted(x.tolist()))`,`import numpy as np\nscores = np.array([55, 78, 92, 88, 61])\nprint(np.median(scores), scores.std().round(2))\nprint(np.where(scores >= 60, "نجح", "راسب"))`],
 note:"لو لقيت نفسك بتكتب حلقة for على مصفوفة، غالباً فيه دالة NumPy جاهزة.",
 exercises:[{q:"اكتب دالة center_columns(m) بتطرح متوسط كل عمود من عناصره (axis=0).",start:`import numpy as np\n\ndef center_columns(m):\n    \n`,tests:[Y("center","import numpy as np\nr=center_columns(np.array([[1.0,2.0],[3.0,6.0]]))\nassert r.tolist()==[[-1.0,-2.0],[1.0,2.0]]")]},
  {q:"اكتب دالة count_above(a, t) ترجّع عدد العناصر الأكبر من t بدون حلقات.",start:`import numpy as np\n\ndef count_above(a, t):\n    \n`,tests:[Y("count","import numpy as np\nassert count_above(np.array([1,5,7,2]),2)==2")]}],
 quiz:[{q:"axis=0 معناها؟",o:["عبر الصفوف (لكل عمود)","لكل صف","كل المصفوفة"],a:0},{q:"seed بتخلي العشوائية؟",o:["قابلة للتكرار","أسرع","أكبر"],a:0}]},
{id:59,title:"pandas: تنظيف البيانات ودمج الجداول",mins:30,level:"المستوى 7: مكتبات ومشاريع",
 goals:["تتعامل مع القيم الناقصة","تدمج جدولين","تحوّل الأنواع وتجمّع بالتاريخ"],
 body:`<p>أغلب شغل تحليل البيانات هو تنظيفها: قيم ناقصة، أنواع غلط، وجداول لازم تتدمج.</p>
 <div class="diagram">${svg("بيانات وسخة","تنظيف","جاهزة")}</div>`,
 examples:[`import pandas as pd, numpy as np\ndf = pd.DataFrame({"name": ["Ali", "Sara", "Omar"], "age": [30, np.nan, 25]})\nprint(df.isna().sum())\ndf["age"] = df["age"].fillna(df["age"].mean())\nprint(df)`,`import pandas as pd\nusers = pd.DataFrame({"id": [1, 2, 3], "name": ["Ali", "Sara", "Omar"]})\norders = pd.DataFrame({"user_id": [1, 1, 3], "total": [50, 70, 20]})\nm = users.merge(orders, left_on="id", right_on="user_id", how="left")\nprint(m.groupby("name")["total"].sum())`,`import pandas as pd\ns = pd.DataFrame({"date": pd.to_datetime(["2026-01-05", "2026-01-20", "2026-02-03"]), "amount": [10, 20, 5]})\nprint(s.groupby(s["date"].dt.month)["amount"].sum())`],
 note:"قبل أي تحليل: شوف df.info() و df.describe() و df.isna().sum().",
 exercises:[{q:"اكتب دالة clean(df) ترجّع df بعد حذف الصفوف المكررة وملء القيم الناقصة في العمود x بـ 0.",start:`import pandas as pd\n\ndef clean(df):\n    \n`,tests:[Y("clean","import pandas as pd, numpy as np\nd=pd.DataFrame({'x':[1,1,np.nan]})\nr=clean(d)\nassert r['x'].tolist()==[1.0,0.0]")]},
  {q:"اكتب دالة best_customer(users, orders) ترجّع اسم العميل صاحب أعلى مجموع total (users فيه id,name و orders فيه user_id,total).",start:`import pandas as pd\n\ndef best_customer(users, orders):\n    \n`,tests:[Y("best","import pandas as pd\nu=pd.DataFrame({'id':[1,2],'name':['a','b']})\no=pd.DataFrame({'user_id':[1,2,2],'total':[5,3,4]})\nassert best_customer(u,o)=='b'")]}],
 quiz:[{q:"fillna بتعمل؟",o:["تملّا القيم الناقصة","تحذف الجدول","ترتّب"],a:0},{q:"merge بتعمل؟",o:["تدمج جدولين بعمود مشترك","تحذف","ترسم"],a:0}]}
);
