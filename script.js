(function(){
  let lang = 'ar';

  const UI = {
    ar:{ logo:"Deutsch — أساسيات", heroTitle:"تعلم أساسيات اللغة الألمانية 🇩🇪", heroSub:"من منهج الثانوية العامة المصرية وزيادة: أبجدية، أرقام لحد مية، تحيات، مفردات موسعة، وقواعد ثلاث سنين!",
      tabs:["🔤 الأبجدية","🔢 الأرقام","👋 تحيات ومواقف","🎨 مفردات","📚 القواعد","🧠 اختبار"],
      scoreLabel:"النقاط", footer:"اضغط على البطاقات عشان تقلبها، وجرّب الاختبار في الآخر عشان تراجع نفسك 🇩🇪",
      tap:"اضغط", tapTranslate:"اضغط لترجمة",
      abcTitle:"🔤 الأبجدية الألمانية", abcNote:"الألمانية بتستخدم نفس الحروف اللاتينية تقريبًا، بس فيه 4 حروف إضافية مهمة:",
      abcTip:"نصيحة نطق", abcTipBody:"لما تشوف حرفين كده: ä ö ü، فاكرهم باسم Umlaut، وبيغيروا معنى الكلمة تمامًا زي schön (جميل) غير schon (بالفعل).",
      numbersTitle:"🔢 الأرقام من 0 إلى 100", numbersNote:"الأرقام المركبة بتتكوّن من الآحاد + und + العشرات، زي einundzwanzig = 21.",
      greetTitle:"👋 تحيات ومواقف يومية",
      vocabTitle:"🎨 مفردات موسعة",
      catColors:"الألوان", catDays:"أيام الأسبوع", catFamily:"العائلة", catFood:"الأكل والشرب", catAnimals:"الحيوانات", catBody:"أجزاء الجسم", catWeather:"الطقس", catSchool:"أدوات المدرسة", catTime:"كلمات الوقت",
      gramTitle:"📚 القواعد حسب سنوات الثانوي",
      y1:"الصف الأول", y2:"الصف الثاني", y3:"الصف الثالث",
      quizTitle:"🧠 اختبر نفسك", quizQ:"سؤال", quizOf:"من", next:"التالي ◀", finished:"خلصت الاختبار!", scoreOutOf:"حصلت على", of2:"من", tryAgain:"جرّب تاني" },
    en:{ logo:"Deutsch Basics", heroTitle:"Learn German Basics 🇩🇪", heroSub:"Based on the Egyptian secondary-school curriculum and more: alphabet, numbers to 100, greetings, expanded vocabulary, and 3 years of grammar!",
      tabs:["🔤 Alphabet","🔢 Numbers","👋 Greetings & Situations","🎨 Vocabulary","📚 Grammar","🧠 Quiz"],
      scoreLabel:"Score", footer:"Tap the cards to flip them, then try the quiz to test yourself 🇩🇪",
      tap:"Tap", tapTranslate:"Tap to translate",
      abcTitle:"🔤 The German Alphabet", abcNote:"German uses almost the same Latin letters, plus 4 special extra ones:",
      abcTip:"Pronunciation tip", abcTipBody:"When you see ä ö ü, call them Umlauts — they completely change a word's meaning, like schön (beautiful) vs schon (already).",
      numbersTitle:"🔢 Numbers from 0 to 100", numbersNote:"Compound numbers are built as unit + und + ten, like einundzwanzig = 21.",
      greetTitle:"👋 Everyday Greetings & Situations",
      vocabTitle:"🎨 Expanded Vocabulary",
      catColors:"Colors", catDays:"Days of the Week", catFamily:"Family", catFood:"Food & Drink", catAnimals:"Animals", catBody:"Body Parts", catWeather:"Weather", catSchool:"School Items", catTime:"Time Words",
      gramTitle:"📚 Grammar by Secondary-School Year",
      y1:"1st Year", y2:"2nd Year", y3:"3rd Year",
      quizTitle:"🧠 Test Yourself", quizQ:"Question", quizOf:"of", next:"Next ▶", finished:"Quiz complete!", scoreOutOf:"You scored", of2:"out of", tryAgain:"Try again" }
  };

  const abcLetters = [["ä",{ar:"مثل a+e، بتتنطق قريبة من 'إيه'",en:"like a+e, pronounced close to 'eh'"}],
    ["ö",{ar:"مزيج بين o و e",en:"a blend of o and e"}],
    ["ü",{ar:"مزيج بين u و i",en:"a blend of u and i"}],
    ["ß",{ar:"بتتنطق زي ss (s مشددة)",en:"pronounced like a sharp ss"}]];

  // ---- Numbers 0-100, generated ----
  const u = ["null","eins","zwei","drei","vier","fünf","sechs","sieben","acht","neun"];
  const teen = ["zehn","elf","zwölf","dreizehn","vierzehn","fünfzehn","sechzehn","siebzehn","achtzehn","neunzehn"];
  const tens = ["","","zwanzig","dreißig","vierzig","fünfzig","sechzig","siebzig","achtzig","neunzig"];
  function germanNumber(n){
    if(n===0) return "null";
    if(n===100) return "hundert";
    if(n<10) return u[n];
    if(n<20) return teen[n-10];
    const t = Math.floor(n/10), r = n%10;
    if(r===0) return tens[t];
    const unit = r===1 ? "ein" : u[r];
    return unit + "und" + tens[t];
  }

  const greetings = [
    ["Hallo",{ar:"أهلاً / مرحبًا",en:"Hello / Hi"}],
    ["Guten Morgen",{ar:"صباح الخير",en:"Good morning"}],
    ["Guten Tag",{ar:"نهارك سعيد",en:"Good day"}],
    ["Guten Abend",{ar:"مساء الخير",en:"Good evening"}],
    ["Gute Nacht",{ar:"تصبح على خير",en:"Good night"}],
    ["Auf Wiedersehen",{ar:"مع السلامة",en:"Goodbye"}],
    ["Tschüss",{ar:"باي (غير رسمي)",en:"Bye (informal)"}],
    ["Bis später",{ar:"أشوفك بعدين",en:"See you later"}],
    ["Danke",{ar:"شكرًا",en:"Thank you"}],
    ["Bitte",{ar:"من فضلك / عفوًا",en:"Please / You're welcome"}],
    ["Entschuldigung",{ar:"آسف / لو سمحت",en:"Sorry / Excuse me"}],
    ["Wie geht's؟",{ar:"عامل إيه؟",en:"How are you?"}],
    ["Mir geht's gut",{ar:"أنا كويس",en:"I'm doing well"}],
    ["Wie heißt du؟",{ar:"اسمك إيه؟",en:"What's your name?"}],
    ["Ich heiße...",{ar:"اسمي...",en:"My name is..."}],
    ["Woher kommst du؟",{ar:"إنت منين؟",en:"Where are you from?"}],
    ["Ich komme aus Ägypten",{ar:"أنا من مصر",en:"I'm from Egypt"}],
    ["Wie alt bist du؟",{ar:"عندك كام سنة؟",en:"How old are you?"}],
    ["Viel Glück",{ar:"بالتوفيق",en:"Good luck"}],
    ["Alles klar",{ar:"تمام",en:"All clear / okay"}]
  ];

  const colors = [["rot","#e74c3c",{ar:"أحمر",en:"red"}],["blau","#4d96ff",{ar:"أزرق",en:"blue"}],["grün","#2ecc71",{ar:"أخضر",en:"green"}],["gelb","#ffd93d",{ar:"أصفر",en:"yellow"}],["schwarz","#2b2240",{ar:"أسود",en:"black"}],["weiß","#eeeeee",{ar:"أبيض",en:"white"}],["orange","#ff8c42",{ar:"برتقالي",en:"orange"}],["lila","#8b5cf6",{ar:"بنفسجي",en:"purple"}]];
  const days = [["Montag",{ar:"الاثنين",en:"Monday"}],["Dienstag",{ar:"الثلاثاء",en:"Tuesday"}],["Mittwoch",{ar:"الأربعاء",en:"Wednesday"}],["Donnerstag",{ar:"الخميس",en:"Thursday"}],["Freitag",{ar:"الجمعة",en:"Friday"}],["Samstag",{ar:"السبت",en:"Saturday"}],["Sonntag",{ar:"الأحد",en:"Sunday"}]];
  const family = [["Vater",{ar:"أب",en:"father"}],["Mutter",{ar:"أم",en:"mother"}],["Bruder",{ar:"أخ",en:"brother"}],["Schwester",{ar:"أخت",en:"sister"}],["Sohn",{ar:"ابن",en:"son"}],["Tochter",{ar:"ابنة",en:"daughter"}],["Großvater",{ar:"جد",en:"grandfather"}],["Großmutter",{ar:"جدة",en:"grandmother"}]];
  const food = [["Brot",{ar:"خبز",en:"bread"}],["Wasser",{ar:"مياه",en:"water"}],["Milch",{ar:"لبن",en:"milk"}],["Apfel",{ar:"تفاحة",en:"apple"}],["Fisch",{ar:"سمك",en:"fish"}],["Fleisch",{ar:"لحمة",en:"meat"}],["Reis",{ar:"أرز",en:"rice"}],["Ei",{ar:"بيضة",en:"egg"}]];
  const animals = [["Hund",{ar:"كلب",en:"dog"}],["Katze",{ar:"قطة",en:"cat"}],["Pferd",{ar:"حصان",en:"horse"}],["Vogel",{ar:"عصفور",en:"bird"}],["Löwe",{ar:"أسد",en:"lion"}],["Elefant",{ar:"فيل",en:"elephant"}],["Hase",{ar:"أرنب",en:"rabbit"}]];
  const body = [["Kopf",{ar:"رأس",en:"head"}],["Hand",{ar:"يد",en:"hand"}],["Fuß",{ar:"قدم",en:"foot"}],["Auge",{ar:"عين",en:"eye"}],["Ohr",{ar:"أذن",en:"ear"}],["Mund",{ar:"فم",en:"mouth"}],["Nase",{ar:"أنف",en:"nose"}],["Herz",{ar:"قلب",en:"heart"}]];
  const weather = [["Sonne",{ar:"شمس",en:"sun"}],["Regen",{ar:"مطر",en:"rain"}],["Schnee",{ar:"ثلج",en:"snow"}],["Wind",{ar:"رياح",en:"wind"}],["warm",{ar:"دافئ",en:"warm"}],["kalt",{ar:"بارد",en:"cold"}]];
  const school = [["Buch",{ar:"كتاب",en:"book"}],["Stift",{ar:"قلم",en:"pen"}],["Tafel",{ar:"سبورة",en:"board"}],["Lehrer",{ar:"مدرس",en:"teacher (m)"}],["Lehrerin",{ar:"مدرسة",en:"teacher (f)"}],["Schule",{ar:"مدرسة",en:"school"}],["Klasse",{ar:"فصل",en:"class"}],["Tasche",{ar:"شنطة",en:"bag"}]];
  const timeWords = [["heute",{ar:"النهاردة",en:"today"}],["morgen",{ar:"بكرة",en:"tomorrow"}],["gestern",{ar:"امبارح",en:"yesterday"}],["Woche",{ar:"أسبوع",en:"week"}],["Monat",{ar:"شهر",en:"month"}],["Jahr",{ar:"سنة",en:"year"}]];

  const vocabCats = [["catColors",colors,true],["catDays",days,false],["catFamily",family,false],["catFood",food,false],["catAnimals",animals,false],["catBody",body,false],["catWeather",weather,false],["catSchool",school,false],["catTime",timeWords,false]];

  const seinConj = [["ich","bin","habe"],["du","bist","hast"],["er/sie/es","ist","hat"],["wir","sind","haben"],["ihr","seid","habt"],["sie/Sie","sind","haben"]];
  const modalConj = [["ich","kann","muss","will"],["du","kannst","musst","willst"],["er/sie/es","kann","muss","will"],["wir","können","müssen","wollen"],["ihr","könnt","müsst","wollt"],["sie/Sie","können","müssen","wollen"]];

  const grammar = {
    y1: [
      {title:{ar:"الضمائر الشخصية (Personalpronomen)",en:"Personal Pronouns (Personalpronomen)"},
       body:{ar:"ich = أنا | du = أنت | er/sie/es = هو/هي/هو(محايد) | wir = نحن | ihr = أنتم | sie/Sie = هم / حضرتك",
             en:"ich = I | du = you | er/sie/es = he/she/it | wir = we | ihr = you (pl.) | sie/Sie = they / you (formal)"}},
      {title:{ar:"أدوات التعريف والتنكير",en:"Definite & Indefinite Articles"},
       body:{ar:"der (مذكر) die (مؤنث) das (محايد) — وفي صيغة النكرة: ein (مذكر/محايد) eine (مؤنث). مثال: der Mann، die Frau، das Kind، ein Buch، eine Tasche.",
             en:"der (masculine), die (feminine), das (neuter). Indefinite: ein (masc./neut.), eine (fem.). Example: der Mann, die Frau, das Kind, ein Buch, eine Tasche."}},
      {title:{ar:"تصريف sein و haben", en:"Conjugating sein & haben"}, table:true},
      {title:{ar:"أدوات الاستفهام (W-Fragen)",en:"Question Words (W-Fragen)"},
       body:{ar:"was = ايه | wer = مين | wo = فين | wann = امتى | wie = ازاي | warum = ليه",
             en:"was = what | wer = who | wo = where | wann = when | wie = how | warum = why"}},
      {title:{ar:"ترتيب الجملة البسيط",en:"Basic Word Order"},
       body:{ar:"الفاعل + الفعل + الباقي. مثال: Ich lerne Deutsch = أنا بتعلم ألماني.",
             en:"Subject + verb + rest. Example: Ich lerne Deutsch = I am learning German."}}
    ],
    y2: [
      {title:{ar:"حالة النصب Akkusativ",en:"The Accusative Case (Akkusativ)"},
       body:{ar:"في حالة المفعول به، أداة المذكر بس بتتغير من der لـ den (والباقي زي ما هو). مثال: Ich sehe den Mann (أنا بشوف الراجل).",
             en:"In the accusative case only the masculine article changes, from der to den. Example: Ich sehe den Mann (I see the man)."}},
      {title:{ar:"حروف الجر مع Akkusativ",en:"Prepositions with Accusative"},
       body:{ar:"فيه حروف جر بتاخد حالة النصب دايمًا: für (علشان)، durch (من خلال)، ohne (من غير)، gegen (ضد)، um (حوالين).",
             en:"Some prepositions always take the accusative: für (for), durch (through), ohne (without), gegen (against), um (around)."}},
      {title:{ar:"الأفعال المنفصلة (trennbare Verben)",en:"Separable Verbs (trennbare Verben)"},
       body:{ar:"البادئة بتنفصل عن الفعل وتروح آخر الجملة. مثال: aufstehen → Ich stehe um 7 Uhr auf (أنا بصحى الساعة 7).",
             en:"The prefix separates from the verb and goes to the end of the sentence. Example: aufstehen → Ich stehe um 7 Uhr auf (I get up at 7)."}},
      {title:{ar:"نهايات الصفة البسيطة",en:"Simple Adjective Endings"},
       body:{ar:"مقدمة بسيطة: الصفة بعد أداة التعريف بتاخد نهاية زي حالة الاسم، مثال: der große Mann (الراجل الطويل).",
             en:"A brief intro: an adjective after a definite article takes an ending matching the noun's case, e.g. der große Mann (the tall man)."}}
    ],
    y3: [
      {title:{ar:"حالة الجر Dativ",en:"The Dative Case (Dativ)"},
       body:{ar:"der ← dem | die ← der | das ← dem | الجمع ← den (وبتضاف n للاسم لو مش بينتهي بـn). مثال: Ich helfe dem Mann (بساعد الراجل).",
             en:"der → dem | die → der | das → dem | plural → den (add -n to the noun if it doesn't end in n). Example: Ich helfe dem Mann (I help the man)."}},
      {title:{ar:"حروف الجر مع Dativ",en:"Prepositions with Dative"},
       body:{ar:"حروف بتاخد Dativ دايمًا: mit (مع)، nach (بعد)، bei (عند)، seit (منذ)، von (من)، zu (إلى)، aus (من).",
             en:"Always-dative prepositions: mit (with), nach (after), bei (at), seit (since), von (from), zu (to), aus (from/out of)."}},
      {title:{ar:"الأفعال الشكلية (Modalverben)",en:"Modal Verbs (Modalverben)"}, table:true},
      {title:{ar:"الماضي التام Perfekt",en:"The Present Perfect (Perfekt)"},
       body:{ar:"بيتكوّن من haben أو sein + Partizip II آخر الجملة. مثال: Ich habe gelernt (أنا ذاكرت)، Ich bin gegangen (أنا رحت) — أفعال الحركة غالبًا بتاخد sein.",
             en:"Formed with haben or sein + Partizip II at the end of the sentence. Example: Ich habe gelernt (I studied), Ich bin gegangen (I went) — motion verbs usually take sein."}},
      {title:{ar:"الضمائر الملكية (Possessivpronomen)",en:"Possessive Pronouns (Possessivpronomen)"},
       body:{ar:"mein (بتاعي) dein (بتاعك) sein (بتاعه) ihr (بتاعها) unser (بتاعنا) euer (بتاعكم) ihr/Ihr (بتاعهم/حضرتك)، وبتتصرف زي ein حسب جنس وحالة الاسم.",
             en:"mein (my) dein (your) sein (his) ihr (her) unser (our) euer (your pl.) ihr/Ihr (their/your formal) — they inflect like ein according to the noun's gender and case."}}
    ]
  };

  const quizData = [
    {q:{ar:"ايه معنى كلمة Danke؟",en:"What does Danke mean?"}, opts:[{ar:"مع السلامة",en:"Goodbye"},{ar:"شكرًا",en:"Thank you"},{ar:"صباح الخير",en:"Good morning"},{ar:"نعم",en:"Yes"}], correct:1},
    {q:{ar:"رقم einundzwanzig يعني كام؟",en:"What number is einundzwanzig?"}, opts:["12","21","31","41"], correct:1},
    {q:{ar:"أداة التعريف لكلمة Buch (الكتاب) هي؟",en:"What article goes with Buch (book)?"}, opts:["der","die","das","den"], correct:2},
    {q:{ar:"في حالة Akkusativ، der بتتحول لـ؟",en:"In the Akkusativ case, der becomes?"}, opts:["dem","den","der","des"], correct:1},
    {q:{ar:"أي حرف جر بياخد Dativ دايمًا؟",en:"Which preposition always takes the Dativ?"}, opts:["für","mit","ohne","durch"], correct:1},
    {q:{ar:"Ich habe gelernt زمنها؟",en:"Ich habe gelernt is which tense?"}, opts:[{ar:"مضارع",en:"Present"},{ar:"ماضٍ تام",en:"Perfekt"},{ar:"مستقبل",en:"Future"},{ar:"أمر",en:"Imperative"}], correct:1},
    {q:{ar:"تصريف können مع ich؟",en:"The conjugation of können with ich?"}, opts:["kannst","kann","könnt","können"], correct:1},
    {q:{ar:"كلمة blau تعني؟",en:"blau means?"}, opts:[{ar:"أحمر",en:"red"},{ar:"أزرق",en:"blue"},{ar:"أخضر",en:"green"},{ar:"أصفر",en:"yellow"}], correct:1},
    {q:{ar:"Vater تعني؟",en:"Vater means?"}, opts:[{ar:"أم",en:"mother"},{ar:"أب",en:"father"},{ar:"أخ",en:"brother"},{ar:"ابن",en:"son"}], correct:1},
    {q:{ar:"فعل aufstehen مثال على؟",en:"The verb aufstehen is an example of?"}, opts:[{ar:"فعل منفصل",en:"Separable verb"},{ar:"فعل شكلي",en:"Modal verb"},{ar:"فعل ماضٍ",en:"Past verb"},{ar:"ضمير",en:"Pronoun"}], correct:0}
  ];

  let score = 0;
  function t(key){ return UI[lang][key]; }
  function L(obj){ return typeof obj === 'string' ? obj : obj[lang]; }
  function addScore(n){ score += n; document.getElementById('scoreDisplay').textContent = score; }

  function flipCard(front, small, backHtml){
    return '<div class="flip-card" onclick="this.classList.toggle(&quot;flipped&quot;)"><div class="flip-inner"><div class="face front"><b>'+front+'</b><small>'+small+'</small></div><div class="face back">'+backHtml+'</div></div></div>';
  }

  const tabIds = ['abc','numbers','greetings','vocab','grammar','quiz'];
  const tabsEl = document.getElementById('tabs');
  const panelsEl = document.getElementById('panels');
  let activeTab = 'abc';
  let activeGramYear = 'y1';
  let activeVocabCat = 0;

  function renderAll(){
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.classList.toggle('en', lang === 'en');
    document.getElementById('btnAr').classList.toggle('active', lang==='ar');
    document.getElementById('btnEn').classList.toggle('active', lang==='en');
    document.getElementById('logoText').textContent = t('logo');
    document.getElementById('heroTitle').textContent = t('heroTitle');
    document.getElementById('heroSub').textContent = t('heroSub');
    document.getElementById('scoreLabel').textContent = t('scoreLabel');
    document.getElementById('footerText').textContent = t('footer');

    tabsEl.innerHTML = '';
    tabIds.forEach((id,i)=>{
      const b = document.createElement('button');
      b.className = 'tab' + (id===activeTab?' active':'');
      b.textContent = t('tabs')[i];
      b.onclick = ()=>{ activeTab = id; renderAll(); };
      tabsEl.appendChild(b);
    });

    panelsEl.innerHTML = '';

    const pAbc = document.createElement('section'); pAbc.className='panel'+(activeTab==='abc'?' active':'');
    pAbc.innerHTML = '<div class="pastel-bar"></div><h2 class="section-title">'+t('abcTitle')+'</h2><p style="color:var(--muted); margin-bottom:18px;">'+t('abcNote')+'</p><div class="grid">'+abcLetters.map(function(l){return '<div class="letter-card"><b>'+l[0]+'</b><small>'+L(l[1])+'</small></div>';}).join('')+'</div><div class="rule-box" style="margin-top:22px;"><h3>'+t('abcTip')+'</h3><p>'+t('abcTipBody')+'</p></div>';
    panelsEl.appendChild(pAbc);

    const pNum = document.createElement('section'); pNum.className='panel'+(activeTab==='numbers'?' active':'');
    let numChips = '';
    for(let n=0;n<=100;n++){ numChips += '<div class="num-chip"><b>'+n+'</b><span>'+germanNumber(n)+'</span></div>'; }
    pNum.innerHTML = '<div class="pastel-bar"></div><h2 class="section-title">'+t('numbersTitle')+'</h2><p style="color:var(--muted); margin-bottom:18px;">'+t('numbersNote')+'</p><div class="num-grid">'+numChips+'</div>';
    panelsEl.appendChild(pNum);

    const pGreet = document.createElement('section'); pGreet.className='panel'+(activeTab==='greetings'?' active':'');
    pGreet.innerHTML = '<div class="pastel-bar"></div><h2 class="section-title">'+t('greetTitle')+'</h2><div class="grid">'+greetings.map(function(w){return flipCard(w[0], t('tapTranslate'), '<b>'+L(w[1])+'</b>');}).join('')+'</div>';
    panelsEl.appendChild(pGreet);

    const pVocab = document.createElement('section'); pVocab.className='panel'+(activeTab==='vocab'?' active':'');
    let vocabHtml = '<div class="pastel-bar"></div><h2 class="section-title">'+t('vocabTitle')+'</h2><div class="subtabs">';
    vocabCats.forEach(function(c,i){ vocabHtml += '<button class="subtab'+(i===activeVocabCat?' active':'')+'" data-vi="'+i+'">'+t(c[0])+'</button>'; });
    vocabHtml += '</div><div class="grid">';
    const curCat = vocabCats[activeVocabCat];
    curCat[1].forEach(function(item){
      if(curCat[2]){ vocabHtml += '<div class="letter-card"><div class="swatch" style="background:'+item[1]+';"></div><b style="font-size:1.05rem;">'+item[0]+'</b><small>'+L(item[2])+'</small></div>'; }
      else { vocabHtml += flipCard(item[0], t('tap'), '<b>'+L(item[1])+'</b>'); }
    });
    vocabHtml += '</div>';
    pVocab.innerHTML = vocabHtml;
    panelsEl.appendChild(pVocab);
    pVocab.querySelectorAll('.subtab').forEach(function(btn){
      btn.onclick = function(){ activeVocabCat = parseInt(btn.dataset.vi); renderAll(); };
    });

    const pGram = document.createElement('section'); pGram.className='panel'+(activeTab==='grammar'?' active':'');
    let gramHtml = '<div class="pastel-bar"></div><h2 class="section-title">'+t('gramTitle')+'</h2><div class="subtabs">'
      +'<button class="subtab'+(activeGramYear==='y1'?' active':'')+'" data-gy="y1">'+t('y1')+'</button>'
      +'<button class="subtab'+(activeGramYear==='y2'?' active':'')+'" data-gy="y2">'+t('y2')+'</button>'
      +'<button class="subtab'+(activeGramYear==='y3'?' active':'')+'" data-gy="y3">'+t('y3')+'</button></div>';
    grammar[activeGramYear].forEach(function(topic){
      gramHtml += '<div class="rule-box"><h3>'+L(topic.title)+'</h3>';
      if(topic.table && activeGramYear==='y1'){
        gramHtml += '<table class="conj"><tr><th></th><th>sein</th><th>haben</th></tr>'+seinConj.map(function(r){return '<tr><td>'+r[0]+'</td><td><b>'+r[1]+'</b></td><td><b>'+r[2]+'</b></td></tr>';}).join('')+'</table>';
      } else if(topic.table && activeGramYear==='y3'){
        gramHtml += '<table class="conj"><tr><th></th><th>können</th><th>müssen</th><th>wollen</th></tr>'+modalConj.map(function(r){return '<tr><td>'+r[0]+'</td><td><b>'+r[1]+'</b></td><td><b>'+r[2]+'</b></td><td><b>'+r[3]+'</b></td></tr>';}).join('')+'</table>';
      } else { gramHtml += '<p>'+L(topic.body)+'</p>'; }
      gramHtml += '</div>';
    });
    pGram.innerHTML = gramHtml;
    panelsEl.appendChild(pGram);
    pGram.querySelectorAll('.subtab').forEach(function(btn){
      btn.onclick = function(){ activeGramYear = btn.dataset.gy; renderAll(); };
    });

    const pQuiz = document.createElement('section'); pQuiz.className='panel'+(activeTab==='quiz'?' active':'');
    pQuiz.innerHTML = '<div class="pastel-bar"></div><h2 class="section-title">'+t('quizTitle')+'</h2><div class="quiz-box" id="quizBox"></div>';
    panelsEl.appendChild(pQuiz);
    renderQuiz();
  }

  let qIndex = 0, qScore = 0;
  function renderQuiz(){
    const box = document.getElementById('quizBox');
    if(!box) return;
    if(qIndex >= quizData.length){
      box.innerHTML = '<div class="quiz-done"><div class="big">🏆</div><h3>'+t('finished')+'</h3><p>'+t('scoreOutOf')+' '+qScore+' '+t('of2')+' '+quizData.length+'</p><button class="restart-btn" id="restartBtn">'+t('tryAgain')+'</button></div>';
      document.getElementById('restartBtn').onclick = function(){ qIndex=0; qScore=0; renderQuiz(); };
      return;
    }
    const q = quizData[qIndex];
    box.innerHTML = '<div class="quiz-q">'+L(q.q)+'</div><div class="quiz-opts">'+q.opts.map(function(o,i){return '<button class="opt-btn" data-i="'+i+'">'+L(o)+'</button>';}).join('')+'</div><div class="quiz-foot"><span class="quiz-progress">'+t('quizQ')+' '+(qIndex+1)+' '+t('quizOf')+' '+quizData.length+'</span><button class="next-btn" id="nextBtn">'+t('next')+'</button></div>';
    box.querySelectorAll('.opt-btn').forEach(function(btn){
      btn.onclick = function(){
        if(box.dataset.answered) return;
        box.dataset.answered = '1';
        const i = parseInt(btn.dataset.i);
        box.querySelectorAll('.opt-btn').forEach(function(b){ b.disabled=true; });
        if(i === q.correct){ btn.classList.add('correct'); qScore++; addScore(10); }
        else { btn.classList.add('wrong'); box.querySelector('[data-i="'+q.correct+'"]').classList.add('correct'); }
        document.getElementById('nextBtn').style.display = 'inline-block';
      };
    });
    document.getElementById('nextBtn').onclick = function(){ qIndex++; delete box.dataset.answered; renderQuiz(); };
  }

  document.getElementById('btnAr').onclick = function(){ lang='ar'; renderAll(); };
  document.getElementById('btnEn').onclick = function(){ lang='en'; renderAll(); };

  const themeBtn = document.getElementById('themeBtn');
  themeBtn.onclick = function(){
    const cur = document.documentElement.getAttribute('data-theme');
    if(cur === 'dark'){ document.documentElement.setAttribute('data-theme','light'); themeBtn.textContent='🌙'; }
    else { document.documentElement.setAttribute('data-theme','dark'); themeBtn.textContent='☀️'; }
  };

  renderAll();
})();