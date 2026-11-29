const svg = (a,b,c)=>`<svg viewBox="0 0 520 90" role="img" aria-label="رسم توضيحي"><g font-family="Cairo,sans-serif" font-size="17" text-anchor="middle"><rect x="10" y="20" width="140" height="50" rx="10" fill="#e8f1fa" stroke="#3776ab"/><text x="80" y="51" fill="#1d2433">${a}</text><rect x="190" y="20" width="140" height="50" rx="10" fill="#3776ab"/><text x="260" y="51" fill="#fff">${b}</text><rect x="370" y="20" width="140" height="50" rx="10" fill="#fff4c2" stroke="#e0b800"/><text x="440" y="51" fill="#1d2433">${c}</text><g stroke="#667085" stroke-width="2" fill="#667085"><path d="M152 45h34M332 45h34"/><path d="M186 45l-7-5v10zM366 45l-7-5v10z"/></g></g></svg>`;
const LESSONS = [
{id:1,title:"أول برنامج بايثون",mins:10,level:"المستوى 1: الأساسيات",
 goals:["تعرف يعني إيه بايثون","تستخدم print()","تصلّح خطأ بسيط"],
 body:`<p>بايثون لغة برمجة بنكتب بيها تعليمات للكمبيوتر. أبسط تعليمة هي <code>print()</code>: بتعرض أي حاجة على الشاشة.</p>
 <div class="diagram">${svg("كودك","بايثون","النتيجة")}</div>
 <h2>أمثلة جرّبها</h2><p>اضغط «تشغيل» وغيّر الكود براحتك:</p>`,
 examples:[`print("Hello, world!")`,`print("اسمي محمد")\nprint(2 + 3)`],
 body2:`<h2>خطأ شائع</h2><p>لو نسيت تقفل علامة التنصيص هيظهر <code>SyntaxError</code>. جرّب:</p>`,
 examples2:[`print("Hello)`],
 note:"النص لازم يكون بين علامتي تنصيص، والأرقام من غير تنصيص.",
 exercises:[
  {q:"اطبع اسمك باستخدام print().",start:`# اكتب هنا\n`,tests:[{d:"الكود بيطبع حاجة",k:"nonempty"}]},
  {q:"اطبع ناتج 7 × 6 (استخدم الرمز *).",start:`# اكتب هنا\n`,tests:[{d:"الناتج المطبوع 42",k:"out",e:"42"}]}],
 quiz:[{q:"إيه وظيفة print؟",o:["تعرض نص على الشاشة","تمسح الملف","تفتح الإنترنت"],a:0},{q:"إيه اللي هيتطبع من print(2 + 3)؟",o:["2 + 3","5","خطأ"],a:1},{q:"إيه سبب الخطأ في print(\"Hi)؟",o:["الرقم غلط","علامة التنصيص مش مقفولة","print مش موجودة"],a:1}]},
{id:2,title:"المتغيرات وأنواع البيانات",mins:15,level:"المستوى 1: الأساسيات",
 goals:["تخزّن قيمة في متغير","تفرّق بين int و str و float","تستخدم input و f-string"],
 body:`<p>المتغير هو اسم بنحط عليه قيمة عشان نستخدمها بعدين، زي علبة عليها ملصق.</p>
 <div class="diagram">${svg("age = 20","الاسم age","القيمة 20")}</div>
 <p>الأنواع الأساسية: <code>int</code> أرقام صحيحة، <code>float</code> أرقام عشرية، <code>str</code> نصوص، <code>bool</code> صح أو غلط.</p>`,
 examples:[`name = "Mido"\nage = 22\nprint(name, age)\nprint(type(age), type(name))`,`price = 9.5\nqty = 3\nprint(f"الإجمالي: {price * qty}")`],
 note:"أسماء المتغيرات: حروف إنجليزية وأرقام و _ ، ولا تبدأ برقم.",
 exercises:[{q:"عرّف متغير اسمه x قيمته 10 ومتغير y قيمته 4، واطبع x + y.",start:`x = \ny = \n`,tests:[{d:"الناتج 14",k:"out",e:"14"}]},
  {q:"عرّف متغير name بقيمة نصية.",start:`name = \n`,tests:[{d:"name موجود ونوعه str",k:"py",c:"assert isinstance(name,str)"}]}],
 quiz:[{q:"نوع القيمة 3.14؟",o:["int","float","str"],a:1},{q:"أي اسم متغير صحيح؟",o:["2name","my_name","my-name"],a:1}]},
{id:3,title:"الشروط if / else",mins:15,level:"المستوى 1: الأساسيات",
 goals:["تقارن قيم","تكتب if و elif و else"],
 body:`<p>الشروط بتخلي البرنامج يختار طريق حسب الحالة. المسافة البادئة (4 مسافات) مهمة جداً في بايثون.</p>
 <div class="diagram">${svg("الشرط صح؟","if","نفّذ الكود")}</div>`,
 examples:[`age = 17\nif age >= 18:\n    print("بالغ")\nelse:\n    print("قاصر")`,`score = 75\nif score >= 90:\n    print("A")\nelif score >= 70:\n    print("B")\nelse:\n    print("C")`],
 note:"علامة == للمقارنة، و = للتخزين.",
 exercises:[{q:"عرّف n = 8 واطبع \"زوجي\" لو n زوجي وإلا اطبع \"فردي\".",start:`n = 8\n`,tests:[{d:"يطبع زوجي",k:"out",e:"زوجي"}]}],
 quiz:[{q:"أي علامة للمقارنة؟",o:["=","==","=>"],a:1},{q:"إيه بيحصل لو الشرط غلط ومفيش else؟",o:["خطأ","مفيش حاجة بتتنفذ من الفرع","البرنامج يقفل"],a:1}]},
{id:4,title:"الحلقات for و while",mins:20,level:"المستوى 1: الأساسيات",
 goals:["تكرر كود بـ for","تستخدم range","تفهم while"],
 body:`<p>الحلقة بتكرر نفس الكود من غير ما تكتبه كذا مرة.</p>
 <div class="diagram">${svg("ابدأ","كرر 5 مرات","خلّصنا")}</div>`,
 examples:[`for i in range(5):\n    print(i)`,`total = 0\nfor n in [1, 2, 3, 4]:\n    total += n\nprint(total)`,`n = 3\nwhile n > 0:\n    print(n)\n    n -= 1`],
 note:"range(5) بيدّيك 0 و1 و2 و3 و4، يعني الخمسة من غير 5 نفسها.",
 exercises:[{q:"اطبع الأرقام من 1 إلى 5، كل رقم في سطر.",start:`for i in range(1, 6):\n    \n`,tests:[{d:"الناتج 1 إلى 5",k:"out",e:"1\n2\n3\n4\n5"}]}],
 quiz:[{q:"كام مرة هتشتغل for i in range(3)؟",o:["2","3","4"],a:1}]},
{id:5,title:"الدوال Functions",mins:20,level:"المستوى 1: الأساسيات",
 goals:["تعرّف دالة بـ def","تستخدم parameters و return"],
 body:`<p>الدالة قطعة كود لها اسم نستدعيها وقت ما نحتاجها، وبتاخد مدخلات وبترجّع نتيجة.</p>
 <div class="diagram">${svg("مدخلات","الدالة","return")}</div>`,
 examples:[`def greet(name):\n    return "أهلاً " + name\n\nprint(greet("Mido"))`,`def add(a, b):\n    return a + b\n\nprint(add(2, 3))`],
 note:"print بتعرض، و return بترجّع قيمة تقدر تستخدمها بعد كده.",
 exercises:[{q:"اكتب دالة square(n) ترجّع n × n.",start:`def square(n):\n    \n`,tests:[{d:"square(4) = 16",k:"py",c:"assert square(4)==16"},{d:"square(-3) = 9",k:"py",c:"assert square(-3)==9"}]}],
 quiz:[{q:"كلمة تعريف الدالة؟",o:["func","def","function"],a:1},{q:"return بتعمل إيه؟",o:["تطبع","ترجّع قيمة وتنهي الدالة","تكرر"],a:1}]}
];
