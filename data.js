// متولّد من build.py. عدّل content/ وابني تاني.
const DATA = {
"districts": [
{
"id": "dock",
"name": "الرصيف",
"kind": "dock",
"topic": "الأساسيات: شروط وتكرار ودوال",
"intro": "المدينة ضلمت لما أبيب، تعبان الأعماق، بلع نور المنارة. الدرفيل «نور» وصل الرصيف، وأول حاجة لازم تشتغل هي المعدّية.",
"page": "يوميات هيباتيا، مهندسة المدينة: «لو بتقرا ده يبقى المنارة وقفت. ابدأ بالبسيط. كل آلة هنا بتاخد مدخل وبترجّع نتيجة.»",
"quiz": [
[
"7 // 2",
"3",
"3.5",
"4"
],
[
"7 % 3",
"1",
"2",
"0"
],
[
"list(range(2, 5))",
"[2, 3, 4]",
"[2, 3, 4, 5]",
"[3, 4]"
],
[
"not (3 > 1)",
"False",
"True",
"3"
],
[
"5 > 3 and 2 > 4",
"False",
"True",
"5"
]
],
"cases": [
{
"id": "fare",
"title": "تذكرة المعدّية",
"ask": "اكتب `fare(age)` ترجّع سعر التذكرة: أقل من 6 سنين ببلاش `0`، ومن 6 لحد 17 بـ`5`، و18 أو أكبر بـ`10`.",
"sol": "def fare(age):\n    if age < 6:\n        return 0\n    elif age < 18:\n        return 5\n    return 10",
"tests": [
[
"fare(3)",
"0"
],
[
"fare(30)",
"10"
],
[
"fare(6)",
"5"
],
[
"fare(17)",
"5"
],
[
"fare(18)",
"10"
]
],
"plan": [
[
1,
"شوف لو السن أقل من 6 ورجّع 0"
],
[
2,
"غير كده، لو أقل من 18 رجّع 5"
],
[
3,
"اللي فاضل كله يرجّع 10"
]
],
"hint": "أكتر غلط بيحصل عند الحدود: 6 و17 و18. جرّبهم بإيدك على الورق.",
"start": "def fare(age):\n    "
},
{
"id": "countdown",
"title": "العد التنازلي",
"ask": "اكتب `countdown(n)` ترجّع قائمة من `n` لحد `1` بالترتيب التنازلي. لو `n` صفر ترجّع قائمة فاضية.",
"sol": "def countdown(n):\n    result = []\n    while n > 0:\n        result.append(n)\n        n -= 1\n    return result",
"tests": [
[
"countdown(3)",
"[3, 2, 1]"
],
[
"countdown(5)",
"[5, 4, 3, 2, 1]"
],
[
"countdown(1)",
"[1]"
],
[
"countdown(0)",
"[]"
]
],
"plan": [
[
1,
"ابدأ بقائمة فاضية"
],
[
2,
"طول ما n أكبر من صفر ضيفه للقائمة"
],
[
3,
"قلّل n بواحد في كل لفة"
],
[
4,
"رجّع القائمة بعد ما التكرار يخلص"
]
],
"hint": "تقدر كمان تستخدم `range(n, 0, -1)`. التالت هو الخطوة.",
"start": "def countdown(n):\n    "
},
{
"id": "signals",
"title": "إشارات الرصيف",
"ask": "اكتب `signal(n)`: لو `n` بيقبل القسمة على 3 ترجّع `\"Red\"`، على 5 ترجّع `\"Blue\"`، على الاتنين `\"RedBlue\"`، وغير كده الرقم نفسه كنص.",
"sol": "def signal(n):\n    out = \"\"\n    if n % 3 == 0:\n        out += \"Red\"\n    if n % 5 == 0:\n        out += \"Blue\"\n    return out or str(n)",
"tests": [
[
"signal(9)",
"'Red'"
],
[
"signal(10)",
"'Blue'"
],
[
"signal(15)",
"'RedBlue'"
],
[
"signal(7)",
"'7'"
],
[
"signal(30)",
"'RedBlue'"
]
],
"plan": [
[
1,
"ابدأ بنص فاضي"
],
[
2,
"لو بيقبل القسمة على 3 زوّد Red"
],
[
3,
"لو بيقبل القسمة على 5 زوّد Blue"
],
[
4,
"لو النص لسه فاضي رجّع الرقم كنص"
]
],
"hint": "لو هتستخدم if / elif، حالة الاتنين مع بعض لازم تيجي الأول.",
"start": "def signal(n):\n    "
},
{
"id": "collatz",
"title": "المضخة العنيدة",
"ask": "المضخة بتاخد رقم: لو زوجي بتقسمه على 2، ولو فردي بتضربه في 3 وتزوّد 1، لحد ما يوصل 1. اكتب `steps(n)` ترجّع عدد الخطوات.",
"sol": "def steps(n):\n    count = 0\n    while n != 1:\n        if n % 2 == 0:\n            n = n // 2\n        else:\n            n = n * 3 + 1\n        count += 1\n    return count",
"tests": [
[
"steps(6)",
"8"
],
[
"steps(1)",
"0"
],
[
"steps(8)",
"3"
],
[
"steps(27)",
"111"
]
],
"plan": [
[
1,
"ابدأ العدّاد من صفر"
],
[
2,
"كرّر طول ما n مش 1"
],
[
3,
"غيّر n حسب زوجي ولا فردي"
],
[
3,
"زوّد العدّاد"
],
[
4,
"رجّع العدّاد"
]
],
"hint": "مش عارف عدد اللفّات قبل ما تبدأ؟ يبقى while. واستخدم // عشان الرقم يفضل صحيح.",
"start": "def steps(n):\n    "
}
]
},
{
"id": "power",
"name": "محطة الكهربا",
"kind": "power",
"topic": "الأرقام وميثودزها",
"intro": "العدّادات كلها بتقرا غلط من ساعة الضلمة. اظبط الحسابات والنور يرجع للشوارع.",
"page": "يوميات هيباتيا: «أبيب ماكانش وحش. أنا اللي بنيته. حارس من نحاس، بيلفّ حوالين المدينة كل ليلة.»",
"quiz": [
[
"round(2.5)",
"2",
"3",
"2.5"
],
[
"-7 // 2",
"-4",
"-3",
"-3.5"
],
[
"divmod(17, 5)",
"(3, 2)",
"(5, 2)",
"3.4"
],
[
"int(3.9)",
"3",
"4",
"3.9"
],
[
"2 ** 3",
"8",
"6",
"9"
],
[
"bin(5)",
"'0b101'",
"'101'",
"5"
]
],
"cases": [
{
"id": "clock",
"title": "ساعة المحطة",
"ask": "اكتب `clock(seconds)` تحوّل الثواني لنص بالشكل `ساعات:دقايق:ثواني`، والدقايق والثواني دايمًا رقمين. مثال: `3661` تبقى `\"1:01:01\"`.",
"sol": "def clock(seconds):\n    minutes, sec = divmod(seconds, 60)\n    hours, minutes = divmod(minutes, 60)\n    return f\"{hours}:{minutes:02d}:{sec:02d}\"",
"tests": [
[
"clock(3661)",
"'1:01:01'"
],
[
"clock(59)",
"'0:00:59'"
],
[
"clock(0)",
"'0:00:00'"
],
[
"clock(36000)",
"'10:00:00'"
],
[
"clock(86399)",
"'23:59:59'"
]
],
"plan": [
[
1,
"اقسم الثواني على 60 عشان تطلّع الدقايق والباقي"
],
[
2,
"اقسم الدقايق على 60 عشان تطلّع الساعات والباقي"
],
[
3,
"ركّب النص بصفر على الشمال لو الرقم خانة واحدة"
]
],
"hint": "`divmod(a, b)` بترجّع الناتج والباقي مع بعض، و`{x:02d}` بتكتب الرقم في خانتين.",
"start": "def clock(seconds):\n    "
},
{
"id": "digits",
"title": "قفل الأرقام",
"ask": "اكتب `digit_sum(n)` ترجّع مجموع أرقام العدد. السالب زي الموجب: `-123` مجموعه `6`.",
"sol": "def digit_sum(n):\n    return sum(int(d) for d in str(abs(n)))",
"tests": [
[
"digit_sum(4096)",
"19"
],
[
"digit_sum(-123)",
"6"
],
[
"digit_sum(0)",
"0"
],
[
"digit_sum(999999)",
"54"
]
],
"plan": [
[
1,
"شيل إشارة السالب"
],
[
2,
"حوّل العدد لنص عشان تمشي على خاناته"
],
[
3,
"حوّل كل خانة لرقم واجمعهم"
]
],
"hint": "`abs` بتشيل السالب، و`str(n)` بتخليك تلف على الخانات.",
"start": "def digit_sum(n):\n    "
},
{
"id": "share",
"title": "تقسيم الفاتورة",
"ask": "اكتب `share(total, people)` تقسم مبلغ على ناس من غير ما قرش يضيع. ترجّع tuple فيه نصيب كل واحد والباقي، والاتنين بالجنيه. مثال: `share(10.0, 3)` ترجّع `(3.33, 0.01)`.",
"sol": "def share(total, people):\n    cents = round(total * 100)\n    each, rest = divmod(cents, people)\n    return each / 100, rest / 100",
"tests": [
[
"share(10.0, 3)",
"(3.33, 0.01)"
],
[
"share(9.0, 3)",
"(3.0, 0.0)"
],
[
"share(0.29, 2)",
"(0.14, 0.01)"
],
[
"share(100.5, 4)",
"(25.12, 0.02)"
]
],
"plan": [
[
1,
"حوّل المبلغ لقروش صحيحة"
],
[
2,
"اقسم القروش على عدد الناس وهات الباقي"
],
[
3,
"رجّع الاتنين لجنيه"
]
],
"hint": "`0.29 * 100` مش 29 بالظبط، جرّبها. عشان كده استخدم `round` مش `int`.",
"start": "def share(total, people):\n    "
},
{
"id": "bits",
"title": "لمبات اللوحة",
"ask": "لوحة المحطة بتكتب الرقم بالنظام الثنائي، وكل `1` لمبة منوّرة. اكتب `lamps(n)` ترجّع عدد اللمبات المنوّرة.",
"sol": "def lamps(n):\n    return bin(n).count(\"1\")",
"tests": [
[
"lamps(5)",
"2"
],
[
"lamps(0)",
"0"
],
[
"lamps(255)",
"8"
],
[
"lamps(1024)",
"1"
]
],
"plan": [
[
1,
"حوّل الرقم لثنائي"
],
[
2,
"عِدّ كام 1 فيه"
]
],
"hint": "`bin(5)` بترجّع `\"0b101\"`. وفيه كمان `(5).bit_count()`.",
"start": "def lamps(n):\n    "
},
{
"id": "prime",
"title": "المولّد الأولي",
"ask": "المولّد بيقبل الأعداد الأولية بس. اكتب `is_prime(n)` ترجّع `True` لو العدد أولي. خلّيها سريعة مع الأرقام الكبيرة.",
"sol": "import math\n\ndef is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, math.isqrt(n) + 1):\n        if n % i == 0:\n            return False\n    return True",
"tests": [
[
"is_prime(7)",
"True"
],
[
"is_prime(1)",
"False"
],
[
"is_prime(2)",
"True"
],
[
"is_prime(49)",
"False"
],
[
"is_prime(1000003)",
"True"
],
[
"is_prime(0)",
"False"
]
],
"plan": [
[
1,
"ارفض أي عدد أقل من 2"
],
[
2,
"جرّب القسمة من 2 لحد الجذر التربيعي"
],
[
3,
"لو قسم مرة واحدة يبقى مش أولي"
],
[
4,
"لو خلّصت من غير ما يقسم يبقى أولي"
]
],
"hint": "لو `n = a * b` يبقى واحد فيهم أقل من أو يساوي الجذر، فمش محتاج تكمّل بعده.",
"start": "def is_prime(n):\n    "
}
]
},
{
"id": "radio",
"name": "برج الراديو",
"kind": "radio",
"topic": "النصوص وميثودزها",
"intro": "البرج بيلقط رسايل، بس كلها متلخبطة. نضّفها وفكّ شفرتها عشان نعرف أبيب راح فين.",
"page": "يوميات هيباتيا: «في ليلة عاصفة البرق ضرب أبيب. من يومها وهو بيبعت إشارات مش مفهومة. أظن إنه بيطلب مساعدة.»",
"quiz": [
[
"'a,b,c'.split(',')",
"['a', 'b', 'c']",
"'abc'",
"['a,b,c']"
],
[
"'nour'.find('z')",
"-1",
"0",
"None"
],
[
"'-'.join(['a', 'b'])",
"'a-b'",
"'ab'",
"['a-b']"
],
[
"'python'[1:4]",
"'yth'",
"'pyt'",
"'ytho'"
],
[
"'abc'[::-1]",
"'cba'",
"'abc'",
"'c'"
],
[
"'7'.zfill(3)",
"'007'",
"'700'",
"'7'"
],
[
"' hi '.strip()",
"'hi'",
"' hi'",
"'h i'"
]
],
"cases": [
{
"id": "names",
"title": "أسماء البحّارة",
"ask": "اكتب `clean(name)` تشيل المسافات الزيادة، وتخلّي بين كل كلمتين مسافة واحدة، وأول حرف من كل كلمة كبير والباقي صغير.",
"sol": "def clean(name):\n    return \" \".join(name.split()).title()",
"tests": [
[
"clean(\"  nOUR   ali \")",
"'Nour Ali'"
],
[
"clean(\"SARA\")",
"'Sara'"
],
[
"clean(\"omar  hassan   zaki\")",
"'Omar Hassan Zaki'"
],
[
"clean(\"   \")",
"''"
]
],
"plan": [
[
1,
"قسّم النص لكلمات، والمسافات الزيادة هتختفي"
],
[
2,
"الزق الكلمات بمسافة واحدة"
],
[
2,
"ظبّط الحروف الكبيرة"
]
],
"hint": "`split()` من غير حاجة بين القوسين بتتجاهل كل المسافات الزيادة.",
"start": "def clean(name):\n    "
},
{
"id": "field",
"title": "قراءة الحسّاس",
"ask": "رسالة الحسّاس شكلها `\"TEMP:23;DEPTH:140\"`. اكتب `read(msg, key)` ترجّع قيمة المفتاح كرقم صحيح، أو `None` لو مش موجود.",
"sol": "def read(msg, key):\n    for part in msg.split(\";\"):\n        name, _, value = part.partition(\":\")\n        if name == key:\n            return int(value)\n    return None",
"tests": [
[
"read(\"TEMP:23;DEPTH:140\", \"DEPTH\")",
"140"
],
[
"read(\"TEMP:23;DEPTH:140\", \"TEMP\")",
"23"
],
[
"read(\"TEMP:23\", \"SALT\")",
"None"
],
[
"read(\"A:-4;AA:9\", \"AA\")",
"9"
]
],
"plan": [
[
1,
"قسّم الرسالة عند كل ;"
],
[
2,
"افصل كل جزء لاسم وقيمة عند :"
],
[
3,
"لو الاسم هو المطلوب رجّع القيمة كرقم"
],
[
4,
"لو خلّصت ومالقيتش رجّع None"
]
],
"hint": "`\"A:1\".partition(\":\")` بترجّع 3 حاجات: اللي قبل، والعلامة، واللي بعد.",
"start": "def read(msg, key):\n    "
},
{
"id": "mirror",
"title": "كلمة المرايا",
"ask": "اكتب `is_mirror(text)` ترجّع `True` لو النص بيتقري زي بعضه من الناحيتين. تجاهل المسافات والعلامات وحالة الحروف.",
"sol": "def is_mirror(text):\n    letters = [c.lower() for c in text if c.isalnum()]\n    return letters == letters[::-1]",
"tests": [
[
"is_mirror(\"Level\")",
"True"
],
[
"is_mirror(\"Python\")",
"False"
],
[
"is_mirror(\"A man, a plan, a canal: Panama\")",
"True"
],
[
"is_mirror(\"\")",
"True"
],
[
"is_mirror(\"No 1, on\")",
"True"
]
],
"plan": [
[
1,
"خُد الحروف والأرقام بس"
],
[
1,
"خلّيها كلها حروف صغيرة"
],
[
2,
"اعكسها وقارن"
]
],
"hint": "`c.isalnum()` بتقول لو حرف أو رقم، و`[::-1]` بتعكس.",
"start": "def is_mirror(text):\n    "
},
{
"id": "caesar",
"title": "شفرة أبيب",
"ask": "أبيب بيزحزح كل حرف لقدام بعدد `k`، وبعد `z` بيرجع لـ`a`. اكتب `decode(text, k)` ترجّع النص الأصلي. حالة الحروف تفضل زي ما هي، وأي حاجة مش حرف ماتتغيّرش.",
"sol": "def decode(text, k):\n    out = \"\"\n    for c in text:\n        if c.isalpha():\n            base = ord(\"a\") if c.islower() else ord(\"A\")\n            out += chr((ord(c) - base - k) % 26 + base)\n        else:\n            out += c\n    return out",
"tests": [
[
"decode(\"Khos ph!\", 3)",
"'Help me!'"
],
[
"decode(\"abc\", 1)",
"'zab'"
],
[
"decode(\"Nz mjhiu, 9\", 1)",
"'My light, 9'"
],
[
"decode(\"abc\", 26)",
"'abc'"
]
],
"plan": [
[
1,
"امشي على النص حرف حرف"
],
[
2,
"لو مش حرف سيبه زي ما هو"
],
[
3,
"حوّل الحرف لرقم من 0 لـ25"
],
[
4,
"اطرح k ولفّ بباقي القسمة على 26"
],
[
5,
"رجّع الرقم لحرف وزوّده على الناتج"
]
],
"hint": "`ord(\"a\")` بترجّع 97 و`chr(97)` بترجّع الحرف. و`% 26` بتظبط اللفّة حتى مع السالب.",
"start": "def decode(text, k):\n    "
},
{
"id": "compress",
"title": "ضغط الإشارة",
"ask": "اكتب `compress(s)` تكتب كل حرف وبعده عدد مرات تكراره ورا بعض: `\"aaabbc\"` تبقى `\"a3b2c1\"`. النص الفاضي يفضل فاضي.",
"sol": "def compress(s):\n    out = \"\"\n    i = 0\n    while i < len(s):\n        j = i\n        while j < len(s) and s[j] == s[i]:\n            j += 1\n        out += s[i] + str(j - i)\n        i = j\n    return out",
"tests": [
[
"compress(\"aaabbc\")",
"'a3b2c1'"
],
[
"compress(\"abc\")",
"'a1b1c1'"
],
[
"compress(\"\")",
"''"
],
[
"compress(\"aabaa\")",
"'a2b1a2'"
],
[
"compress(\"zzzzzzzzzzzz\")",
"'z12'"
]
],
"plan": [
[
1,
"قف عند أول حرف في المجموعة"
],
[
2,
"امشي لقدام طول ما الحرف هو هو"
],
[
3,
"اكتب الحرف وعدد مرات تكراره"
],
[
4,
"انقل لبداية المجموعة اللي بعدها"
]
],
"hint": "خُد بالك من `\"aabaa\"`: الـa ظهرت في مجموعتين منفصلتين، فـ`count` مش هتنفع.",
"start": "def compress(s):\n    "
}
]
},
{
"id": "port",
"name": "المينا",
"kind": "port",
"topic": "القوائم وميثودزها",
"intro": "الحاويات متكوّمة والأوناش واقفة. رتّب الطوابير عشان الغواصات تتحرك.",
"page": "يوميات هيباتيا: «كل ما ذاكرة أبيب بتقع منه حتة، بيبلع نور أكتر عشان يفتكر. هو مش بيسرق. هو بينسى.»",
"quiz": [
[
"[1, 2, 3][-1]",
"3",
"1",
"2"
],
[
"[3, 1, 2].sort()",
"None",
"[1, 2, 3]",
"[3, 2, 1]"
],
[
"sorted([3, 1, 2])",
"[1, 2, 3]",
"None",
"[3, 2, 1]"
],
[
"[1, 2] + [3]",
"[1, 2, 3]",
"[1, 2, [3]]",
"[4, 2]"
],
[
"[0] * 3",
"[0, 0, 0]",
"[0]",
"0"
],
[
"len([[1, 2], [3]])",
"2",
"3",
"1"
]
],
"cases": [
{
"id": "rotate",
"title": "الونش الدوّار",
"ask": "اكتب `rotate(items, k)` ترجّع قائمة جديدة بعد ما آخر `k` عناصر يتنقلوا لأولها. `k` ممكن يبقى أكبر من الطول، والقائمة الأصلية ماتتغيّرش.",
"sol": "def rotate(items, k):\n    if not items:\n        return []\n    k = k % len(items)\n    return items[len(items) - k:] + items[:len(items) - k]",
"tests": [
[
"rotate([1, 2, 3, 4, 5], 2)",
"[4, 5, 1, 2, 3]"
],
[
"rotate([1, 2, 3], 0)",
"[1, 2, 3]"
],
[
"rotate([1, 2, 3], 4)",
"[3, 1, 2]"
],
[
"rotate([], 3)",
"[]"
],
[
"a = [1, 2, 3]\nrotate(a, 1)\na",
"[1, 2, 3]"
]
],
"plan": [
[
1,
"لو القائمة فاضية رجّع قائمة فاضية"
],
[
2,
"صغّر k بباقي القسمة على الطول"
],
[
3,
"خُد الجزء الأخير وحطّه قبل الجزء الأول"
]
],
"hint": "القص بـ`[a:b]` بيعمل قائمة جديدة. وانتبه: `items[-0:]` بترجّع القائمة كلها.",
"start": "def rotate(items, k):\n    "
},
{
"id": "second",
"title": "تاني أعمق غواصة",
"ask": "اكتب `second(depths)` ترجّع تاني أكبر قيمة **مختلفة**، أو `None` لو مفيش.",
"sol": "def second(depths):\n    unique = sorted(set(depths), reverse=True)\n    return unique[1] if len(unique) > 1 else None",
"tests": [
[
"second([40, 90, 70])",
"70"
],
[
"second([90, 90, 70])",
"70"
],
[
"second([5])",
"None"
],
[
"second([])",
"None"
],
[
"second([-3, -1, -2])",
"-2"
]
],
"plan": [
[
1,
"شيل القيم المكررة"
],
[
2,
"رتّب من الكبير للصغير"
],
[
3,
"لو فيه قيمتين على الأقل رجّع التانية"
],
[
4,
"غير كده رجّع None"
]
],
"hint": "لو نسيت المكرر، `[90, 90, 70]` هترجّع 90 وده غلط.",
"start": "def second(depths):\n    "
},
{
"id": "undo",
"title": "سجل الأوامر",
"ask": "اكتب `apply(commands)` تاخد قائمة أوامر. أي أمر بيتضاف للسجل، إلا `\"undo\"` بيمسح آخر واحد. لو السجل فاضي `\"undo\"` مالهاش تأثير. رجّع السجل.",
"sol": "def apply(commands):\n    log = []\n    for c in commands:\n        if c != \"undo\":\n            log.append(c)\n        elif log:\n            log.pop()\n    return log",
"tests": [
[
"apply([\"lift\", \"turn\", \"undo\", \"drop\"])",
"['lift', 'drop']"
],
[
"apply([\"undo\", \"lift\"])",
"['lift']"
],
[
"apply([\"a\", \"b\", \"undo\", \"undo\", \"undo\"])",
"[]"
],
[
"apply([])",
"[]"
]
],
"plan": [
[
1,
"ابدأ بسجل فاضي"
],
[
2,
"الأمر العادي ضيفه في الآخر"
],
[
2,
"مع undo شيل آخر واحد لو السجل مش فاضي"
],
[
3,
"رجّع السجل"
]
],
"hint": "ده اسمه Stack: آخر واحد دخل هو أول واحد يخرج. `append` و`pop`.",
"start": "def apply(commands):\n    "
},
{
"id": "merge",
"title": "طابورين في واحد",
"ask": "عندك طابورين كل واحد مترتب. اكتب `merge(a, b)` ترجّع طابور واحد مترتب. حاول تحلها بمؤشرين من غير `sort`.",
"sol": "def merge(a, b):\n    out = []\n    i = j = 0\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:\n            out.append(a[i])\n            i += 1\n        else:\n            out.append(b[j])\n            j += 1\n    return out + a[i:] + b[j:]",
"tests": [
[
"merge([1, 4, 9], [2, 3, 10])",
"[1, 2, 3, 4, 9, 10]"
],
[
"merge([], [1, 2])",
"[1, 2]"
],
[
"merge([5], [])",
"[5]"
],
[
"merge([1, 1], [1])",
"[1, 1, 1]"
]
],
"plan": [
[
1,
"حط مؤشر على أول كل طابور"
],
[
2,
"قارن الاتنين وخُد الأصغر"
],
[
3,
"حرّك مؤشر اللي خدت منه"
],
[
4,
"لما طابور يخلص زوّد باقي التاني"
]
],
"hint": "`sorted(a + b)` هتنجح، بس المؤشرين فكرة هتحتاجها في مسائل كتير.",
"start": "def merge(a, b):\n    "
},
{
"id": "transpose",
"title": "خريطة الرصيف",
"ask": "خريطة المينا متخزّنة صفوف. اكتب `turn(grid)` تخلّي الصفوف أعمدة والأعمدة صفوف: `[[1, 2, 3], [4, 5, 6]]` تبقى `[[1, 4], [2, 5], [3, 6]]`.",
"sol": "def turn(grid):\n    return [list(col) for col in zip(*grid)]",
"tests": [
[
"turn([[1, 2, 3], [4, 5, 6]])",
"[[1, 4], [2, 5], [3, 6]]"
],
[
"turn([[1]])",
"[[1]]"
],
[
"turn([])",
"[]"
],
[
"turn([[\"a\"], [\"b\"]])",
"[['a', 'b']]"
]
],
"plan": [
[
1,
"خُد أول عنصر من كل صف واعمل بيهم صف جديد"
],
[
2,
"كرّر ده لكل عمود"
],
[
3,
"رجّع قائمة الصفوف الجديدة"
]
],
"hint": "`zip(*grid)` بتفك الصفوف وتجمع العناصر اللي في نفس المكان.",
"start": "def turn(grid):\n    "
}
]
},
{
"id": "museum",
"name": "المتحف",
"kind": "museum",
"topic": "الـTuple والـSet",
"intro": "المتحف بيحفظ الحاجات اللي ماينفعش تتغيّر، والمجموعات اللي ماينفعش تتكرر. فيه خريطة لمكان أبيب.",
"page": "يوميات هيباتيا: «سيبت في صدره نسخة من ذاكرته الأصلية. ثابتة، ماينفعش تتغيّر. زي الـtuple.»",
"quiz": [
[
"{1, 2} & {2, 3}",
"{2}",
"{1, 2, 3}",
"{1, 3}"
],
[
"len({1, 1, 2})",
"2",
"3",
"1"
],
[
"(1, 2, 2).count(2)",
"2",
"3",
"1"
],
[
"type((5))",
"<class 'int'>",
"<class 'tuple'>",
"5"
],
[
"{1, 2} <= {1, 2, 3}",
"True",
"False",
"{3}"
],
[
"(1, 2) + (3,)",
"(1, 2, 3)",
"(1, 2, (3,))",
"6"
]
],
"cases": [
{
"id": "bounds",
"title": "إطار الخريطة",
"ask": "اكتب `bounds(points)` تاخد نقط كل واحدة `(x, y)`، وترجّع ركنين الإطار: `((أصغر x, أصغر y), (أكبر x, أكبر y))`.",
"sol": "def bounds(points):\n    xs, ys = zip(*points)\n    return (min(xs), min(ys)), (max(xs), max(ys))",
"tests": [
[
"bounds([(1, 5), (4, 2), (3, 9)])",
"((1, 2), (4, 9))"
],
[
"bounds([(0, 0)])",
"((0, 0), (0, 0))"
],
[
"bounds([(-2, 3), (2, -3)])",
"((-2, -3), (2, 3))"
]
],
"plan": [
[
1,
"افصل كل الـx لوحدها وكل الـy لوحدها"
],
[
2,
"هات أصغر وأكبر قيمة في كل مجموعة"
],
[
3,
"رجّعهم في tuple جواه اتنين tuple"
]
],
"hint": "`xs = [x for x, y in points]` بتفك كل نقطة لاتنين متغيرات.",
"start": "def bounds(points):\n    "
},
{
"id": "repeat",
"title": "التذكرة المكررة",
"ask": "اكتب `first_repeat(ids)` ترجّع أول رقم **يتكرر** وانت ماشي من الأول، أو `None`. القائمة ممكن تبقى طويلة جدًا.",
"sol": "def first_repeat(ids):\n    seen = set()\n    for i in ids:\n        if i in seen:\n            return i\n        seen.add(i)\n    return None",
"tests": [
[
"first_repeat([3, 7, 1, 7, 3])",
"7"
],
[
"first_repeat([1, 2, 3])",
"None"
],
[
"first_repeat([])",
"None"
],
[
"first_repeat(list(range(20000)) + [19999])",
"19999"
]
],
"plan": [
[
1,
"جهّز مجموعة فاضية للي شفته"
],
[
2,
"مع كل رقم: لو شفته قبل كده رجّعه"
],
[
3,
"لو أول مرة ضيفه للمجموعة"
],
[
4,
"لو خلّصت رجّع None"
]
],
"hint": "البحث في `set` سريع مهما كبرت، لكن في `list` بيبطأ كل ما تطول.",
"start": "def first_repeat(ids):\n    "
},
{
"id": "crew",
"title": "كشف الحضور",
"ask": "اكتب `check(crew, present)` ترجّع tuple فيه قائمتين مترتبتين: مين غايب، ومين حاضر ومش في الطاقم.",
"sol": "def check(crew, present):\n    crew, present = set(crew), set(present)\n    return sorted(crew - present), sorted(present - crew)",
"tests": [
[
"check([\"Ali\", \"Mona\", \"Zain\"], [\"Mona\", \"Sam\"])",
"(['Ali', 'Zain'], ['Sam'])"
],
[
"check([\"A\"], [\"A\"])",
"([], [])"
],
[
"check([], [\"B\", \"A\"])",
"([], ['A', 'B'])"
],
[
"check([\"A\", \"A\"], [])",
"(['A'], [])"
]
],
"plan": [
[
1,
"حوّل القائمتين لمجموعات"
],
[
2,
"اطرح الحاضرين من الطاقم عشان تعرف الغايب"
],
[
2,
"اطرح الطاقم من الحاضرين عشان تعرف الغريب"
],
[
3,
"رتّب النتيجتين"
]
],
"hint": "`a - b` معناها اللي في a ومش في b. و`sorted` بترجّع قائمة.",
"start": "def check(crew, present):\n    "
},
{
"id": "common",
"title": "القطعة المشتركة",
"ask": "اكتب `common(rooms)` تاخد قائمة قوايم، وترجّع قائمة مترتبة بالعناصر الموجودة فيهم **كلهم**. لو مفيش غرف رجّع قائمة فاضية.",
"sol": "def common(rooms):\n    if not rooms:\n        return []\n    result = set(rooms[0])\n    for r in rooms[1:]:\n        result &= set(r)\n    return sorted(result)",
"tests": [
[
"common([[1, 2, 3], [2, 3, 4], [3, 2]])",
"[2, 3]"
],
[
"common([[1], [2]])",
"[]"
],
[
"common([])",
"[]"
],
[
"common([[\"b\", \"a\"]])",
"['a', 'b']"
]
],
"plan": [
[
1,
"اتعامل مع حالة مفيش غرف"
],
[
2,
"ابدأ بعناصر أول غرفة"
],
[
3,
"مع كل غرفة سيب المشترك بس"
],
[
4,
"رجّع النتيجة مترتبة"
]
],
"hint": "`a & b` هي التقاطع، و`a &= b` بتحدّث a.",
"start": "def common(rooms):\n    "
}
]
},
{
"id": "records",
"name": "دار السجلات",
"kind": "records",
"topic": "القواميس وميثودزها",
"intro": "كل حاجة في المدينة ليها ملف هنا: اسم وقدامه بياناته. السجلات فيها طريقة إصلاح أبيب.",
"page": "يوميات هيباتيا: «الذاكرة قاموس كبير: مفتاح وقيمة. البرق قطع المفاتيح عن قيمها. ركّبها وهو هيرجع.»",
"quiz": [
[
"{'a': 1}.get('b', 0)",
"0",
"None",
"1"
],
[
"list({'a': 1, 'b': 2})",
"['a', 'b']",
"[1, 2]",
"[('a', 1), ('b', 2)]"
],
[
"'x' in {'a': 'x'}",
"False",
"True",
"'a'"
],
[
"{**{'a': 1}, 'a': 5}",
"{'a': 5}",
"{'a': 1}",
"{'a': 6}"
],
[
"len({'a': 1, 'b': [1, 2]})",
"2",
"3",
"4"
],
[
"{'a': 1}.pop('z', 9)",
"9",
"None",
"'z'"
]
],
"cases": [
{
"id": "count",
"title": "عدّاد الكلمات",
"ask": "اكتب `count(text)` ترجّع قاموس فيه كل كلمة وعدد مرات ظهورها، من غير ما تفرق الحروف الكبيرة والصغيرة.",
"sol": "def count(text):\n    result = {}\n    for word in text.lower().split():\n        result[word] = result.get(word, 0) + 1\n    return result",
"tests": [
[
"count(\"the sea The light\")",
"{'the': 2, 'sea': 1, 'light': 1}"
],
[
"count(\"\")",
"{}"
],
[
"count(\"Go go GO\")",
"{'go': 3}"
]
],
"plan": [
[
1,
"خلّي النص حروف صغيرة وقسّمه كلمات"
],
[
1,
"ابدأ بقاموس فاضي"
],
[
2,
"مع كل كلمة هات عددها القديم أو صفر وزوّد واحد"
],
[
3,
"رجّع القاموس"
]
],
"hint": "`d.get(key, 0)` بترجّع صفر لو المفتاح مش موجود بدل ما تطلّع خطأ.",
"start": "def count(text):\n    "
},
{
"id": "stock",
"title": "جرد المخزنين",
"ask": "اكتب `combine(a, b)` تجمع جرد مخزنين في قاموس **جديد**. الصنف الموجود في الاتنين تتجمع كميته. القاموسين الأصليين ماينفعش يتغيّروا.",
"sol": "def combine(a, b):\n    result = a.copy()\n    for item, n in b.items():\n        result[item] = result.get(item, 0) + n\n    return result",
"tests": [
[
"combine({\"oil\": 3, \"rope\": 1}, {\"oil\": 2, \"net\": 5})",
"{'oil': 5, 'rope': 1, 'net': 5}"
],
[
"combine({}, {\"a\": 1})",
"{'a': 1}"
],
[
"x = {\"a\": 1}\ncombine(x, {\"a\": 1})\nx",
"{'a': 1}"
]
],
"plan": [
[
1,
"اعمل نسخة من المخزن الأول"
],
[
2,
"امشي على أصناف المخزن التاني"
],
[
3,
"زوّد الكمية على الموجود أو ابدأ من صفر"
],
[
4,
"رجّع النسخة"
]
],
"hint": "`result = a` مش نسخة، ده اسم تاني لنفس القاموس. استخدم `a.copy()`.",
"start": "def combine(a, b):\n    "
},
{
"id": "invert",
"title": "الفهرس المقلوب",
"ask": "عندك قاموس `اسم: حي`. اكتب `by_district(people)` ترجّع قاموس `حي: قائمة الأسماء` والأسماء مترتبة.",
"sol": "def by_district(people):\n    result = {}\n    for name in sorted(people):\n        result.setdefault(people[name], []).append(name)\n    return result",
"tests": [
[
"by_district({\"Omar\": \"port\", \"Ali\": \"port\", \"Mai\": \"radio\"})",
"{'port': ['Ali', 'Omar'], 'radio': ['Mai']}"
],
[
"by_district({})",
"{}"
],
[
"by_district({\"Z\": \"a\", \"Y\": \"a\", \"X\": \"a\"})",
"{'a': ['X', 'Y', 'Z']}"
]
],
"plan": [
[
1,
"امشي على الأسماء بالترتيب"
],
[
2,
"لو الحي لسه مش موجود اعمله قائمة فاضية"
],
[
3,
"ضيف الاسم لقائمة الحي"
],
[
4,
"رجّع القاموس الجديد"
]
],
"hint": "`d.setdefault(k, [])` بترجّع القائمة الموجودة، أو بتحط واحدة جديدة وترجّعها.",
"start": "def by_district(people):\n    "
},
{
"id": "best",
"title": "أحسن مهندس",
"ask": "اكتب `best(scores)` تاخد قاموس `اسم: قائمة درجات`، وترجّع اسم صاحب أعلى **متوسط**. في التعادل رجّع الأول أبجديًا.",
"sol": "def best(scores):\n    def average(name):\n        return sum(scores[name]) / len(scores[name])\n    return max(sorted(scores), key=average)",
"tests": [
[
"best({\"Ali\": [7, 8], \"Mai\": [9, 10, 5]})",
"'Mai'"
],
[
"best({\"Zed\": [5], \"Amr\": [5]})",
"'Amr'"
],
[
"best({\"A\": [1]})",
"'A'"
],
[
"best({\"B\": [10, 0], \"A\": [4, 4], \"C\": [6]})",
"'C'"
]
],
"plan": [
[
1,
"احسب متوسط كل اسم"
],
[
1,
"رتّب الأسماء أبجديًا عشان التعادل"
],
[
2,
"هات الاسم صاحب أكبر متوسط"
]
],
"hint": "`max(names, key=دالة)` بتقارن بنتيجة الدالة، وفي التعادل بترجّع أول واحد قابلته.",
"start": "def best(scores):\n    "
},
{
"id": "dig",
"title": "الأدراج المتداخلة",
"ask": "اكتب `dig(data, path, default=None)` تمشي جوه قواميس متداخلة بمسار زي `\"abeb.eyes.color\"`، وترجّع القيمة، أو `default` لو أي درج مش موجود.",
"sol": "def dig(data, path, default=None):\n    for key in path.split(\".\"):\n        if not isinstance(data, dict) or key not in data:\n            return default\n        data = data[key]\n    return data",
"tests": [
[
"dig({\"abeb\": {\"eyes\": {\"color\": \"gold\"}}}, \"abeb.eyes.color\")",
"'gold'"
],
[
"dig({\"a\": 1}, \"a\")",
"1"
],
[
"dig({\"a\": 1}, \"a.b\", \"?\")",
"'?'"
],
[
"dig({}, \"x\")",
"None"
],
[
"dig({\"a\": {\"b\": None}}, \"a.b\", 5)",
"None"
]
],
"plan": [
[
1,
"قسّم المسار عند النقط"
],
[
2,
"مع كل مفتاح: اتأكد إنك واقف جوه قاموس وفيه المفتاح"
],
[
3,
"لو لأ رجّع القيمة الافتراضية"
],
[
4,
"لو أيوه انزل خطوة جوه"
],
[
5,
"في الآخر رجّع اللي وصلت له"
]
],
"hint": "فرّق بين «المفتاح مش موجود» و«المفتاح موجود وقيمته None».",
"start": "def dig(data, path, default=None):\n    "
}
]
},
{
"id": "workshop",
"name": "الورشة",
"kind": "workshop",
"topic": "دوال متقدمة وأخطاء ومولّدات",
"intro": "الورشة بتصنّع الأدوات نفسها: دوال بتعمل دوال، وآلات بتستحمل المدخلات البايظة.",
"page": "يوميات هيباتيا: «جهّزت قطع الغيار كلها. ناقص بس حد يعرف يركّبها. لو وصلت لهنا يبقى انت الحد ده.»",
"quiz": [
[
"[x * 2 for x in [1, 2]]",
"[2, 4]",
"[1, 2, 1, 2]",
"[2, 2]"
],
[
"(lambda x: x + 1)(4)",
"5",
"4",
"41"
],
[
"list(map(len, [\"ab\", \"c\"]))",
"[2, 1]",
"3",
"['ab', 'c']"
],
[
"any([])",
"False",
"True",
"None"
],
[
"all([])",
"True",
"False",
"None"
],
[
"list(zip([1, 2], \"ab\"))",
"[(1, 'a'), (2, 'b')]",
"[1, 2, 'a', 'b']",
"[(1, 2), ('a', 'b')]"
]
],
"cases": [
{
"id": "rank",
"title": "ترتيب الغواصات",
"ask": "كل غواصة قاموس فيه `name` و`depth`. اكتب `rank(subs)` ترجّع قائمة الأسماء: الأعمق الأول، وفي التعادل بالترتيب الأبجدي.",
"sol": "def rank(subs):\n    ordered = sorted(subs, key=lambda s: (-s[\"depth\"], s[\"name\"]))\n    return [s[\"name\"] for s in ordered]",
"tests": [
[
"rank([{\"name\": \"B\", \"depth\": 5}, {\"name\": \"A\", \"depth\": 5}, {\"name\": \"C\", \"depth\": 9}])",
"['C', 'A', 'B']"
],
[
"rank([])",
"[]"
],
[
"rank([{\"name\": \"X\", \"depth\": 1}])",
"['X']"
]
],
"plan": [
[
1,
"حدد مفتاح ترتيب فيه العمق بالسالب وبعده الاسم"
],
[
2,
"رتّب القايمة بالمفتاح ده"
],
[
3,
"اطلع بالأسماء بس"
]
],
"hint": "المفتاح ممكن يبقى tuple: بايثون بيقارن أول عنصر، ولو متساويين بيبص على التاني.",
"start": "def rank(subs):\n    "
},
{
"id": "safe",
"title": "العدّاد الصبور",
"ask": "اكتب `total(values)` تجمع كل حاجة ينفع تتحول لرقم صحيح بـ`int`، وتتجاهل الباقي زي `\"x\"` و`None`، من غير ما البرنامج يقف.",
"sol": "def total(values):\n    result = 0\n    for v in values:\n        try:\n            result += int(v)\n        except (ValueError, TypeError):\n            continue\n    return result",
"tests": [
[
"total([\"4\", 6, \"x\", None])",
"10"
],
[
"total([])",
"0"
],
[
"total([\" 7 \", \"-2\"])",
"5"
],
[
"total([\"3.5\", [1], \"1\"])",
"1"
]
],
"plan": [
[
1,
"امشي على القيم"
],
[
2,
"حاول تحوّل القيمة وتجمعها"
],
[
3,
"لو التحويل فشل كمّل على اللي بعدها"
],
[
4,
"رجّع المجموع"
]
],
"hint": "`int(\"x\")` بتطلّع ValueError، و`int(None)` بتطلّع TypeError. امسك الاتنين دول بس.",
"start": "def total(values):\n    "
},
{
"id": "batches",
"title": "سير التعبئة",
"ask": "اكتب مولّد `batches(items, n)` يطلّع القطع مجموعات، كل مجموعة قائمة فيها `n`، والأخيرة ممكن تبقى أقل. استخدم `yield`.",
"sol": "def batches(items, n):\n    for i in range(0, len(items), n):\n        yield items[i:i + n]",
"tests": [
[
"list(batches([1, 2, 3, 4, 5], 2))",
"[[1, 2], [3, 4], [5]]"
],
[
"list(batches([], 3))",
"[]"
],
[
"next(batches(\"abcdef\", 3))",
"'abc'"
],
[
"list(batches([1, 2], 5))",
"[[1, 2]]"
],
[
"type(batches([1], 1)).__name__",
"'generator'"
]
],
"plan": [
[
1,
"امشي على بداية كل مجموعة بخطوة n"
],
[
2,
"قص من البداية لحد البداية زائد n"
],
[
3,
"سلّم المجموعة بـyield"
]
],
"hint": "`yield` بتسلّم قيمة وتستنى، فالبيانات مش بتتحمّل كلها في الذاكرة مرة واحدة.",
"start": "def batches(items, n):\n    "
},
{
"id": "counter",
"title": "مصنع العدّادات",
"ask": "اكتب `make_counter(start)` ترجّع **دالة**. كل مرة تناديها ترجّع الرقم اللي بعده، وكل عدّاد مستقل عن التاني.",
"sol": "def make_counter(start):\n    value = start\n    def step():\n        nonlocal value\n        value += 1\n        return value\n    return step",
"tests": [
[
"c = make_counter(5)\n[c(), c(), c()]",
"[6, 7, 8]"
],
[
"a = make_counter(0)\nb = make_counter(10)\n[a(), b(), a()]",
"[1, 11, 2]"
],
[
"callable(make_counter(1))",
"True"
]
],
"plan": [
[
1,
"خزّن القيمة في الدالة الخارجية"
],
[
2,
"اعمل دالة جواها بتزوّد القيمة وترجّعها"
],
[
2,
"قول إن القيمة دي بتاعة الدالة الخارجية"
],
[
3,
"رجّع الدالة نفسها من غير قوسين"
]
],
"hint": "من غير `nonlocal` بايثون هيفتكر `value` متغير جديد جوه الدالة الصغيرة.",
"start": "def make_counter(start):\n    "
},
{
"id": "twice",
"title": "الأداة المضاعفة",
"ask": "اكتب ديكوريتور `twice(fn)` يخلّي أي دالة بتاخد قيمة واحدة تتطبّق مرتين ورا بعض: النتيجة الأولى تدخل للمرة التانية.",
"sol": "def twice(fn):\n    def wrapper(x):\n        return fn(fn(x))\n    return wrapper",
"tests": [
[
"twice(lambda x: x + 3)(1)",
"7"
],
[
"@twice\ndef double(n):\n    return n * 2\ndouble(5)",
"20"
],
[
"twice(str.strip)(\" a \")",
"'a'"
]
],
"plan": [
[
1,
"استقبل دالة"
],
[
2,
"اعمل دالة جديدة تنادي الأصلية على نتيجتها"
],
[
3,
"رجّع الدالة الجديدة"
]
],
"hint": "`@twice` فوق الدالة هي نفسها `double = twice(double)`.",
"start": "def twice(fn):\n    "
}
]
},
{
"id": "factory",
"name": "مصنع الغواصات",
"kind": "factory",
"topic": "البرمجة الكائنية OOP",
"intro": "هنا اتصنع أبيب. هنبني كلاسات زي اللي هيباتيا استخدمتها، قطعة قطعة.",
"page": "يوميات هيباتيا: «أبيب كائن: ليه بيانات وليه أفعال. لو فهمت إزاي الكائن بيتبني، هتعرف إزاي يتصلّح.»",
"quiz": [
[
"isinstance(True, int)",
"True",
"False",
"None"
],
[
"type('a').__name__",
"'str'",
"<class 'str'>",
"'a'"
],
[
"hasattr([], 'append')",
"True",
"False",
"None"
],
[
"'ab'.__len__()",
"2",
"'ab'",
"None"
],
[
"issubclass(bool, int)",
"True",
"False",
"bool"
],
[
"(5).__add__(3)",
"8",
"53",
"None"
]
],
"cases": [
{
"id": "tank",
"title": "خزان الهوا",
"ask": "اكتب كلاس `Tank(capacity)` فيه `level` بيبدأ من صفر، وميثود `fill(n)` بتزوّد الهوا من غير ما يعدّي السعة، وبترجّع الكمية اللي **زادت عن السعة**.",
"sol": "class Tank:\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self.level = 0\n\n    def fill(self, n):\n        total = self.level + n\n        self.level = min(total, self.capacity)\n        return total - self.level",
"tests": [
[
"t = Tank(10)\nt.fill(4)\nt.level",
"4"
],
[
"Tank(10).fill(13)",
"3"
],
[
"t = Tank(5)\n[t.fill(3), t.fill(3), t.level]",
"[0, 1, 5]"
],
[
"a = Tank(5)\nb = Tank(5)\na.fill(2)\nb.level",
"0"
]
],
"plan": [
[
1,
"في __init__ خزّن السعة والمستوى في self"
],
[
2,
"احسب المجموع لو الهوا كله دخل"
],
[
3,
"خلّي المستوى الأقل بين المجموع والسعة"
],
[
4,
"رجّع الفرق"
]
],
"hint": "`self` هو الكائن نفسه. `level` من غير `self.` متغير بيضيع أول ما الميثود تخلص.",
"start": "class Tank:\n    def __init__(self, capacity):\n        "
},
{
"id": "pearl",
"title": "لؤلؤة تعرف نفسها",
"ask": "اكتب كلاس `Pearl(color, size)`: `str(p)` ترجّع مثلًا `\"red pearl (3)\"`، و`repr(p)` ترجّع `Pearl('red', 3)`، واللؤلؤتين متساويين لو اللون والحجم زي بعض.",
"sol": "class Pearl:\n    def __init__(self, color, size):\n        self.color = color\n        self.size = size\n\n    def __str__(self):\n        return f\"{self.color} pearl ({self.size})\"\n\n    def __repr__(self):\n        return f\"Pearl({self.color!r}, {self.size})\"\n\n    def __eq__(self, other):\n        return isinstance(other, Pearl) and (self.color, self.size) == (other.color, other.size)",
"tests": [
[
"str(Pearl(\"red\", 3))",
"'red pearl (3)'"
],
[
"repr(Pearl(\"red\", 3))",
"\"Pearl('red', 3)\""
],
[
"Pearl(\"blue\", 1) == Pearl(\"blue\", 1)",
"True"
],
[
"Pearl(\"blue\", 1) == Pearl(\"blue\", 2)",
"False"
],
[
"Pearl(\"blue\", 1) == \"blue\"",
"False"
]
],
"plan": [
[
1,
"خزّن اللون والحجم"
],
[
2,
"اكتب __str__ للناس"
],
[
2,
"اكتب __repr__ للمبرمجين"
],
[
2,
"اكتب __eq__ تقارن القيم مش مكان الذاكرة"
]
],
"hint": "`{x!r}` جوه f-string بتكتب القيمة بالتنصيص بتاعها.",
"start": "class Pearl:\n    def __init__(self, color, size):\n        "
},
{
"id": "engine",
"title": "موتور بحدود",
"ask": "اكتب كلاس `Engine` فيه خاصية `speed` بتبدأ من 0. لو حد حطّ قيمة برّه `0` لـ`100` ارفع `ValueError`، والسرعة القديمة تفضل. استخدم `@property`.",
"sol": "class Engine:\n    def __init__(self):\n        self._speed = 0\n\n    @property\n    def speed(self):\n        return self._speed\n\n    @speed.setter\n    def speed(self, value):\n        if not 0 <= value <= 100:\n            raise ValueError(\"speed must be 0..100\")\n        self._speed = value",
"tests": [
[
"e = Engine()\ne.speed = 60\ne.speed",
"60"
],
[
"Engine().speed",
"0"
],
[
"e = Engine()\nraises(lambda: setattr(e, \"speed\", 101))",
"'ValueError'"
],
[
"e = Engine()\ne.speed = 5\nraises(lambda: setattr(e, \"speed\", -1))\ne.speed",
"5"
],
[
"e = Engine()\ne.speed = 100\ne.speed",
"100"
]
],
"plan": [
[
1,
"خزّن السرعة الحقيقية في اسم داخلي زي _speed"
],
[
2,
"اعمل property ترجّع القيمة"
],
[
3,
"اعمل setter يتأكد من الحدود"
],
[
4,
"ارفع ValueError لو برّه الحدود، وإلا خزّن"
]
],
"hint": "لو كتبت `self.speed = value` جوه الـsetter هينادي نفسه للأبد. استخدم `self._speed`.",
"start": "class Engine:\n    def __init__(self):\n        self._speed = 0\n\n    @property\n    def speed(self):\n        "
},
{
"id": "inherit",
"title": "غواصة الإنقاذ",
"ask": "عندك كلاس `Sub` جاهز. اكتب `RescueSub` بيورث منه، وبياخد كمان `seats`، و`describe()` بترجّع وصف الأب وبعده `\", seats: 4\"`.",
"sol": "class Sub:\n    def __init__(self, name):\n        self.name = name\n\n    def describe(self):\n        return f\"Sub {self.name}\"\n\n\nclass RescueSub(Sub):\n    def __init__(self, name, seats):\n        super().__init__(name)\n        self.seats = seats\n\n    def describe(self):\n        return super().describe() + f\", seats: {self.seats}\"",
"tests": [
[
"RescueSub(\"Nour\", 4).describe()",
"'Sub Nour, seats: 4'"
],
[
"isinstance(RescueSub(\"A\", 1), Sub)",
"True"
],
[
"RescueSub(\"Mai\", 2).name",
"'Mai'"
],
[
"Sub(\"Old\").describe()",
"'Sub Old'"
]
],
"plan": [
[
1,
"عرّف الكلاس وحط الأب بين القوسين"
],
[
2,
"نادي __init__ بتاعة الأب بالاسم"
],
[
3,
"خزّن عدد الكراسي"
],
[
3,
"في describe هات وصف الأب وزوّد عليه"
]
],
"hint": "`super()` بتوصّلك لنسخة الأب، فمش محتاج تكرر الكود بتاعها.",
"start": "class Sub:\n    def __init__(self, name):\n        self.name = name\n\n    def describe(self):\n        return f\"Sub {self.name}\"\n\n\nclass RescueSub(Sub):\n    "
},
{
"id": "shapes",
"title": "ألواح الدرع",
"ask": "اكتب كلاس مجرّد `Plate` (من `abc`) فيه `area()` إجبارية، و`Rect(w, h)` و`Square(side)` بيورثوا منه، ودالة `total(plates)` ترجّع مجموع المساحات. ماينفعش حد يعمل كائن من `Plate` نفسه.",
"sol": "from abc import ABC, abstractmethod\n\n\nclass Plate(ABC):\n    @abstractmethod\n    def area(self):\n        ...\n\n\nclass Rect(Plate):\n    def __init__(self, w, h):\n        self.w = w\n        self.h = h\n\n    def area(self):\n        return self.w * self.h\n\n\nclass Square(Rect):\n    def __init__(self, side):\n        super().__init__(side, side)\n\n\ndef total(plates):\n    return sum(p.area() for p in plates)",
"tests": [
[
"total([Rect(2, 3), Square(4)])",
"22"
],
[
"raises(Plate)",
"'TypeError'"
],
[
"Square(5).area()",
"25"
],
[
"total([])",
"0"
],
[
"isinstance(Square(1), Plate)",
"True"
]
],
"plan": [
[
1,
"اعمل Plate فيه area مجرّدة"
],
[
2,
"اعمل Rect ينفّذ area"
],
[
3,
"اعمل Square مستفيد من Rect"
],
[
4,
"في total نادي area على كل لوح من غير ما تسأل عن نوعه"
]
],
"hint": "ده تعدد الأشكال: `p.area()` نفس النداء، وكل كلاس بيرد بطريقته.",
"start": "from abc import ABC, abstractmethod\n\n\nclass Plate(ABC):\n    @abstractmethod\n    def area(self):\n        ...\n\n\n"
},
{
"id": "coord",
"title": "إحداثيات من نص",
"ask": "اكتب كلاس `Coord(x, y)` فيه classmethod اسمها `parse(\"3,4\")` ترجّع `Coord`، وstaticmethod اسمها `valid(text)` ترجّع `True` لو النص رقمين صحيحين بينهم فاصلة، وميثود `distance()` ترجّع البعد عن الصفر.",
"sol": "class Coord:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    @classmethod\n    def parse(cls, text):\n        x, y = text.split(\",\")\n        return cls(int(x), int(y))\n\n    @staticmethod\n    def valid(text):\n        parts = text.split(\",\")\n        return len(parts) == 2 and all(p.strip().removeprefix(\"-\").isdigit() for p in parts)\n\n    def distance(self):\n        return (self.x ** 2 + self.y ** 2) ** 0.5",
"tests": [
[
"Coord.parse(\"3,4\").distance()",
"5.0"
],
[
"Coord.valid(\"3,4\")",
"True"
],
[
"Coord.valid(\"3,x\")",
"False"
],
[
"Coord.valid(\"1,2,3\")",
"False"
],
[
"c = Coord.parse(\"-6, 8\")\n(c.x, c.y)",
"(-6, 8)"
],
[
"Coord.valid(\"-6, 8\")",
"True"
]
],
"plan": [
[
1,
"__init__ تخزّن x و y"
],
[
2,
"parse تقسّم النص وترجّع كائن بـcls"
],
[
2,
"valid تتأكد من الجزئين من غير ما تحتاج كائن"
],
[
2,
"distance تستخدم فيثاغورس"
]
],
"hint": "classmethod بتاخد الكلاس `cls`، وstaticmethod مش بتاخد لا `self` ولا `cls`.",
"start": "class Coord:\n    def __init__(self, x, y):\n        "
},
{
"id": "fleet",
"title": "أسطول بيتصرف زي قائمة",
"ask": "اكتب كلاس `Fleet(*names)` يدعم: `len(f)`، و`name in f`، والـ`for`، و`f[0]`، و`f1 + f2` بترجّع أسطول جديد.",
"sol": "class Fleet:\n    def __init__(self, *names):\n        self.names = list(names)\n\n    def __len__(self):\n        return len(self.names)\n\n    def __contains__(self, name):\n        return name in self.names\n\n    def __iter__(self):\n        return iter(self.names)\n\n    def __getitem__(self, i):\n        return self.names[i]\n\n    def __add__(self, other):\n        return Fleet(*self.names, *other.names)",
"tests": [
[
"len(Fleet(\"A\", \"B\"))",
"2"
],
[
"\"B\" in Fleet(\"A\", \"B\")",
"True"
],
[
"[n.lower() for n in Fleet(\"A\", \"B\")]",
"['a', 'b']"
],
[
"Fleet(\"A\", \"B\")[-1]",
"'B'"
],
[
"list(Fleet(\"A\") + Fleet(\"B\", \"C\"))",
"['A', 'B', 'C']"
],
[
"a = Fleet(\"A\")\na + Fleet(\"B\")\nlen(a)",
"1"
],
[
"type(Fleet() + Fleet()).__name__",
"'Fleet'"
]
],
"plan": [
[
1,
"خزّن الأسماء في قائمة داخلية"
],
[
2,
"__len__ و __contains__ و __iter__ يسألوا القائمة"
],
[
2,
"__getitem__ ترجّع عنصر بمكانه"
],
[
2,
"__add__ ترجّع أسطول جديد من غير ما تغيّر القديم"
]
],
"hint": "العلامات والدوال الجاهزة في بايثون بتنادي ميثودز اسمها محاط بشرطتين: `len(x)` هي `x.__len__()`.",
"start": "class Fleet:\n    def __init__(self, *names):\n        "
}
]
},
{
"id": "heart",
"name": "قلب المنارة",
"kind": "heart",
"topic": "حل المشاكل والخوارزميات",
"intro": "أبيب ملفوف حوالين المنارة. مش هنحاربه، هنصلّحه. كل لغز هنا بيقرّبك من ذاكرته.",
"page": "أبيب فتح عينيه الدهبي: «هيباتيا؟... لأ. انت اللي رجّعت لي ذاكرتي.» ولفّ حوالين المنارة، والنور رجع يلف على المدينة كلها.",
"quiz": [
[
"''.join(sorted('cab'))",
"'abc'",
"['a', 'b', 'c']",
"'cab'"
],
[
"sum(range(5))",
"10",
"15",
"5"
],
[
"max('b', 'a', key=ord)",
"'b'",
"'a'",
"98"
],
[
"dict(zip('ab', [1, 2]))",
"{'a': 1, 'b': 2}",
"[('a', 1), ('b', 2)]",
"{'ab': [1, 2]}"
],
[
"10 ** 2 // 7 % 4",
"2",
"14",
"0"
],
[
"[i for i in range(9) if i % 4 == 0]",
"[0, 4, 8]",
"[4, 8]",
"[0, 4]"
]
],
"cases": [
{
"id": "pair",
"title": "مفتاحين للباب",
"ask": "اكتب `pair(nums, target)` ترجّع مكان رقمين مجموعهم `target` كـtuple، الأصغر الأول، أو `None`. حاول تحلها بلفّة واحدة.",
"sol": "def pair(nums, target):\n    seen = {}\n    for i, n in enumerate(nums):\n        if target - n in seen:\n            return seen[target - n], i\n        seen[n] = i\n    return None",
"tests": [
[
"pair([2, 7, 11, 15], 9)",
"(0, 1)"
],
[
"pair([3, 3], 6)",
"(0, 1)"
],
[
"pair([1, 2], 10)",
"None"
],
[
"pair([5], 10)",
"None"
],
[
"pair([4, 1, 9], 10)",
"(1, 2)"
]
],
"plan": [
[
1,
"جهّز قاموس للأرقام اللي شفتها ومكانها"
],
[
2,
"مع كل رقم احسب ناقصه كام"
],
[
3,
"لو الناقص شفته قبل كده رجّع المكانين"
],
[
4,
"لو لأ خزّن الرقم ومكانه"
]
],
"hint": "بدل ما تجرّب كل اتنين مع بعض، اسأل: محتاج رقم كام؟ وهل عدّى عليّا؟",
"start": "def pair(nums, target):\n    "
},
{
"id": "brackets",
"title": "تروس متوازنة",
"ask": "اكتب `balanced(text)` ترجّع `True` لو كل قوس `( [ {` اتقفل بنفس نوعه وبالترتيب الصح. تجاهل أي حرف تاني.",
"sol": "def balanced(text):\n    pairs = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}\n    stack = []\n    for c in text:\n        if c in \"([{\":\n            stack.append(c)\n        elif c in pairs:\n            if not stack or stack.pop() != pairs[c]:\n                return False\n    return not stack",
"tests": [
[
"balanced(\"(a[b]{c})\")",
"True"
],
[
"balanced(\"(]\")",
"False"
],
[
"balanced(\"([)]\")",
"False"
],
[
"balanced(\"((\")",
"False"
],
[
"balanced(\"\")",
"True"
],
[
"balanced(\")\")",
"False"
]
],
"plan": [
[
1,
"جهّز stack فاضي"
],
[
2,
"أي قوس مفتوح ضيفه"
],
[
2,
"مع القوس المقفول طلّع آخر مفتوح وقارن النوع"
],
[
3,
"في الآخر الـstack لازم يبقى فاضي"
]
],
"hint": "آخر قوس اتفتح لازم يبقى أول واحد يتقفل. فاكر سجل الأوامر في المينا؟",
"start": "def balanced(text):\n    "
},
{
"id": "search",
"title": "الأرشيف المترتب",
"ask": "اكتب `search(items, x)` ترجّع مكان `x` في قائمة **مترتبة** أو `-1`، بالبحث الثنائي: كل خطوة تشيل نص القائمة.",
"sol": "def search(items, x):\n    low, high = 0, len(items) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if items[mid] == x:\n            return mid\n        if items[mid] < x:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1",
"tests": [
[
"search([1, 3, 5, 7, 9], 7)",
"3"
],
[
"search([1, 3, 5], 4)",
"-1"
],
[
"search([], 1)",
"-1"
],
[
"search([2], 2)",
"0"
],
[
"search(range(0, 10**6, 2), 777776)",
"388888"
]
],
"plan": [
[
1,
"حدد أول وآخر المنطقة"
],
[
2,
"بص على العنصر اللي في النص"
],
[
3,
"لو أصغر من المطلوب سيب النص الشمال، ولو أكبر سيب النص اليمين"
],
[
4,
"لو المنطقة خلصت رجّع -1"
]
],
"hint": "مليون عنصر بيخلصوا في 20 خطوة بس. خُد بالك من `mid + 1` و`mid - 1` عشان ماتلفّش للأبد.",
"start": "def search(items, x):\n    "
},
{
"id": "maze",
"title": "أقصر سكة لأبيب",
"ask": "الخريطة قائمة نصوص: `S` بداية، `E` أبيب، `#` حيطة. اكتب `shortest(maze)` ترجّع أقل عدد خطوات (فوق وتحت ويمين وشمال)، أو `-1` لو مفيش سكة.",
"sol": "from collections import deque\n\ndef shortest(maze):\n    for r, row in enumerate(maze):\n        if \"S\" in row:\n            start = (r, row.index(\"S\"))\n    queue = deque([(start, 0)])\n    seen = {start}\n    while queue:\n        (r, c), steps = queue.popleft()\n        if maze[r][c] == \"E\":\n            return steps\n        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):\n            inside = 0 <= nr < len(maze) and 0 <= nc < len(maze[nr])\n            if inside and maze[nr][nc] != \"#\" and (nr, nc) not in seen:\n                seen.add((nr, nc))\n                queue.append(((nr, nc), steps + 1))\n    return -1",
"tests": [
[
"shortest([\"S.E\"])",
"2"
],
[
"shortest([\"S#E\", \"...\"])",
"4"
],
[
"shortest([\"S#E\"])",
"-1"
],
[
"shortest([\"S...\", \".##.\", \".#E.\"])",
"6"
],
[
"shortest([\"E\", \"S\"])",
"1"
]
],
"plan": [
[
1,
"دوّر على مكان البداية"
],
[
2,
"حطّها في طابور بعدد خطوات صفر"
],
[
3,
"خُد أول واحد في الطابور، لو هو E رجّع خطواته"
],
[
4,
"ضيف جيرانه اللي مش حيطة وماتزاروش قبل كده"
],
[
5,
"لو الطابور خلص رجّع -1"
]
],
"hint": "ده BFS: بتستكشف كل اللي على بعد خطوة، وبعدين خطوتين. أول مرة توصل يبقى أقصر طريق.",
"start": "def shortest(maze):\n    "
},
{
"id": "abeb",
"title": "ذاكرة أبيب",
"ask": "اكتب كلاس `Guard(name)`: `learn(\"key=value\")` بتحفظ معلومة وتتجاهل أي سطر مافيهوش `=` أو مفتاحه فاضي، `recall(key)` بترجّع القيمة أو `\"?\"`، `len(g)` عدد المعلومات، و`report()` ترجّع مثلًا `\"abeb: a=1; b=2\"` بمفاتيح مترتبة. المسافات حوالين المفتاح والقيمة بتتشال.",
"sol": "class Guard:\n    def __init__(self, name):\n        self.name = name\n        self._memory = {}\n\n    def learn(self, line):\n        key, sign, value = line.partition(\"=\")\n        if sign and key.strip():\n            self._memory[key.strip()] = value.strip()\n\n    def recall(self, key):\n        return self._memory.get(key, \"?\")\n\n    def __len__(self):\n        return len(self._memory)\n\n    def report(self):\n        facts = \"; \".join(f\"{k}={v}\" for k, v in sorted(self._memory.items()))\n        return f\"{self.name}: {facts}\"",
"tests": [
[
"g = Guard(\"abeb\")\ng.learn(\"home = lighthouse\")\ng.recall(\"home\")",
"'lighthouse'"
],
[
"g = Guard(\"abeb\")\ng.learn(\"b=2\")\ng.learn(\"a=1\")\ng.report()",
"'abeb: a=1; b=2'"
],
[
"g = Guard(\"x\")\ng.learn(\"noise\")\ng.learn(\"=5\")\nlen(g)",
"0"
],
[
"Guard(\"x\").recall(\"home\")",
"'?'"
],
[
"g = Guard(\"x\")\ng.learn(\"k=1\")\ng.learn(\"k=a=b\")\n(len(g), g.recall(\"k\"))",
"(1, 'a=b')"
],
[
"a = Guard(\"a\")\nb = Guard(\"b\")\na.learn(\"x=1\")\nlen(b)",
"0"
]
],
"plan": [
[
1,
"ابني الكائن باسم وقاموس فاضي"
],
[
2,
"في learn افصل عند أول = واتأكد إن السطر سليم"
],
[
3,
"خزّن المفتاح والقيمة من غير مسافات"
],
[
4,
"recall ترجّع القيمة أو علامة استفهام"
],
[
4,
"report ترتّب المفاتيح وتلزقهم"
]
],
"hint": "كل حتة هنا عملتها قبل كده: partition من البرج، وget من السجلات، و__len__ من المصنع.",
"start": "class Guard:\n    def __init__(self, name):\n        "
}
]
}
],
"book": [
{
"id": "basics",
"name": "الأساسيات",
"items": [
[
"if / elif / else",
"بينفّذ أول شرط صح بس",
"x = 7\nif x > 10:\n    print(\"big\")\nelif x > 5:\n    print(\"mid\")\nelse:\n    print(\"small\")",
"mid"
],
[
"for",
"يلفّ على كل عنصر",
"for c in \"ab\":\n    print(c)",
"a\nb"
],
[
"while",
"يكرّر طول ما الشرط صح",
"n = 3\nwhile n > 0:\n    n -= 1\nprint(n)",
"0"
],
[
"break / continue",
"break يخرج من التكرار، و continue يعدّي للفّة الجاية",
"for i in range(5):\n    if i == 1:\n        continue\n    if i == 3:\n        break\n    print(i)",
"0\n2"
],
[
"def / return",
"يعرّف دالة ويرجّع نتيجة",
"def area(w, h=2):\n    return w * h\nprint(area(5), area(5, h=3))",
"10 15"
],
[
"*args / **kwargs",
"يستقبل عدد غير محدد من القيم",
"def show(*args, **kw):\n    print(args, kw)\nshow(1, 2, color=\"red\")",
"(1, 2) {'color': 'red'}"
],
[
"f-string",
"يحط قيم جوه النص وينسّقها",
"n = 3.14159\nprint(f\"{n:.2f} | {7:03d} | {1500000:,}\")",
"3.14 | 007 | 1,500,000"
],
[
"slicing",
"يقص جزء [بداية:نهاية:خطوة] والنهاية مش داخلة",
"\"python\"[1:4], \"python\"[::-1], [1, 2, 3][-2:]",
"('yth', 'nohtyp', [2, 3])"
],
[
"unpacking",
"يفك القيم في متغيرات",
"a, *rest = [1, 2, 3]\nprint(a, rest)",
"1 [2, 3]"
],
[
"comprehension",
"يبني قائمة في سطر واحد",
"[n * n for n in range(6) if n % 2 == 0]",
"[0, 4, 16]"
],
[
"match / case",
"يقارن قيمة بأشكال مختلفة",
"point = (0, 5)\nmatch point:\n    case (0, y):\n        print(\"on y axis\", y)\n    case _:\n        print(\"other\")",
"on y axis 5"
],
[
"and / or / not",
"and لازم الاتنين، or واحد يكفي، not تعكس",
"True and False, True or False, not True",
"(False, True, False)"
],
[
"is / ==",
"== تقارن القيمة، و is تقارن الكائن نفسه",
"a = [1]\nb = [1]\nprint(a == b, a is b)",
"True False"
],
[
"try / except",
"يمسك الخطأ بدل ما البرنامج يقف",
"try:\n    int(\"x\")\nexcept ValueError as e:\n    print(\"error:\", e)\nfinally:\n    print(\"done\")",
"error: invalid literal for int() with base 10: 'x'\ndone"
],
[
"raise",
"يرفع خطأ بنفسك",
"def check(n):\n    if n < 0:\n        raise ValueError(\"negative\")\ntry:\n    check(-1)\nexcept ValueError as e:\n    print(e)",
"negative"
],
[
"with open",
"يفتح ملف ويقفله لوحده",
"with open(\"note.txt\", \"w\") as f:\n    f.write(\"hi\")\nwith open(\"note.txt\") as f:\n    print(f.read())",
"hi"
],
[
"lambda",
"دالة صغيرة من غير اسم",
"sorted([\"bbb\", \"a\", \"cc\"], key=lambda s: len(s))",
"['a', 'cc', 'bbb']"
],
[
"yield",
"يسلّم قيم واحدة واحدة",
"def gen():\n    yield 1\n    yield 2\nprint(list(gen()))",
"[1, 2]"
],
[
":=",
"يخزّن ويستخدم في نفس الوقت",
"if (n := len(\"abcd\")) > 3:\n    print(n)",
"4"
]
]
},
{
"id": "builtins",
"name": "الدوال الجاهزة",
"items": [
[
"print",
"يطبع، و sep و end بيتحكموا في الشكل",
"print(1, 2, sep=\"-\", end=\"!\\n\")",
"1-2!"
],
[
"len",
"عدد العناصر",
"len(\"nour\"), len([1, 2]), len({\"a\": 1})",
"(4, 2, 1)"
],
[
"type",
"نوع القيمة",
"type(5).__name__, type(\"5\").__name__",
"('int', 'str')"
],
[
"isinstance",
"هل القيمة من النوع ده",
"isinstance(5, int), isinstance(\"a\", (int, str))",
"(True, True)"
],
[
"int",
"يحوّل لرقم صحيح، ويقص الكسر",
"int(\"42\"), int(3.9), int(\"ff\", 16)",
"(42, 3, 255)"
],
[
"float",
"يحوّل لرقم عشري",
"float(\"2.5\"), float(3)",
"(2.5, 3.0)"
],
[
"str",
"يحوّل لنص",
"str(42) + \"!\"",
"'42!'"
],
[
"bool",
"الفاضي والصفر False وغيرهم True",
"bool(\"\"), bool(0), bool([0])",
"(False, False, True)"
],
[
"list / tuple / set / dict",
"يحوّل بين الأنواع",
"list(\"ab\"), tuple([1, 2]), dict([(\"a\", 1)])",
"(['a', 'b'], (1, 2), {'a': 1})"
],
[
"range",
"أرقام ورا بعض، والنهاية مش داخلة",
"list(range(3)), list(range(10, 0, -3))",
"([0, 1, 2], [10, 7, 4, 1])"
],
[
"enumerate",
"يدّيك الرقم والعنصر",
"list(enumerate([\"a\", \"b\"], start=1))",
"[(1, 'a'), (2, 'b')]"
],
[
"zip",
"يمشي على قايمتين مع بعض",
"list(zip([1, 2], [\"a\", \"b\"]))",
"[(1, 'a'), (2, 'b')]"
],
[
"map",
"يطبّق دالة على كل عنصر",
"list(map(int, [\"1\", \"2\"]))",
"[1, 2]"
],
[
"filter",
"يسيب اللي الدالة بترجّع له True",
"list(filter(str.isdigit, [\"1\", \"x\", \"3\"]))",
"['1', '3']"
],
[
"sorted",
"قائمة جديدة مترتبة",
"sorted([3, 1, 2], reverse=True), sorted(\"bca\")",
"([3, 2, 1], ['a', 'b', 'c'])"
],
[
"reversed",
"يمشي بالعكس",
"list(reversed([1, 2, 3]))",
"[3, 2, 1]"
],
[
"sum",
"المجموع",
"sum([1, 2, 3]), sum([1, 2], 10)",
"(6, 13)"
],
[
"min / max",
"الأصغر والأكبر، و key تحدد المقارنة بإيه",
"min(3, 1), max([\"a\", \"ccc\", \"bb\"], key=len)",
"(1, 'ccc')"
],
[
"any / all",
"أي واحد صح؟ كلهم صح؟",
"any([0, 1]), all([0, 1])",
"(True, False)"
],
[
"input",
"يستقبل نص من المستخدم. مش شغال جوه اللعبة",
"callable(input)",
"True"
],
[
"abs",
"القيمة من غير سالب",
"abs(-7)",
"7"
],
[
"round",
"يقرّب، والنص بيروح لأقرب زوجي",
"round(3.14159, 2), round(2.5), round(3.5)",
"(3.14, 2, 4)"
],
[
"divmod",
"الناتج والباقي مع بعض",
"divmod(17, 5)",
"(3, 2)"
],
[
"pow",
"الأس، والتالت باقي القسمة",
"pow(2, 5), pow(2, 5, 7)",
"(32, 4)"
],
[
"bin / oct / hex",
"ثنائي وثماني وسداسي عشر",
"bin(10), oct(10), hex(255)",
"('0b1010', '0o12', '0xff')"
],
[
"ord / chr",
"الحرف لرقمه والعكس",
"ord(\"a\"), chr(98)",
"(97, 'b')"
],
[
"hash / id",
"رقم مميز للقيمة أو للكائن",
"hash(5), id(\"a\") == id(\"a\")",
"(5, True)"
],
[
"iter / next",
"يمشي خطوة بخطوة",
"it = iter([1, 2])\nprint(next(it), next(it), next(it, \"end\"))",
"1 2 end"
],
[
"getattr / setattr / hasattr",
"يتعامل مع خصايص الكائن بالاسم",
"hasattr(\"a\", \"upper\"), getattr(\"a\", \"upper\")()",
"(True, 'A')"
],
[
"dir / help",
"يعرض أسماء الميثودز. استخدمها تستكشف أي نوع",
"[m for m in dir(()) if not m.startswith(\"_\")]",
"['count', 'index']"
]
]
},
{
"id": "numbers",
"name": "الأرقام",
"items": [
[
"+ - * /",
"العمليات الأساسية، و / بترجّع عشري دايمًا",
"7 + 2, 7 - 2, 7 * 2, 8 / 2",
"(9, 5, 14, 4.0)"
],
[
"// % **",
"قسمة صحيحة وباقي وأس",
"7 // 2, 7 % 2, 2 ** 10",
"(3, 1, 1024)"
],
[
"as_integer_ratio",
"الرقم ككسر",
"(0.75).as_integer_ratio()",
"(3, 4)"
],
[
"bit_count",
"عدد الواحدات في الثنائي",
"(13).bit_count()",
"3"
],
[
"bit_length",
"عدد الخانات الثنائية",
"(13).bit_length()",
"4"
],
[
"conjugate / real / imag",
"للأعداد المركبة",
"(3+4j).conjugate(), (3+4j).real, (3+4j).imag",
"((3-4j), 3.0, 4.0)"
],
[
"numerator / denominator",
"البسط والمقام",
"(5).numerator, (5).denominator",
"(5, 1)"
],
[
"to_bytes / from_bytes",
"رقم لبايتات والعكس",
"(258).to_bytes(2, \"big\"), int.from_bytes(b\"\\x01\\x02\", \"big\")",
"(b'\\x01\\x02', 258)"
],
[
"is_integer",
"هل من غير كسر",
"(3.0).is_integer(), (3.5).is_integer()",
"(True, False)"
],
[
"hex / fromhex",
"تمثيل دقيق للعشري",
"(2.5).hex(), float.fromhex(\"0x1.4p+1\")",
"('0x1.4000000000000p+1', 2.5)"
],
[
"math.sqrt / isqrt",
"الجذر التربيعي، عشري أو صحيح",
"import math\nprint(math.sqrt(2), math.isqrt(10))",
"1.4142135623730951 3"
],
[
"math.floor / ceil",
"لتحت ولفوق",
"import math\nprint(math.floor(2.7), math.ceil(2.1), math.floor(-2.1))",
"2 3 -3"
],
[
"math.gcd / lcm",
"القاسم والمضاعف المشترك",
"import math\nprint(math.gcd(12, 18), math.lcm(4, 6))",
"6 12"
],
[
"math.isclose",
"يقارن العشري بأمان",
"import math\nprint(0.1 + 0.2 == 0.3, math.isclose(0.1 + 0.2, 0.3))",
"False True"
],
[
"Decimal",
"حساب عشري دقيق للفلوس",
"from decimal import Decimal\nprint(Decimal(\"0.1\") + Decimal(\"0.2\"))",
"0.3"
],
[
"random",
"أرقام عشوائية، و seed تثبّت النتيجة",
"import random\nrandom.seed(1)\nprint(1 <= random.randint(1, 6) <= 6, random.choice(\"a\"))",
"True a"
]
]
},
{
"id": "str",
"name": "النصوص",
"items": [
[
"capitalize",
"أول حرف كبير والباقي صغير",
"\"nOUR ali\".capitalize()",
"'Nour ali'"
],
[
"casefold",
"حروف صغيرة للمقارنة بين اللغات",
"\"Straße\".casefold() == \"STRASSE\".casefold()",
"True"
],
[
"center",
"يحط النص في النص",
"\"hi\".center(6, \"*\")",
"'**hi**'"
],
[
"count",
"عدد مرات الظهور",
"\"banana\".count(\"a\")",
"3"
],
[
"encode",
"نص لبايتات",
"\"é\".encode(\"utf-8\")",
"b'\\xc3\\xa9'"
],
[
"endswith",
"بينتهي بكده؟",
"\"a.py\".endswith((\".py\", \".js\"))",
"True"
],
[
"expandtabs",
"يبدّل التاب بمسافات",
"\"a\\tb\".expandtabs(4)",
"'a   b'"
],
[
"find",
"مكان أول ظهور أو -1",
"\"banana\".find(\"na\"), \"banana\".find(\"z\")",
"(2, -1)"
],
[
"format",
"يحط قيم في أماكن {}",
"\"{} is {age}\".format(\"Ali\", age=9)",
"'Ali is 9'"
],
[
"format_map",
"زي format بس بقاموس",
"\"{a}-{b}\".format_map({\"a\": 1, \"b\": 2})",
"'1-2'"
],
[
"index",
"زي find بس بيطلّع خطأ لو مش موجود",
"\"banana\".index(\"n\")",
"2"
],
[
"isalnum",
"حروف وأرقام بس؟",
"\"a1\".isalnum(), \"a 1\".isalnum()",
"(True, False)"
],
[
"isalpha",
"حروف بس؟",
"\"ab\".isalpha(), \"a1\".isalpha()",
"(True, False)"
],
[
"isascii",
"كله ASCII؟",
"\"abc\".isascii(), \"é\".isascii()",
"(True, False)"
],
[
"isdecimal",
"أرقام عشرية عادية بس؟",
"\"12\".isdecimal(), \"²\".isdecimal()",
"(True, False)"
],
[
"isdigit",
"أرقام، ومعاها زي ²؟",
"\"12\".isdigit(), \"²\".isdigit()",
"(True, True)"
],
[
"isidentifier",
"ينفع اسم متغير؟",
"\"my_var\".isidentifier(), \"2x\".isidentifier()",
"(True, False)"
],
[
"islower",
"حروفه صغيرة؟",
"\"abc\".islower()",
"True"
],
[
"isnumeric",
"أي حاجة رقمية، حتى ½؟",
"\"½\".isnumeric(), \"-5\".isnumeric()",
"(True, False)"
],
[
"isprintable",
"كله يتطبع؟",
"\"ab\".isprintable(), \"a\\n\".isprintable()",
"(True, False)"
],
[
"isspace",
"مسافات بس؟",
"\" \\t\".isspace()",
"True"
],
[
"istitle",
"كل كلمة أولها كبير؟",
"\"Hello World\".istitle()",
"True"
],
[
"isupper",
"حروفه كبيرة؟",
"\"ABC\".isupper()",
"True"
],
[
"join",
"يلزق قائمة نصوص بفاصل",
"\", \".join([\"a\", \"b\", \"c\"])",
"'a, b, c'"
],
[
"ljust",
"يكمّل من اليمين لحد الطول",
"\"ab\".ljust(5, \".\")",
"'ab...'"
],
[
"lower",
"كله صغير",
"\"NoUr\".lower()",
"'nour'"
],
[
"lstrip",
"يشيل من الشمال",
"\"  hi \".lstrip(), \"xxhi\".lstrip(\"x\")",
"('hi ', 'hi')"
],
[
"maketrans",
"يجهّز جدول استبدال لـ translate",
"str.maketrans(\"ab\", \"12\")",
"{97: 49, 98: 50}"
],
[
"partition",
"يقسم عند أول فاصل لـ3 أجزاء",
"\"a=b=c\".partition(\"=\")",
"('a', '=', 'b=c')"
],
[
"removeprefix",
"يشيل البداية لو موجودة",
"\"sub_nour\".removeprefix(\"sub_\")",
"'nour'"
],
[
"removesuffix",
"يشيل النهاية لو موجودة",
"\"map.txt\".removesuffix(\".txt\")",
"'map'"
],
[
"replace",
"يستبدل، والتالت أقصى عدد",
"\"banana\".replace(\"a\", \"o\", 2)",
"'bonona'"
],
[
"rfind",
"مكان آخر ظهور أو -1",
"\"banana\".rfind(\"a\")",
"5"
],
[
"rindex",
"زي rfind بس بيطلّع خطأ",
"\"banana\".rindex(\"n\")",
"4"
],
[
"rjust",
"يكمّل من الشمال لحد الطول",
"\"42\".rjust(5)",
"'   42'"
],
[
"rpartition",
"يقسم عند آخر فاصل",
"\"a/b/c\".rpartition(\"/\")",
"('a/b', '/', 'c')"
],
[
"rsplit",
"يقسم من اليمين",
"\"a.b.c\".rsplit(\".\", 1)",
"['a.b', 'c']"
],
[
"rstrip",
"يشيل من اليمين",
"\"hi\\n\".rstrip()",
"'hi'"
],
[
"split",
"يقسم لقائمة",
"\"a,b,c\".split(\",\"), \" a  b \".split()",
"(['a', 'b', 'c'], ['a', 'b'])"
],
[
"splitlines",
"يقسم عند السطور",
"\"one\\ntwo\".splitlines()",
"['one', 'two']"
],
[
"startswith",
"بيبدأ بكده؟",
"\"python\".startswith(\"py\")",
"True"
],
[
"strip",
"يشيل من الناحيتين",
"\"  hi  \".strip(), \"--hi--\".strip(\"-\")",
"('hi', 'hi')"
],
[
"swapcase",
"يقلب حالة الحروف",
"\"aBc\".swapcase()",
"'AbC'"
],
[
"title",
"أول حرف من كل كلمة كبير",
"\"deep sea\".title()",
"'Deep Sea'"
],
[
"translate",
"يستبدل حروف بجدول maketrans",
"\"cab\".translate(str.maketrans(\"ab\", \"12\"))",
"'c12'"
],
[
"upper",
"كله كبير",
"\"nour\".upper()",
"'NOUR'"
],
[
"zfill",
"أصفار على الشمال",
"\"7\".zfill(3), \"-7\".zfill(4)",
"('007', '-007')"
]
]
},
{
"id": "list",
"name": "القوائم",
"items": [
[
"append",
"يضيف عنصر في الآخر",
"a = [1]\na.append(2)\nprint(a)",
"[1, 2]"
],
[
"clear",
"يفضّي القائمة",
"a = [1, 2]\na.clear()\nprint(a)",
"[]"
],
[
"copy",
"نسخة سطحية",
"a = [1]\nb = a.copy()\nb.append(2)\nprint(a, b)",
"[1] [1, 2]"
],
[
"count",
"عدد مرات الظهور",
"[1, 2, 1].count(1)",
"2"
],
[
"extend",
"يضيف كل عناصر حاجة تانية",
"a = [1]\na.extend([2, 3])\nprint(a)",
"[1, 2, 3]"
],
[
"index",
"مكان أول ظهور، وبيطلّع خطأ لو مش موجود",
"[\"a\", \"b\"].index(\"b\")",
"1"
],
[
"insert",
"يضيف في مكان محدد",
"a = [1, 3]\na.insert(1, 2)\nprint(a)",
"[1, 2, 3]"
],
[
"pop",
"يشيل بالمكان ويرجّعه، والأصل آخر واحد",
"a = [1, 2, 3]\nprint(a.pop(), a.pop(0), a)",
"3 1 [2]"
],
[
"remove",
"يشيل أول ظهور للقيمة",
"a = [5, 6, 5]\na.remove(5)\nprint(a)",
"[6, 5]"
],
[
"reverse",
"يعكس القائمة نفسها ويرجّع None",
"a = [1, 2, 3]\na.reverse()\nprint(a)",
"[3, 2, 1]"
],
[
"sort",
"يرتّب القائمة نفسها ويرجّع None",
"a = [\"bb\", \"a\", \"ccc\"]\na.sort(key=len, reverse=True)\nprint(a)",
"['ccc', 'bb', 'a']"
],
[
"del",
"يمسح بالمكان أو بالقص",
"a = [1, 2, 3, 4]\ndel a[1:3]\nprint(a)",
"[1, 4]"
],
[
"deepcopy",
"نسخة كاملة حتى للقوائم اللي جوه",
"import copy\na = [[1]]\nb = copy.deepcopy(a)\nb[0].append(2)\nprint(a, b)",
"[[1]] [[1, 2]]"
]
]
},
{
"id": "tuple",
"name": "الـTuple",
"items": [
[
"count",
"عدد مرات الظهور",
"(1, 2, 2).count(2)",
"2"
],
[
"index",
"مكان أول ظهور",
"(\"a\", \"b\").index(\"b\")",
"1"
],
[
"(x,)",
"tuple بعنصر واحد محتاج فاصلة",
"type((5)).__name__, type((5,)).__name__",
"('int', 'tuple')"
],
[
"ثابتة",
"ماينفعش تتغيّر بعد ما تتعمل",
"t = (1, 2)\ntry:\n    t[0] = 9\nexcept TypeError as e:\n    print(e)",
"'tuple' object does not support item assignment"
],
[
"namedtuple",
"tuple بأسماء للحقول",
"from collections import namedtuple\nP = namedtuple(\"P\", \"x y\")\np = P(1, 2)\nprint(p.x, p)",
"1 P(x=1, y=2)"
]
]
},
{
"id": "set",
"name": "الـSet",
"items": [
[
"add",
"يضيف عنصر، والمكرر مش بيفرق",
"s = {1}\ns.add(1)\ns.add(2)\nprint(s)",
"{1, 2}"
],
[
"clear",
"يفضّي المجموعة",
"s = {1}\ns.clear()\nprint(s)",
"set()"
],
[
"copy",
"نسخة",
"s = {1}\nt = s.copy()\nt.add(2)\nprint(s, t)",
"{1} {1, 2}"
],
[
"difference",
"اللي في الأولى بس ( - )",
"{1, 2, 3}.difference({2}), {1, 2} - {2}",
"({1, 3}, {1})"
],
[
"difference_update",
"يشيل عناصر التانية من الأولى ( -= )",
"s = {1, 2, 3}\ns.difference_update({2})\nprint(s)",
"{1, 3}"
],
[
"discard",
"يشيل من غير خطأ لو مش موجود",
"s = {1}\ns.discard(9)\nprint(s)",
"{1}"
],
[
"intersection",
"المشترك ( & )",
"{1, 2}.intersection({2, 3})",
"{2}"
],
[
"intersection_update",
"يسيب المشترك بس ( &= )",
"s = {1, 2}\ns.intersection_update({2, 3})\nprint(s)",
"{2}"
],
[
"isdisjoint",
"مفيش حاجة مشتركة؟",
"{1}.isdisjoint({2})",
"True"
],
[
"issubset",
"كلها جوه التانية؟ ( <= )",
"{1}.issubset({1, 2})",
"True"
],
[
"issuperset",
"شايلة التانية كلها؟ ( >= )",
"{1, 2}.issuperset({1})",
"True"
],
[
"pop",
"يشيل أي عنصر ويرجّعه، من غير ترتيب مضمون",
"s = {7}\nprint(s.pop(), s)",
"7 set()"
],
[
"remove",
"يشيل، وبيطلّع KeyError لو مش موجود",
"s = {1, 2}\ns.remove(1)\nprint(s)",
"{2}"
],
[
"symmetric_difference",
"اللي في واحدة بس من الاتنين ( ^ )",
"{1, 2}.symmetric_difference({2, 3})",
"{1, 3}"
],
[
"symmetric_difference_update",
"نفس الفكرة ويعدّل الأولى ( ^= )",
"s = {1, 2}\ns.symmetric_difference_update({2, 3})\nprint(s)",
"{1, 3}"
],
[
"union",
"الكل من غير تكرار ( | )",
"{1}.union({2}, [3])",
"{1, 2, 3}"
],
[
"update",
"يضيف كل عناصر حاجة تانية ( |= )",
"s = {1}\ns.update([2, 3])\nprint(s)",
"{1, 2, 3}"
],
[
"frozenset",
"set ثابتة، تنفع مفتاح في قاموس",
"{frozenset({1, 2}): \"ok\"}[frozenset({2, 1})]",
"'ok'"
]
]
},
{
"id": "dict",
"name": "القواميس",
"items": [
[
"clear",
"يفضّي القاموس",
"d = {\"a\": 1}\nd.clear()\nprint(d)",
"{}"
],
[
"copy",
"نسخة سطحية",
"d = {\"a\": 1}\ne = d.copy()\ne[\"b\"] = 2\nprint(d, e)",
"{'a': 1} {'a': 1, 'b': 2}"
],
[
"fromkeys",
"قاموس من مفاتيح بنفس القيمة",
"dict.fromkeys([\"a\", \"b\"], 0)",
"{'a': 0, 'b': 0}"
],
[
"get",
"القيمة أو بديل من غير خطأ",
"{\"a\": 1}.get(\"a\"), {\"a\": 1}.get(\"z\", 0)",
"(1, 0)"
],
[
"items",
"المفاتيح مع القيم، مناسبة للـ for",
"for k, v in {\"a\": 1, \"b\": 2}.items():\n    print(k, v)",
"a 1\nb 2"
],
[
"keys",
"المفاتيح",
"list({\"a\": 1, \"b\": 2}.keys())",
"['a', 'b']"
],
[
"pop",
"يشيل مفتاح ويرجّع قيمته",
"d = {\"a\": 1}\nprint(d.pop(\"a\"), d.pop(\"z\", None), d)",
"1 None {}"
],
[
"popitem",
"يشيل آخر واحد اتضاف",
"d = {\"a\": 1, \"b\": 2}\nprint(d.popitem(), d)",
"('b', 2) {'a': 1}"
],
[
"setdefault",
"يرجّع القيمة، ويحط البديل لو مش موجود",
"d = {}\nd.setdefault(\"a\", []).append(1)\nprint(d)",
"{'a': [1]}"
],
[
"update",
"يضيف أو يعدّل من قاموس تاني",
"d = {\"a\": 1}\nd.update({\"a\": 5, \"b\": 2})\nprint(d)",
"{'a': 5, 'b': 2}"
],
[
"values",
"القيم",
"sum({\"a\": 1, \"b\": 2}.values())",
"3"
],
[
"|",
"يدمج اتنين، والتاني يكسب",
"{\"a\": 1} | {\"a\": 9, \"b\": 2}",
"{'a': 9, 'b': 2}"
],
[
"in",
"بيدوّر في المفاتيح مش القيم",
"\"a\" in {\"a\": 1}, 1 in {\"a\": 1}",
"(True, False)"
],
[
"dict comprehension",
"يبني قاموس في سطر",
"{n: n * n for n in range(3)}",
"{0: 0, 1: 1, 2: 4}"
],
[
"Counter",
"عدّاد جاهز",
"from collections import Counter\nprint(Counter(\"banana\").most_common(2))",
"[('a', 3), ('n', 2)]"
],
[
"defaultdict",
"قاموس بيعمل البديل لوحده",
"from collections import defaultdict\nd = defaultdict(list)\nd[\"a\"].append(1)\nprint(dict(d))",
"{'a': [1]}"
]
]
},
{
"id": "oop",
"name": "البرمجة الكائنية",
"items": [
[
"class / __init__",
"الكلاس قالب، و __init__ بتجهّز كل كائن",
"class Sub:\n    def __init__(self, name):\n        self.name = name\nprint(Sub(\"Nour\").name)",
"Nour"
],
[
"self",
"الكائن اللي بينادي الميثود",
"class Lamp:\n    on = False\n    def switch(self):\n        self.on = not self.on\na, b = Lamp(), Lamp()\na.switch()\nprint(a.on, b.on)",
"True False"
],
[
"class attribute",
"مشتركة بين كل الكائنات",
"class Sub:\n    made = 0\n    def __init__(self):\n        Sub.made += 1\nSub()\nSub()\nprint(Sub.made)",
"2"
],
[
"Inheritance",
"كلاس ياخد كل حاجة من الأب",
"class A:\n    def hi(self):\n        return \"hi\"\nclass B(A):\n    pass\nprint(B().hi())",
"hi"
],
[
"super()",
"ينادي نسخة الأب",
"class A:\n    def hi(self):\n        return \"hi\"\nclass B(A):\n    def hi(self):\n        return super().hi() + \"!\"\nprint(B().hi())",
"hi!"
],
[
"Polymorphism",
"نفس النداء وكل نوع يرد بطريقته",
"class Cat:\n    def talk(self):\n        return \"meow\"\nclass Dog:\n    def talk(self):\n        return \"woof\"\nprint([a.talk() for a in (Cat(), Dog())])",
"['meow', 'woof']"
],
[
"Encapsulation",
"_ يعني داخلي، و __ بيغيّر الاسم",
"class Safe:\n    def __init__(self):\n        self.__pin = 7\ns = Safe()\nprint(hasattr(s, \"__pin\"), s._Safe__pin)",
"False 7"
],
[
"@property",
"ميثود بتتقري كأنها قيمة",
"class Box:\n    def __init__(self, w):\n        self.w = w\n    @property\n    def area(self):\n        return self.w ** 2\nprint(Box(4).area)",
"16"
],
[
"@classmethod",
"بتاخد الكلاس، وبتنفع طريقة تانية للإنشاء",
"class P:\n    def __init__(self, x):\n        self.x = x\n    @classmethod\n    def zero(cls):\n        return cls(0)\nprint(P.zero().x)",
"0"
],
[
"@staticmethod",
"دالة عادية مكانها جوه الكلاس",
"class M:\n    @staticmethod\n    def double(n):\n        return n * 2\nprint(M.double(4))",
"8"
],
[
"ABC",
"كلاس مجرّد يجبر الأبناء على ميثود",
"from abc import ABC, abstractmethod\nclass Shape(ABC):\n    @abstractmethod\n    def area(self): ...\ntry:\n    Shape()\nexcept TypeError:\n    print(\"abstract\")",
"abstract"
],
[
"@dataclass",
"يكتب __init__ و __repr__ و __eq__ بدالك",
"from dataclasses import dataclass\n@dataclass\nclass Point:\n    x: int\n    y: int = 0\nprint(Point(1), Point(1) == Point(1, 0))",
"Point(x=1, y=0) True"
],
[
"__str__ / __repr__",
"شكل الكائن لما يتطبع",
"class A:\n    def __str__(self):\n        return \"for people\"\n    def __repr__(self):\n        return \"A()\"\nprint(A(), [A()])",
"for people [A()]"
],
[
"__eq__ / __lt__",
"المقارنة والترتيب",
"class V:\n    def __init__(self, n):\n        self.n = n\n    def __eq__(self, o):\n        return self.n == o.n\n    def __lt__(self, o):\n        return self.n < o.n\nprint(V(1) == V(1), min(V(3), V(2)).n)",
"True 2"
],
[
"__add__ / __len__",
"العلامات والدوال الجاهزة مع كائناتك",
"class Bag:\n    def __init__(self, *i):\n        self.i = i\n    def __len__(self):\n        return len(self.i)\n    def __add__(self, o):\n        return Bag(*self.i, *o.i)\nprint(len(Bag(1) + Bag(2, 3)))",
"3"
],
[
"__iter__ / __getitem__",
"الكائن يشتغل مع for و []",
"class Crew:\n    names = [\"Ali\", \"Mai\"]\n    def __iter__(self):\n        return iter(self.names)\n    def __getitem__(self, i):\n        return self.names[i]\nprint(list(Crew()), Crew()[0])",
"['Ali', 'Mai'] Ali"
],
[
"__call__",
"الكائن يتنادى زي الدالة",
"class Add:\n    def __init__(self, n):\n        self.n = n\n    def __call__(self, x):\n        return x + self.n\nprint(Add(5)(1))",
"6"
],
[
"__enter__ / __exit__",
"الكائن يشتغل مع with",
"class Door:\n    def __enter__(self):\n        print(\"open\")\n    def __exit__(self, *e):\n        print(\"close\")\nwith Door():\n    print(\"inside\")",
"open\ninside\nclose"
],
[
"Exception",
"خطأ خاص بيك",
"class LowAir(Exception):\n    pass\ntry:\n    raise LowAir(\"5%\")\nexcept LowAir as e:\n    print(type(e).__name__, e)",
"LowAir 5%"
],
[
"Composition",
"كائن جواه كائن تاني، بدل الوراثة",
"class Engine:\n    power = 90\nclass Sub:\n    def __init__(self):\n        self.engine = Engine()\nprint(Sub().engine.power)",
"90"
]
]
}
],
"harness": "# بيشغّل كود اللاعب على الاختبارات، ويوقف أي تكرار مالوش آخر، ويسجّل الخطوات للعرض البطيء.\nimport ast, contextlib, io, json, sys, traceback\n\nLIMIT = 1_000_000\n\nclass TooLong(BaseException):\n    pass\n\ndef raises(fn):\n    try:\n        fn()\n    except Exception as e:\n        return type(e).__name__\n    return 'no error'\n\ndef _no_input(*a):\n    raise RuntimeError('input() is off here; use the function parameters')\n\ndef _short(v):\n    try:\n        s = repr(v)\n    except Exception:\n        s = '<' + type(v).__name__ + '>'\n    return s if len(s) <= 120 else s[:117] + '...'\n\ndef _go(source, test, steps):\n    \"\"\"ينفّذ الكود وبعده الاختبار، ويرجّع قيمة آخر سطر في الاختبار\"\"\"\n    count = 0\n    ns = {'__name__': 'player', 'raises': raises, 'input': _no_input}\n    def trace(frame, event, arg):\n        nonlocal count\n        if frame.f_code.co_filename != '<you>':\n            return None\n        count += 1\n        if count > LIMIT:\n            raise TooLong\n        if steps is not None and len(steps) < 400 and event in ('line', 'return') and frame.f_code.co_name != '<module>':\n            seen = {k: _short(v) for k, v in frame.f_locals.items() if not k.startswith(('.', '__'))}\n            steps.append({'line': frame.f_lineno, 'fn': frame.f_code.co_name, 'vars': seen, **({'ret': _short(arg)} if event == 'return' else {})})\n        return trace\n    tree = ast.parse(source, '<you>')\n    for n in ast.walk(tree):  # except من غير نوع بيمسك إيقاف التكرار كمان، والصفحة تهنّج\n        if isinstance(n, ast.ExceptHandler) and (n.type is None or getattr(n.type, 'id', '') == 'BaseException'):\n            n.type = ast.copy_location(ast.Name('Exception', ast.Load()), n)\n    code = compile(tree, '<you>', 'exec')\n    value = None\n    sys.settrace(trace)\n    try:\n        exec(code, ns)\n        if test:\n            tree = ast.parse(test)\n            last = tree.body.pop() if isinstance(tree.body[-1], ast.Expr) else None\n            exec(compile(tree, '<test>', 'exec'), ns)\n            if last:\n                value = eval(compile(ast.Expression(last.value), '<test>', 'eval'), ns)\n    finally:\n        sys.settrace(None)\n    return value\n\ndef _error(e):\n    if isinstance(e, TooLong):\n        return {'type': 'TooLong', 'msg': '', 'line': 0}\n    line = e.lineno if isinstance(e, SyntaxError) and e.filename == '<you>' else 0\n    for f in traceback.extract_tb(e.__traceback__):\n        if f.filename == '<you>':\n            line = f.lineno\n    return {'type': type(e).__name__, 'msg': str(e.msg if isinstance(e, SyntaxError) else e)[:300], 'line': line or 0}\n\ndef _attempt(source, test, steps=None):\n    buf, value, err = io.StringIO(), None, None\n    with contextlib.redirect_stdout(buf):\n        try:\n            value = _go(source, test, steps)\n        except (Exception, TooLong, SystemExit, KeyboardInterrupt) as e:\n            err = _error(e)\n    out = buf.getvalue()\n    return value, err, out if len(out) < 4000 else out[:4000] + '\\n...'\n\ndef run_tests(source, tests):\n    results = []\n    for test, want in json.loads(tests):\n        value, err, out = _attempt(source, test)\n        ok = False\n        if not err and want is not None:\n            expected = ast.literal_eval(want)\n            try:\n                ok = type(value) is type(expected) and bool(value == expected)\n            except Exception:\n                ok = False\n        results.append({'ok': ok, 'got': None if err else repr(value)[:400], 'err': err, 'out': out})\n        if err and err['type'] in ('TooLong', 'SyntaxError', 'IndentationError', 'TabError'):\n            break\n    return json.dumps(results)\n\ndef run_steps(source, test):\n    steps = []\n    value, err, out = _attempt(source, test, steps)\n    return json.dumps({'steps': steps, 'err': err, 'got': None if err else _short(value), 'out': out})\n\ndef run_free(source):\n    try:\n        tree = ast.parse(source)\n        if tree.body and isinstance(tree.body[-1], ast.Expr):\n            lines = source.split('\\n'); n = tree.body[-1].lineno - 1\n            head, tail = '\\n'.join(lines[:n]), '\\n'.join(lines[n:])\n            if tree.body[-1].col_offset == 0:\n                value, err, out = _attempt(head, tail)\n                return json.dumps({'out': out + ('' if err or value is None else repr(value) + '\\n'), 'err': err})\n    except SyntaxError:\n        pass\n    _, err, out = _attempt(source, '')\n    return json.dumps({'out': out, 'err': err})\n\ndef methods_used(source):\n    try:\n        tree = ast.parse(source)\n    except SyntaxError:\n        return '[]'\n    names = {n.attr for n in ast.walk(tree) if isinstance(n, ast.Attribute)} | {n.id for n in ast.walk(tree) if isinstance(n, ast.Name)}\n    return json.dumps(sorted(names))\n"
};
