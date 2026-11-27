/* 2-bob. Moddaning tuzilishi (14–26-betlar) */
(function () {
  const A = window.ILMNUR, q = A.q;
  A.addConcepts(2, [
    { id: "c2_agregat", title: "Moddaning agregat holatlari", section: "2.1", page: 15,
      note: "Moddalarning uch xil holati bor: qattiq, suyuq va gaz. Suv sharoitga qarab uchala holatda ham bo'lishi mumkin.",
      steps: ["Aysberg — qattiq (muz), okean — suyuq, havodagi suv bug'lari — gazsimon holatdagi suv.", "Bulutlar suvning mayda tomchilari va muz kristallaridan iborat.", "Qattiq — kumush quymasi; suyuq — spirt; gaz — pufakdagi geliy (2.2-rasm)."],
      remember: "Agregat holatlar: qattiq, suyuq, gaz." },
    { id: "c2_jadval", title: "Qattiq, suyuq va gazsimon moddalar xossalari", section: "2.1", page: 16,
      note: "Shakli, hajmi, siqiluvchanligi va oquvchanligi bo'yicha uch holat bir-biridan farq qiladi (2.1-jadval).",
      steps: ["Qattiq: aniq shakl va aniq hajm bor, siqilmaydi, oqmaydi.", "Suyuq: aniq shakli yo'q, aniq hajmi bor, siqilmaydi, oquvchan.", "Gaz: aniq shakli ham, aniq hajmi ham yo'q, siqish mumkin, oquvchan."],
      remember: "Faqat qattiq moddaning aniq shakli bor; gazni siqish mumkin." },
    { id: "c2_model", title: "Moddaning tuzilish modeli", section: "2.1", page: 17,
      note: "Modda tuzilish modeliga ko'ra, moddalar doimiy harakatdagi mayda zarralardan iborat.",
      steps: ["Olimlar qattiq, suyuq va gaz holatlarini tavsiflash uchun modda tuzilishi modelidan foydalanadi.", "Zarralar turli holatda har xil tartibda joylashadi va tartibsiz harakatlanadi.", "Zarralar bir xil bo'lsa ham, moddaning turli holatlari har xil xossalarga ega bo'ladi."],
      remember: "Modda — doimiy harakatdagi zarralar." },
    { id: "c2_qattiq", title: "Qattiq moddalar zarralari", section: "2.1", page: 17,
      note: "Qattiq moddada zarralar tartibli, bir-biriga juda yaqin joylashgan va o'zaro kuchli tortishadi.",
      steps: ["Zarralar tartibli ravishda bir-biriga juda yaqin joylashgan.", "O'zaro tortishish kuchi hisobiga qat'iy belgilangan tartibda joylashadi.", "Joyida tebranadi va aylanadi, biroq bir-biridan o'tib harakatlana olmaydi.", "Shuning uchun qattiq modda aniq shakl va aniq hajmga ega, oquvchan emas va siqilmaydi."],
      remember: "Qattiq: tartibli, zich, joyida tebranadi." },
    { id: "c2_suyuq", title: "Suyuqlik zarralari", section: "2.1", page: 18,
      note: "Suyuqlik zarralari tartibsiz joylashgan, bir-birining atrofida aylanadi va tebranadi; tortishish kuchi qattiq moddadagidan kuchsizroq.",
      steps: ["Zarralari qattiq moddadagi kabi bir-biriga mustahkam bog'lanmagan.", "Zarralar tebranma harakatlanadi va bir-birining atrofida aylanadi: shuning uchun suyuqlikning aniq shakli yo'q va u oquvchan.", "Zarralar o'zaro tortishish kuchi bilan bog'langan: suyuqlik ma'lum hajmga ega, lekin uni siqib bo'lmaydi."],
      remember: "Suyuq: aniq hajm bor, shakl yo'q, oquvchan." },
    { id: "c2_gaz", title: "Gaz zarralari", section: "2.1", page: 18,
      note: "Gaz zarralari orasidagi masofa katta, ular tarqoq joylashgan, tez va tartibsiz harakatlanadi.",
      steps: ["Zarralar yuqori tezlikda barcha yo'nalishlar bo'ylab erkin harakatlanadi.", "Har qanday idishni to'liq va tez to'ldiradi: gazning aniq shakli va hajmi yo'q.", "Zarralar orasidagi tortishish kuchi juda zaif yoki umuman yo'q: gaz oquvchan.", "Zarralar tarqoq joylashgani uchun gazni osongina siqish mumkin."],
      remember: "Gaz: tarqoq zarralar, erkin harakat, siqiladi." },
    { id: "c2_holat_ozg", title: "Modda holatining o'zgarishi", section: "2.2", page: 20,
      note: "Harorat va bosim ta'sirida modda qattiq, suyuq yoki gaz holatga o'tishi mumkin; bu holat o'zgarishlari deyiladi.",
      steps: ["Modda harorat va bosim kabi omillarga bog'liq ravishda qattiq, suyuq yoki gaz holatida bo'ladi.", "Oltin odatda qattiq, lekin yuqori haroratda suyuqlanadi va bug'lanadi.", "Bunday o'zgarishlar holat o'zgarishlari deb ataladi."],
      remember: "Holat o'zgarishi — harorat va bosim ta'siri." },
    { id: "c2_sxema", title: "Holat o'zgarish jarayonlari sxemasi", section: "2.2", page: 20,
      note: "Qattiq ⇄ suyuq (suyuqlanish / muzlash-qotish), suyuq ⇄ gaz (qaynash-bug'lanish / kondensatlanish), qattiq → gaz (sublimatlanish).",
      steps: ["Qattiq → suyuq: suyuqlanish. Suyuq → qattiq: muzlash/qotish.", "Suyuq → gaz: qaynash/bug'lanish. Gaz → suyuq: kondensatlanish.", "Qattiq → gaz (suyuq bo'lmasdan): sublimatlanish."],
      remember: "Suyuqlanish, qotish, qaynash/bug'lanish, kondensatlanish, sublimatlanish." },
    { id: "c2_nomlar", title: "Holat o'zgarishlari misollari", section: "2.2", page: 21,
      note: "Oltin suyuqlanadi; suv muzlaydi, qaynaydi, bug'lanadi; suv bug'i kondensatlanadi; yod sublimatlanadi.",
      steps: ["Suyuqlanish: oltin yuqori haroratda qizdirilganda suyuq holatga o'tadi.", "Muzlash/qotish: suv muzlab, qattiq holatga o'tadi.", "Qaynash: suv qaynash haroratida qaynab, suv bug'ini hosil qiladi; bug'lanish — qaynash haroratidan past haroratda.", "Kondensatlanish: suv bug'i suv tomchilariga aylanadi.", "Sublimatlanish: yod kristallari yod bug'lariga aylanadi."],
      remember: "Misol: oltin — suyuqlanish; yod — sublimatlanish; suv bug'i — kondensatlanish." },
    { id: "c2_suyuqlanish", title: "Suyuqlanish", section: "2.2", page: 22,
      note: "Qattiq modda qizdirilganda zarralar energiya oladi va tezroq tebranadi; tortishish kuchi ularni qat'iy joylarda ushlab tura olmaydi — modda suyuqlikka aylanadi.",
      steps: ["Qattiq modda qizdirilganda zarralari energiya oladi va tezroq tebrana boshlaydi.", "Zarralar yetarli energiyaga ega bo'lgach, ular orasidagi tortishish kuchi zarralarni qat'iy belgilangan joylarda ushlab turolmaydi.", "Zarralar joyidan ajralib chiqadi va bir-biridan uzoqlashadi — qattiq modda suyuqlikka aylanadi (suyuqlanish)."],
      remember: "Suyuqlanish: qizdirish → energiya ↑ → tartib buziladi." },
    { id: "c2_muzlash", title: "Muzlash / qotish", section: "2.2", page: 22,
      note: "Suyuqlik sovitilganda zarralar energiyasi kamayadi, harakati sekinlashadi, tortishish kuchi ortadi va suyuqlik qattiq holatga o'tadi.",
      steps: ["Suyuqlik sovitilganda zarralari energiyasi yo'qotadi, harakati sekinlashadi va bir-biriga yaqinlashadi.", "Zarralar orasidagi tortishish kuchi ortadi.", "Zarralar qat'iy joyda ushlanib turadi — suyuqlik qattiq holatga o'tadi (muzlash/qotish)."],
      remember: "Sovitish → energiya ↓ → zarralar yaqinlashadi → qotadi." },
    { id: "c2_qaynash", title: "Qaynash va bug'lanish", section: "2.2", page: 23,
      note: "Qaynash — suyuqlikning butun hajmi bo'yicha shiddat bilan bug'ga aylanishi. Bug'lanish suyuqlik yuzasida, qaynash haroratidan past haroratda ham sodir bo'ladi.",
      steps: ["Suyuqlik qizdirilganda zarralar energiya oladi va tezroq harakatlanadi; harorat oshgan sari ko'proq energiya oladi.", "Zarralar orasidagi tortishish kuchi zaiflashadi, zarralar bir-biridan ajralib uzoqlashadi.", "Suyuqlikning butun hajmi bo'yicha shiddat bilan bug'ga aylanish jarayoni — qaynash.", "Qaynash aniq belgilangan haroratda tezlik bilan; bug'lanish esa suyuqlik yuzasida, qaynash haroratidan past haroratda ham sodir bo'ladi."],
      remember: "Qaynash — butun hajmda; bug'lanish — yuzada." },
    { id: "c2_kondensatsiya", title: "Kondensatlanish", section: "2.2", page: 23,
      note: "Gaz holatidagi moddaning sovishi natijasida suyuq holatga o'tishi — kondensatlanish.",
      steps: ["Gaz sovigan sari zarralar energiyasini yo'qota boshlaydi, harakati sekinlashadi va bir-biriga yaqinlashadi.", "Zarralar bir-biriga yaqinlashgan sari ular o'rtasidagi tortishish kuchi ortib boradi.", "Gaz suyuq holatga o'tadi — bu kondensatlanish."],
      remember: "Gaz sovisa → suyuqlik (kondensatlanish)." },
    { id: "c2_yangi_modda", title: "Holat o'zgarganda yangi modda hosil bo'lmaydi", section: "2.2", page: 24,
      note: "Modda holati o'zgarganda faqat zarralarning joylashishi va harakati o'zgaradi; zarralar bir xil qolgani uchun yangi modda hosil bo'lmaydi.",
      steps: ["Qattiq, suyuq yoki gaz holatida moddaning zarralari bir xil bo'ladi.", "Holat o'zgarishida faqat zarralarning joylashishi va harakati o'zgaradi.", "Shuning uchun hech qanday yangi modda hosil bo'lmaydi (bu fizik o'zgarish)."],
      remember: "Holat o'zgarishi — yangi modda hosil bo'lmaydi." },
    { id: "c2_sublimatlanish", title: "Sublimatlanish va quruq muz", section: "2.2", page: 24,
      note: "Sublimatlanish — qattiq holatdan to'g'ridan-to'g'ri gaz holatiga o'tish. Quruq muz (qattiq karbonat angidrid) va ammoniy xlorid sublimatlanadi.",
      steps: ["Quruq muz (qattiq karbonat angidrid) va ammoniy xlorid sublimatlanuvchi moddalarga misol.", "Ular qattiq holatdan to'g'ridan-to'g'ri gaz holatiga o'tadi.", "Quruq muz juda sovuq va teriga zarar yetkazishi mumkin — u bilan ishlaganda himoya qo'lqopi kiyiladi."],
      remember: "Sublimatlanish: qattiq → gaz (suyuq bo'lmasdan)." },
    { id: "c2_zichlik", title: "Zichlik", section: "2.2", page: 26,
      note: "Zichlik moddaning hajm birligidagi massasi: zichlik = massa / hajm. Bir xil massaga kattaroq hajm to'g'ri kelsa, zichlik kichikroq bo'ladi.",
      steps: ["Zichlik = massa ÷ hajm.", "Massa bir xil bo'lsa, hajm katta bo'lgan moddaning zichligi kichik bo'ladi.", "Gaz zarralari orasida masofa katta (hajm katta), shuning uchun gazlar qattiq moddalar va suyuqliklardan kichikroq zichlikka ega."],
      remember: "Zichlik = massa / hajm." }
  ]);

  q("b01", "c2_agregat", 1, "Moddaning agregat holatlari qaysilar?", "Qattiq, suyuq va gaz",
    [["Faqat qattiq va suyuq", "Uchinchi — gaz holati ham bor."], ["Issiq, iliq va sovuq", "Bular harorat, agregat holat emas."], ["Oddiy va murakkab", "Bu moddalarning boshqa tasnifi."]]);
  q("b02", "c2_agregat", 1, "Aysberg suvning qaysi holatiga misol?", "Qattiq holatiga (muz)",
    [["Suyuq holatiga", "Aysberg qattiq muz bo'lib, okeanda suzib yuradi."], ["Gaz holatiga", "Gaz holati — suv bug'i."], ["Bu suv emas", "Aysberg — suvning qattiq holati."]]);
  q("b03", "c2_agregat", 2, "To'g'ri yoki noto'g'ri: suv sharoitga qarab qattiq, suyuq yoki gaz holatida bo'lishi mumkin.", "To'g'ri",
    [["Noto'g'ri", "Suv muz (qattiq), suv (suyuq) va bug' (gaz) holatida bo'la oladi."]]);
  q("b04", "c2_jadval", 1, "Qaysi holatdagi moddalar aniq shaklga ega?", "Qattiq moddalar",
    [["Suyuq moddalar", "Suyuqlikning aniq shakli yo'q."], ["Gazsimon moddalar", "Gazning aniq shakli yo'q."], ["Suyuq va gazsimon moddalar", "Ikkalasining ham aniq shakli yo'q."]]);
  q("b05", "c2_jadval", 2, "Qaysi holatdagi moddalar aniq hajmga ega, lekin aniq shaklga ega emas?", "Suyuq moddalar",
    [["Qattiq moddalar", "Qattiq moddaning aniq shakli ham bor."], ["Gazsimon moddalar", "Gazning aniq hajmi yo'q."], ["Hech qaysi", "Suyuqliklar aynan shunday."]]);
  q("b06", "c2_jadval", 1, "Qaysi holatdagi moddalarni siqish mumkin?", "Gazsimon moddalarni",
    [["Qattiq moddalarni", "Qattiq moddalar siqilmaydi."], ["Suyuq moddalarni", "Suyuqliklar siqilmaydi."], ["Hammasini bir xil", "Faqat gaz siqiladi."]]);
  q("b07", "c2_model", 1, "Modda tuzilish modeliga ko'ra, moddalar nimadan iborat?", "Doimiy harakatdagi mayda zarralardan",
    [["Qo'zg'almas bo'lakchalardan", "Zarralar doimo harakatda."], ["Uzluksiz zarrasiz massadan", "Modda zarralardan iborat."], ["Faqat bo'shliqdan", "Bu noto'g'ri."]]);
  q("b08", "c2_model", 2, "Zarralar bir xil bo'lsa ham, moddaning turli holatlari nima uchun har xil xossalarga ega?", "Zarralar turli holatda har xil tartibda joylashadi va harakatlanadi",
    [["Zarralar har holatda boshqa modda bo'lib qoladi", "Zarralar bir xil qoladi."], ["Zarralar harakatlanmaydi", "Zarralar doimo harakatda."], ["Zarralar yo'qolib ketadi", "Zarralar yo'qolmaydi."]]);
  q("b09", "c2_qattiq", 1, "Qattiq moddalardagi zarralar qanday joylashgan?", "Tartibli, bir-biriga juda yaqin",
    [["Tarqoq, bir-biridan uzoq", "Bu gazga xos.", "c2_gaz"], ["Betartib, erkin harakatda", "Bu suyuqlik/gazga xos.", "c2_suyuq"], ["Bir-biridan o'tib harakatlanadi", "Qattiq moddada zarralar bir-biridan o'tolmaydi."]]);
  q("b10", "c2_qattiq", 2, "Qattiq moddalar nima uchun aniq shaklga ega?", "Zarralar o'zaro kuchli tortishadi va qat'iy belgilangan joyda tebranadi",
    [["Zarralar erkin harakatlanadi", "Erkin harakat gazga xos.", "c2_gaz"], ["Zarralar orasida tortishish yo'q", "Tortishish kuchi kuchli."], ["Zarralar bir-biridan uzoqda", "Zarralar juda yaqin joylashgan."]]);
  q("b11", "c2_suyuq", 1, "Suyuqlikdagi zarralar haqida qaysi fikr to'g'ri?", "Bir-birining atrofida aylanadi va tebranadi; tortishish kuchi qattiq moddalardagidan kuchsizroq",
    [["Qat'iy joyida qotib turadi", "Bu qattiq moddaga xos.", "c2_qattiq"], ["Bir-biridan juda uzoqda va tarqoq", "Bu gazga xos.", "c2_gaz"], ["Tortishish kuchi umuman yo'q", "Tortishish kuchi bor, lekin kuchsizroq."]]);
  q("b12", "c2_suyuq", 2, "Nima uchun suyuqlik ma'lum hajmga ega va uni siqib bo'lmaydi?", "Zarralari o'zaro tortishish kuchi bilan bog'langan va bir-biriga yaqin",
    [["Zarralari juda uzoqda joylashgan", "Zarralar yaqin joylashgan."], ["Zarralari harakatlanmaydi", "Zarralar tebranadi."], ["Zarralari erkin uchib yuradi", "Bu gazga xos.", "c2_gaz"]]);
  q("b13", "c2_gaz", 1, "Gaz zarralari qanday joylashgan?", "Tarqoq holda, ular orasida masofa katta",
    [["Bir-biriga zich va tartibli", "Bu qattiq moddaga xos.", "c2_qattiq"], ["Bir-birining atrofida aylanib turadi", "Bu suyuqlikka xos.", "c2_suyuq"], ["Qat'iy joyda", "Gaz zarralari erkin harakatlanadi."]]);
  q("b14", "c2_gaz", 2, "Nima uchun gazni osongina siqish mumkin?", "Zarralari tarqoq joylashgan va o'zaro mustahkam bog'lanmagan",
    [["Zarralari bir-biriga zich", "Gaz zarralari tarqoq."], ["Zarralari harakatsiz", "Gaz zarralari tez harakatlanadi."], ["Zarralari orasida kuchli tortishish bor", "Tortishish kuchi juda zaif yoki umuman yo'q."]]);
  q("b15", "c2_gaz", 2, "Gaz har qanday idishni nima uchun to'liq va tez to'ldiradi?", "Zarralari yuqori tezlikda barcha yo'nalishlar bo'ylab erkin harakatlanadi",
    [["Zarralari bir-biriga yopishgan", "Aksincha, tarqoq."], ["Zarralari qat'iy joyida tebranadi", "Bu qattiq moddaga xos.", "c2_qattiq"], ["Zarralari harakatsiz", "Gaz zarralari doimo harakatda."]]);
  q("b16", "c2_holat_ozg", 1, "Harorat va bosim moddaning nimasiga ta'sir qiladi?", "Fizik holatiga (agregat holatiga)",
    [["Kimyoviy tarkibiga", "Holat o'zgarganda zarralar bir xil qoladi."], ["Rangi va hidiga faqat", "Bu to'liq javob emas."], ["Hech qanday ta'sir qilmaydi", "Harorat va bosim holatga ta'sir qiladi."]]);
  q("b17", "c2_holat_ozg", 2, "To'g'ri yoki noto'g'ri: oltin yuqori haroratda suyuqlanishi va bug'lanishi mumkin.", "To'g'ri",
    [["Noto'g'ri", "Oltin odatda qattiq, lekin yuqori haroratda suyuqlanadi va bug'lanadi."]]);
  q("b18", "c2_sxema", 1, "Gaz holatidan suyuq holatga o'tish jarayoni qanday ataladi?", "Kondensatlanish",
    [["Qaynash", "Qaynash suyuqlikning gazga aylanishi."], ["Sublimatlanish", "Sublimatlanish — qattiq → gaz."], ["Suyuqlanish", "Suyuqlanish — qattiq → suyuq."]]);
  q("b19", "c2_sxema", 1, "Qattiq moddaning suyuq holatga o'tmasdan to'g'ridan-to'g'ri gazga aylanishi qanday ataladi?", "Sublimatlanish",
    [["Bug'lanish", "Bug'lanish suyuqlikdan gazga o'tish."], ["Kondensatlanish", "Bu gazdan suyuqlikka o'tish."], ["Muzlash", "Muzlash suyuqlikdan qattiqqa o'tish."]]);
  q("b20", "c2_sxema", 2, "Suyuq holatdan qattiq holatga o'tish jarayoni qanday ataladi?", "Muzlash/qotish",
    [["Suyuqlanish", "Suyuqlanish qattiq → suyuq."], ["Qaynash", "Qaynash suyuq → gaz."], ["Sublimatlanish", "Sublimatlanish qattiq → gaz."]]);
  q("b21", "c2_nomlar", 1, "Yod kristallarining yod bug'lariga aylanishi qanday jarayon?", "Sublimatlanish",
    [["Qaynash", "Yod avval suyuq bo'lmaydi."], ["Kondensatlanish", "Bu gazning suyuqlikka o'tishi."], ["Suyuqlanish", "Yod bevosita gazga o'tadi."]]);
  q("b22", "c2_nomlar", 1, "Suv bug'ining stakan devorida suv tomchilariga aylanishi qanday jarayon?", "Kondensatlanish",
    [["Bug'lanish", "Bu suyuqlikdan gazga o'tish."], ["Sublimatlanish", "Bu qattiqdan gazga o'tish."], ["Qotish", "Bu suyuqlikdan qattiqqa o'tish."]]);
  q("b23", "c2_nomlar", 1, "Oltinning yuqori haroratda suyuq holatga o'tishi qanday jarayon?", "Suyuqlanish",
    [["Qaynash", "Qaynash suyuqlikdan gazga o'tish."], ["Muzlash", "Muzlash suyuqlikdan qattiqqa."], ["Kondensatlanish", "Bu gazdan suyuqlikka."]]);
  q("b24", "c2_suyuqlanish", 2, "Qattiq modda qizdirilganda uning zarralari energiyasi qanday o'zgaradi?", "Energiyasi ortadi va tezroq tebrana boshlaydi",
    [["Energiyasi kamayadi", "Qizdirishda energiya ortadi."], ["O'zgarmaydi", "Qizdirish energiyani oshiradi."], ["Zarralar to'xtaydi", "Zarralar tezroq tebranadi."]]);
  q("b25", "c2_suyuqlanish", 3, "Qizdirilgan qattiq modda suyuqlikka aylanganda zarralar orasidagi tortishish kuchi nima qila olmay qoladi?", "Zarralarni qat'iy belgilangan joylarda ushlab tura olmaydi",
    [["Zarralarni bir-biriga yaqinlashtira olmaydi", "Aksincha, zarralar uzoqlashadi."], ["Zarralarni to'xtata olmaydi", "Muhimi — ularni qat'iy joyda ushlab turish."], ["Hech qanday kuch qolmaydi", "Kuch qoladi, lekin yetarli emas."]]);
  q("b26", "c2_muzlash", 2, "Suyuqlik sovitilganda uning zarralari energiyasi va harakati qanday o'zgaradi?", "Energiyasi kamayadi, harakati sekinlashadi, zarralar bir-biriga yaqinlashadi",
    [["Energiyasi ortadi, harakati tezlashadi", "Bu qizdirishda bo'ladi."], ["O'zgarmaydi", "Sovitish energiyani kamaytiradi."], ["Zarralar bir-biridan uzoqlashadi", "Aksincha, yaqinlashadi."]]);
  q("b27", "c2_muzlash", 2, "Muzlash/qotishda zarralar orasidagi tortishish kuchi qanday o'zgaradi?", "Ortadi",
    [["Kamayadi", "Zarralar yaqinlashgani uchun kuch ortadi."], ["O'zgarmaydi", "Kuch ortadi."], ["Yo'qoladi", "Kuch yo'qolmaydi, ortadi."]]);
  q("b28", "c2_qaynash", 1, "Qaynash nima?", "Suyuqlikning butun hajmi bo'yicha shiddat bilan bug'ga aylanish jarayoni",
    [["Suyuqlik yuzasidagi sekin bug'lanish", "Bu bug'lanish."], ["Gazning suyuqlikka aylanishi", "Bu kondensatlanish.", "c2_kondensatsiya"], ["Qattiq moddaning suyuqlanishi", "Bu suyuqlanish.", "c2_suyuqlanish"]]);
  q("b29", "c2_qaynash", 2, "Qaynash va bug'lanishning asosiy farqi nima?", "Qaynash butun hajm bo'yicha aniq haroratda, bug'lanish esa yuzada qaynash haroratidan past haroratda ham sodir bo'ladi",
    [["Farqi yo'q, ular bir xil", "Ular farq qiladi."], ["Bug'lanish faqat qattiq moddalarda", "Bug'lanish suyuqlikda bo'ladi."], ["Qaynash faqat yuzada bo'ladi", "Qaynash butun hajm bo'yicha."]]);
  q("b30", "c2_qaynash", 2, "Suyuqlik qizdirilganda zarralari orasidagi tortishish kuchi qanday o'zgaradi?", "Zaiflashadi",
    [["Kuchayadi", "Qizdirishda kuch zaiflashadi."], ["O'zgarmaydi", "Kuch zaiflashadi."], ["Birdan yo'qoladi", "U zaiflashadi."]]);
  q("b31", "c2_kondensatsiya", 1, "Kondensatlanish nima?", "Gaz holatidagi moddaning sovishi natijasida suyuq holatga o'tishi",
    [["Suyuqlikning qaynab gazga aylanishi", "Bu qaynash.", "c2_qaynash"], ["Qattiq moddaning to'g'ridan-to'g'ri gazga o'tishi", "Bu sublimatlanish.", "c2_sublimatlanish"], ["Suyuqlikning qotishi", "Bu muzlash/qotish.", "c2_muzlash"]]);
  q("b32", "c2_kondensatsiya", 2, "Gaz sovigan sari zarralari orasidagi tortishish kuchi qanday o'zgaradi?", "Ortib boradi",
    [["Kamayib boradi", "Zarralar yaqinlashgani sari kuch ortadi."], ["O'zgarmaydi", "Kuch ortadi."], ["Yo'qoladi", "Kuch yo'qolmaydi."]]);
  q("b33", "c2_yangi_modda", 1, "Modda holati o'zgarganda yangi modda hosil bo'ladimi?", "Yo'q, faqat zarralarning joylashishi va harakati o'zgaradi",
    [["Ha, har doim yangi modda hosil bo'ladi", "Zarralar bir xil qoladi."], ["Faqat qizdirilganda", "Holat o'zgarishining hech birida yangi modda hosil bo'lmaydi."], ["Faqat sovitilganda", "Hech qanday holatda hosil bo'lmaydi."]]);
  q("b34", "c2_yangi_modda", 1, "To'g'ri yoki noto'g'ri: suvning bug'lanishida yangi modda hosil bo'ladi.", "Noto'g'ri",
    [["To'g'ri", "Bug'lanishda suv zarralari o'zgarmaydi, faqat holati o'zgaradi."]]);
  q("b35", "c2_sublimatlanish", 1, "Quyidagilardan qaysi biri sublimatlanuvchi moddalarga misol?", "Quruq muz va ammoniy xlorid",
    [["Suv va spirt", "Ular suyuq moddalar."], ["Oltin va kumush", "Ular suyuqlanadi, sublimatlanmaydi."], ["Tuz va shakar", "Ular sublimatlanmaydi."]]);
  q("b36", "c2_sublimatlanish", 1, "Quruq muz nima?", "Qattiq karbonat angidrid",
    [["Qattiq suv", "Suvning qattiq holati — oddiy muz."], ["Qattiq ammiak", "Bunday emas."], ["Qattiq tuz", "Bunday emas."]]);
  q("b37", "c2_sublimatlanish", 2, "Quruq muz bilan ishlaganda qanday himoya vositasidan foydalanish kerak?", "Himoya qo'lqopi",
    [["Hech qanday", "Quruq muz juda sovuq, teriga zarar yetkazadi."], ["Yengil kiyim", "Himoya qo'lqopi kerak."], ["Faqat niqob", "Qo'lqop kerak."]]);
  q("b38", "c2_zichlik", 1, "Zichlik qaysi formula bilan aniqlanadi?", "Zichlik = massa / hajm",
    [["Zichlik = massa × hajm", "Zichlik massaning hajmga nisbati."], ["Zichlik = hajm / massa", "Bu teskari nisbat."], ["Zichlik = massa + hajm", "Qo'shilmaydi, bo'linadi."]]);
  q("b39", "c2_zichlik", 2, "Nima uchun gazlar qattiq moddalar va suyuqliklarga qaraganda kichikroq zichlikka ega?", "Bir xil massaga gazlarda kattaroq hajm to'g'ri keladi",
    [["Gaz zarralari og'irroq", "Zichlik kichik bo'lishining sababi hajm kattaligi."], ["Gaz zarralari qotib turadi", "Gaz zarralari tez harakatlanadi."], ["Gazning massasi yo'q", "Gazning ham massasi bor."]]);
  q("b40", "c2_zichlik", 3, "Massasi 200 g, hajmi 50 sm³ bo'lgan moddaning zichligi nechaga teng?", "4 g/sm³",
    [["250 g/sm³", "Qo'shmang: zichlik = massa / hajm."], ["10 000 g/sm³", "Ko'paytirmang: bo'lish kerak."], ["0,25 g/sm³", "Teskarisini hisobladingiz (hajm/massa)."]]);

  A.tasks.push(
    { id: "u4", ch: 2, title: "Holat o'zgarishlarini nomlash",
      statement: "Quyidagi jarayonlarni nomlang (suyuqlanish, muzlash/qotish, qaynash, kondensatlanish, sublimatlanish).",
      steps: [
        { prompt: "1-qadam. Gazning suyuqlikka aylanishi:", c: "c2_sxema", type: "text", accept: ["kondensatlanish"], kw: ["kondensat"], show: "kondensatlanish", wrong: { "qaynash": "Qaynash — suyuqlikning gazga aylanishi.", "bug'lanish": "Bug'lanish — suyuqlikning gazga aylanishi." }, generic: "Gaz sovib suyuqlikka o'tadi." },
        { prompt: "2-qadam. Suyuqlikning qattiq moddaga aylanishi:", c: "c2_sxema", type: "text", accept: ["muzlash", "qotish", "muzlashqotish"], kw: ["muzla", "qoti"], show: "muzlash/qotish", wrong: { "suyuqlanish": "Suyuqlanish — qattiqning suyuqlikka o'tishi." }, generic: "Suyuqlik sovib qotadi." },
        { prompt: "3-qadam. Qattiq moddaning suyuq holatga o'tishi:", c: "c2_sxema", type: "text", accept: ["suyuqlanish"], kw: ["suyuqlan"], show: "suyuqlanish", wrong: { "muzlash": "Muzlash — suyuqlikning qattiqqa o'tishi." }, generic: "Qizdirilganda qattiq modda suyuqlikka aylanadi." },
        { prompt: "4-qadam. Ma'lum haroratda suyuqlikning gaz holatiga o'tishi:", c: "c2_qaynash", type: "text", accept: ["qaynash"], kw: ["qayna"], show: "qaynash", wrong: { "kondensatlanish": "Kondensatlanish gazning suyuqlikka o'tishi." }, generic: "Butun hajm bo'yicha shiddatli bug'lanish." },
        { prompt: "5-qadam. Qattiq moddaning to'g'ridan-to'g'ri gaz holatiga o'tishi:", c: "c2_sublimatlanish", type: "text", accept: ["sublimatlanish"], kw: ["sublimat"], show: "sublimatlanish", wrong: { "qaynash": "Qaynash suyuqlikdan gazga o'tish." }, generic: "Yod yoki quruq muz bunga misol." }
      ], answer: "Kondensatlanish; muzlash/qotish; suyuqlanish; qaynash; sublimatlanish." },
    { id: "u5", ch: 2, title: "Zarralar joylashishi va harakati jadvali",
      statement: "Qattiq, suyuq va gazsimon moddalarda zarralar joylashishini va harakatini taqqoslang. Bo'sh joylarni to'ldiring.",
      steps: [
        { prompt: "1-qadam. Qattiq moddada zarralar ___ joylashgan (tartibli yoki betartib)?", c: "c2_qattiq", type: "text", accept: ["tartibli", "tartibliravishda"], kw: ["tartibli"], show: "tartibli", wrong: { "betartib": "Betartib joylashish suyuqlikka xos.", "tartibsiz": "Tartibsiz joylashish suyuqlikka xos." }, generic: "Qattiq moddada zarralar qat'iy tartibda joylashadi." },
        { prompt: "2-qadam. Suyuqlikda zarralar ___ joylashgan.", c: "c2_suyuq", type: "text", accept: ["betartib", "tartibsiz"], kw: ["betartib", "tartibsiz"], show: "betartib", wrong: { "tartibli": "Tartibli joylashish qattiq moddaga xos." }, generic: "Suyuqlikda zarralar qattiq moddadagidek tartibli emas." },
        { prompt: "3-qadam. Gazda zarralar bir-biridan juda uzoqda, ___ joylashgan.", c: "c2_gaz", type: "text", accept: ["tarqoq"], kw: ["tarqoq"], show: "tarqoq", generic: "Gazda zarralar orasidagi masofa katta." },
        { prompt: "4-qadam. Gazda zarralar orasidagi tortishish kuchi juda ___ (kuchli yoki kuchsiz).", c: "c2_gaz", type: "text", accept: ["kuchsiz", "zaif"], kw: ["kuchsiz", "zaif"], show: "kuchsiz", wrong: { "kuchli": "Kuchli tortishish qattiq moddalarga xos." }, generic: "Gazda zarralar erkin harakatlanadi." },
        { prompt: "5-qadam. Qattiq moddada zarralar harakati qanday? (tebranma / erkin)", c: "c2_qattiq", type: "text", accept: ["tebranma", "tebranadi"], kw: ["tebran"], show: "tebranma", wrong: { "erkin": "Erkin harakat gazga xos." }, generic: "Qattiq modda zarralari o'z joyida tebranadi." }
      ], answer: "Qattiq: tartibli, tebranma; suyuq: betartib; gaz: tarqoq, tortishish juda kuchsiz." },
    { id: "u6", ch: 2, title: "Zichlikni hisoblash",
      statement: "Zichlik = massa ÷ hajm. Quyidagi masalalarni yeching.",
      steps: [
        { prompt: "1-qadam. Massasi 200 g, hajmi 50 sm³ bo'lgan moddaning zichligi (g/sm³)?", c: "c2_zichlik", type: "num", answer: 4, wrong: { 250: "Qo'shmang: massa ÷ hajm = 200 ÷ 50.", 10000: "Ko'paytirmang: bo'lish kerak.", 0.25: "Teskarisini hisobladingiz (50 ÷ 200)." }, generic: "200 ÷ 50 ni hisoblang." },
        { prompt: "2-qadam. Massasi 90 g, hajmi 30 sm³ bo'lgan moddaning zichligi?", c: "c2_zichlik", type: "num", answer: 3, wrong: { 60: "Ayirmang: massa ÷ hajm.", 2700: "Ko'paytirmang: bo'lish kerak.", 0.33: "Teskarisini hisobladingiz.", 0.3333: "Teskarisini hisobladingiz." }, generic: "90 ÷ 30 ni hisoblang." },
        { prompt: "3-qadam. Massa bir xil, hajm kattaroq bo'lsa, zichlik qanday bo'ladi? (katta yoki kichik)", c: "c2_zichlik", type: "text", accept: ["kichik", "kichikroq"], kw: ["kichik"], show: "kichik", wrong: { "katta": "Hajm katta bo'lsa, bo'linma kichrayadi.", "kattaroq": "Hajm katta bo'lsa, bo'linma kichrayadi." }, generic: "Zichlik = massa ÷ hajm: maxraj ortsa, nima bo'ladi?" }
      ], answer: "200 ÷ 50 = 4 g/sm³; 90 ÷ 30 = 3 g/sm³; hajm katta bo'lsa, zichlik kichik." }
  );
})();
