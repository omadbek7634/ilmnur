/* Murakkab (imtihon darajasidagi) savollar: rasmli, jadval/grafik o'qish, ko'p bosqichli hisob va tahlil.
   Barchasi darslik mazmuniga asoslangan; daraja = 3. img — darslikdan kesilgan rasm. */
(function () {
  const A = window.ILMNUR, q = A.q;
  const qi = (img, ...args) => { q(...args); A.questions[A.questions.length - 1].img = "qimg/" + img + ".jpg"; };
  const L3 = 3;

  /* ===== 1-bob: laboratoriya jihozlari (rasm bo'yicha aniqlash) ===== */
  qi("stakan", "g01", "c1_jihoz", L3, "Rasmda tasvirlangan idishning nomi va vazifasi qaysi javobda to'g'ri berilgan?", "Stakan — moddalarni solish yoki suyuqliklarni yig'ish uchun",
    [["Konussimon kolba — suyuqlik hajmini o'lchash uchun", "Konussimon kolba boshqa shaklda; hajm o'lchovi silindrda."], ["O'lchov silindri — moddalarni qizdirish uchun", "Silindr hajmni o'lchash uchun, rasm esa stakan."], ["Tubi dumaloq kolba — suyuqliklarni yig'ish uchun", "Tubi dumaloq kolba yuqori haroratda qizdirish va distillash uchun."]]);
  qi("konussimon", "g02", "c1_jihoz", L3, "Rasmdagi idishni aniqlang va vazifasini toping.", "Konussimon kolba — moddalarni solish yoki suyuqliklarni yig'ish uchun",
    [["Stakan — suyuqlik hajmini yuqori aniqlikda o'lchash uchun", "Stakan hajmni aniq o'lchash uchun emas; rasmda konussimon kolba."], ["Byuretka — moddalarni qizdirish uchun", "Byuretka ingichka uzun nay."], ["Tubi dumaloq kolba — gazlarni yig'ish uchun", "Rasm tubi dumaloq kolba emas."]]);
  qi("yassi", "g03", "c1_jihoz", L3, "Rasmdagi kolbaning nomi va vazifasi qaysi javobda to'g'ri?", "Tubi yassi kolba — suyuqliklarni saqlash, moddalarni yig'ish va eritmalar tayyorlash",
    [["Tubi dumaloq kolba — suyuqliklarni saqlash va eritma tayyorlash", "Tubi dumaloq kolba yuqori haroratli qizdirish va distillash uchun."], ["Konussimon kolba — yuqori haroratda distillash", "Konussimon kolbaning shakli boshqa."], ["Byuretka — eritmalar tayyorlash", "Byuretka hajmni o'lchash uchun."]]);
  qi("dumaloq", "g04", "c1_jihoz", L3, "Rasmdagi kolbaning vazifasi qaysi javobda to'g'ri keltirilgan?", "Suyuqlik va qattiq moddalarni yuqori haroratda qizdirish va distillash uchun",
    [["Suyuqliklarni saqlash va eritma tayyorlash uchun", "Bu tubi yassi kolbaning vazifasi."], ["Suyuqlik hajmini o'lchash uchun", "Bu o'lchov silindrining vazifasi."], ["Qattiq moddalarni qopqoq ostida qizdirish uchun", "Bu qopqoqli chinni tigelning vazifasi."]]);
  qi("silindr", "g05", "c1_jihoz", L3, "Rasmda ko'rsatilgan jihoz nima uchun ishlatiladi?", "Suyuqlik hajmini o'lchash uchun (o'lchov silindri)",
    [["Gazlarni suv ostida yig'ish uchun", "Bu kristallizator vazifasi."], ["Erituvchini bug'latish uchun", "Bu chinni idish vazifasi."], ["Jihozlarni o'rnatish uchun", "Bu shtativ vazifasi."]]);
  qi("byuretka", "g06", "c1_jihoz", L3, "Rasmda tasvirlangan jihozning nomi va vazifasi qaysi javobda to'g'ri?", "Byuretka — suyuqlik hajmini yuqori aniqlikda o'lchash uchun",
    [["Shisha voronka — suyuqlik hajmini o'lchash uchun", "Voronka quyish va filtrlash uchun."], ["O'lchov silindri — suyuqliklarni saqlash uchun", "Silindr hajmni o'lchaydi, saqlash uchun emas."], ["Stakan — suyuqlikni filtrlash uchun", "Filtrlash voronka bilan bajariladi."]]);
  qi("tomizgich", "g07", "c1_jihoz2", L3, "Rasmdagi jihoz qaysi vazifani bajaradi?", "Suyuqlik hajmini yuqori aniqlikda o'lchash (masalan, 25 ml, 50 ml)",
    [["Suyuqlikni kolbalarga quyish", "Bu uzun bo'yinli voronka vazifasi."], ["Gazlarni yig'ish", "Bu gazlar uchun idish vazifasi."], ["Qattiq moddalarni qizdirish", "Bu tigel vazifasi."]]);
  qi("shishavor", "g08", "c1_jihoz2", L3, "Rasmdagi jihoz erimaydigan qattiq moddani suyuqlikdan ajratish uchun qaysi vosita bilan birga ishlatiladi?", "Filtr qog'ozi bilan (shisha voronka)",
    [["Termometr bilan", "Termometr harorat o'lchaydi."], ["Tomizg'ich bilan", "Tomizg'ich hajmni o'lchaydi."], ["Uchoyoq bilan", "Uchoyoq jihozlarni qo'yish uchun."]]);
  qi("shtativ", "g09", "c1_jihoz2", L3, "Rasmda ko'rsatilgan jihoz nima uchun ishlatiladi?", "Tajriba davomida jihozlarni o'rnatish uchun",
    [["Eritmadan erituvchini bug'latish uchun", "Bu chinni idish vazifasi."], ["Gazlarni suv ostida yig'ish uchun", "Bu kristallizator vazifasi."], ["Suyuqlik hajmini o'lchash uchun", "Bu o'lchov jihozlari vazifasi."]]);
  qi("tigel", "g10", "c1_jihoz2", L3, "Rasmdagi idish qaysi vazifa uchun mo'ljallangan?", "Qattiq moddalarni qizdirish uchun (qopqoqli chinni tigel)",
    [["Eritmadan erituvchini bug'latish uchun", "Bu bug'latish uchun chinni idish vazifasi."], ["Suyuqliklarni saqlash uchun", "Bu kolba vazifasi."], ["Gazlarni yig'ish uchun", "Bu gazlar uchun idish vazifasi."]]);
  qi("kristallizator", "g11", "c1_jihoz2", L3, "Rasmda tasvirlangan keng shisha idish tajribada nima uchun ishlatiladi?", "Tajribada ajralayotgan gazlarni suv ostida yig'ish uchun",
    [["Qattiq moddalarni qizdirish uchun", "Bu tigel vazifasi."], ["Suyuqlik hajmini o'lchash uchun", "Bu silindr vazifasi."], ["Jihozlarni mahkamlash uchun", "Bu shtativ vazifasi."]]);
  qi("uchoyoq", "g12", "c1_jihoz2", L3, "Rasmdagi jihoz nima vazifani bajaradi?", "Isitish vaqtida foydalaniladigan jihozlarni qo'yish uchun",
    [["Filtr qog'ozini ushlab turish uchun", "Bu voronka bilan bog'liq."], ["Suyuqlik hajmini o'lchash uchun", "Bu o'lchov jihozlari vazifasi."], ["Gazlarni yig'ish uchun", "Bu gaz idishi vazifasi."]]);

  /* ===== 1-bob: tahlil ===== */
  q("g13", "c1_xavf_umumiy", L3, "Quyidagi harakatlardan nechtasi laboratoriyada man etiladi? 1) idishdagi yorliqni tekshirish; 2) moddani tatib ko'rish; 3) o'qituvchi ruxsatisiz tajriba o'tkazish; 4) notanish moddani hidlash; 5) ish stolini toza saqlash.",
    "3 ta (2, 3 va 4)", [["2 ta (2 va 3)", "Notanish moddani hidlash ham man etiladi."], ["4 ta (1, 2, 3, 4)", "Yorliqni tekshirish — amal qilinadigan qoida."], ["5 ta (hammasi)", "Yorliqni tekshirish va stolni toza saqlash — talab qilinadi."]]);
  q("g14", "c1_ozgaruvchi", L3, "Tajribada 20, 40 va 60 °C dagi 100 ml suvda 5 g shakar eritildi va erish vaqti o'lchandi. Nazorat (doimiy saqlanadigan) kattaliklar qaysilar?",
    "Suv hajmi va shakar massasi", [["Suv harorati va erish vaqti", "Harorat o'zgartiriladi, vaqt esa o'lchanadi."], ["Faqat erish vaqti", "Vaqt natija sifatida o'lchanadi."], ["Faqat suv harorati", "Harorat mustaqil o'zgaruvchi."]]);
  q("g15", "c1_ozgaruvchi", L3, "Yuqoridagi tajribada mustaqil va bog'liq o'zgaruvchilar qaysi javobda to'g'ri berilgan?",
    "Mustaqil — suv harorati; bog'liq — erish vaqti", [["Mustaqil — erish vaqti; bog'liq — suv harorati", "Harorat o'zgartiriladigan, vaqt natijada o'zgaradigan kattalik."], ["Mustaqil — shakar massasi; bog'liq — suv hajmi", "Ular doimiy saqlanadi."], ["Mustaqil — suv hajmi; bog'liq — harorat", "Hajm doimiy, harorat o'zgartiriladi."]]);
  q("g16", "c1_faraz", L3, "Quyidagi gaplardan qaysi biri tajriba orqali tekshirilishi mumkin bo'lgan faraz?", "Suv harorati qancha yuqori bo'lsa, shakar shuncha tez eriydi",
    [["Shakar tabiatdagi eng foydali modda", "Bu baho, tekshirib bo'lmaydi."], ["Issiq choy sovuq choydan mazaliroq", "Bu shaxsiy fikr."], ["Shakarning erishi juda chiroyli jarayon", "Bu o'lchab bo'lmaydigan baho."]]);
  q("g17", "c1_metod", L3, "Tajriba natijasi farazni tasdiqlamadi. Ilmiy tadqiqot metodiga ko'ra to'g'ri qadam qaysi?", "Yangi faraz ilgari surib, uni yana tekshirish",
    [["Natijani farazga moslab yozish", "Bu rostgo'ylikka zid.", "c1_xususiyat"], ["Farazni baribir to'g'ri deb qabul qilish", "Faraz faqat tasdiqlansa qabul qilinadi."], ["Tadqiqotni to'xtatish", "Yangi faraz bilan tadqiqot davom etadi."]]);
  q("g18", "c1_taqdim", L3, "Suvning 4 namunasiga sovun eritmasining tomchilari: 1-distillangan — 3, 2-vodoprovod — 12, 3-quduq — 14, 4-yomg'ir — 5. Qaysi xulosa to'g'ri?",
    "Eng ko'p tomchi 3-namunaga, eng kami 1-namunaga ketgan", [["Eng ko'p tomchi 1-namunaga ketgan", "1-namunaga atigi 3 tomchi ketgan."], ["2- va 4-namunaga teng tomchi ketgan", "12 va 5 teng emas."], ["Eng kam tomchi 3-namunaga ketgan", "3-namunaga 14 tomchi — eng ko'pi."]]);
  q("g19", "c1_yorliq", L3, "Qaysi javobda modda va uning xavf turi to'g'ri juftlangan?", "Benzin — yonuvchan; simob — zaharli; kuchli ishqor — o'yuvchi",
    [["Benzin — portlovchi; simob — zaharli; ishqor — o'yuvchi", "Benzin yonuvchan moddalarga kiradi."], ["Benzin — yonuvchan; simob — o'yuvchi; ishqor — zaharli", "Simob — zaharli, ishqor — o'yuvchi."], ["Benzin — zaharli; simob — yonuvchan; ishqor — portlovchi", "Hammasi noto'g'ri juftlangan."]]);
  q("g20", "c1_xavf_maxsus", L3, "Probirkadagi suyuqlikni qizdirishda qaysi qoidalarga amal qilinadi? 1) probirka og'zi o'zingizga qaratilmaydi; 2) himoya ko'zoynagi taqiladi; 3) yonuvchan modda olov yoniga qo'yiladi; 4) probirka og'zi o'rtoqlarga qaratilmaydi.",
    "1, 2 va 4", [["1, 2 va 3", "Yonuvchan modda olovdan uzoqqa qo'yiladi."], ["2, 3 va 4", "1-qoida ham to'g'ri, 3-qoida noto'g'ri."], ["Faqat 2", "1- va 4-qoidalar ham to'g'ri."]]);

  /* ===== 2-bob ===== */
  q("g21", "c2_agregat", L3, "Qaysi qatorda moddalarning agregat holatlari zarralar orasidagi tortishish kuchi ortib borish tartibida berilgan?", "Gaz → suyuq → qattiq",
    [["Qattiq → suyuq → gaz", "Bu kamayib borish tartibi."], ["Suyuq → gaz → qattiq", "Gazda tortishish eng kuchsiz."], ["Gaz → qattiq → suyuq", "Qattiq moddada kuch eng katta."]]);
  q("g22", "c2_nomlar", L3, "Quyidagi jarayonlardan qaysilarida zarralarning energiyasi kamayadi? 1) suyuqlanish; 2) kondensatlanish; 3) qotish; 4) qaynash.", "2 va 3",
    [["1 va 4", "Qizdirishda (suyuqlanish, qaynash) energiya ortadi."], ["1 va 2", "Suyuqlanishda energiya ortadi."], ["3 va 4", "Qaynashda energiya ortadi."]]);
  q("g23", "c2_zichlik", L3, "Massasi 540 g, hajmi 200 cm³ bo'lgan jismning zichligi qancha?", "2,7 g/cm³",
    [["740 g/cm³", "Qo'shmang: massa ÷ hajm."], ["0,37 g/cm³", "Hajmni massaga bo'lmang."], ["108 000 g/cm³", "Ko'paytirmang: bo'ling."]]);
  q("g24", "c2_zichlik", L3, "Zichligi 2,7 g/cm³ bo'lgan jismning massasi 81 g. Uning hajmi necha cm³?", "30 cm³",
    [["218,7 cm³", "Hajm = massa ÷ zichlik (81 ÷ 2,7)."], ["3 cm³", "81 ÷ 2,7 = 30."], ["0,033 cm³", "Teskarisini hisobladingiz."]]);
  q("g25", "c2_zichlik", L3, "Jismlarning zichligi: A — 0,8; B — 1,0; D — 2,7 g/cm³. Suvda (1 g/cm³) qaysilari cho'kadi?", "Faqat D",
    [["A va D", "A (0,8) suvdan yengil — qalqiydi."], ["Faqat A", "A qalqib turadi."], ["B va D", "B zichligi suvnikiga teng — cho'kmaydi (muallaq)."]]);
  q("g26", "c2_yangi_modda", L3, "Quyidagi jarayonlardan qaysi birida yangi modda hosil bo'ladi?", "Ko'mirning yonishi (uglerod oksidlari hosil bo'ladi)",
    [["Muzning erishi", "Muz va suv bir xil modda."], ["Suvning qaynashi", "Suv bug'i ham suv zarralaridan iborat."], ["Yodning sublimatlanishi", "Yod bug'i ham yod zarralaridan iborat."]]);
  q("g27", "c2_sxema", L3, "Qaysi qatorda «qattiq → suyuq», «suyuq → gaz», «gaz → suyuq», «suyuq → qattiq» jarayonlari ketma-ket to'g'ri nomlangan?", "Suyuqlanish, qaynash/bug'lanish, kondensatlanish, qotish",
    [["Qotish, kondensatlanish, qaynash, suyuqlanish", "Tartib teskari."], ["Suyuqlanish, kondensatlanish, bug'lanish, sublimatlanish", "Nomlar noto'g'ri tartibda."], ["Sublimatlanish, qaynash, qotish, suyuqlanish", "Qattiq → suyuq — suyuqlanish."]]);
  q("g28", "c2_qaynash", L3, "Qaynash va bug'lanish haqida qaysi hukmlar to'g'ri? 1) qaynash suyuqlikning butun hajmida sodir bo'ladi; 2) bug'lanish yuzada, qaynash haroratidan past haroratda ham bo'ladi; 3) bug'lanish faqat qaynash haroratida bo'ladi.", "1 va 2",
    [["2 va 3", "3-hukm noto'g'ri: bug'lanish past haroratda ham bo'ladi."], ["1 va 3", "3-hukm noto'g'ri."], ["Faqat 3", "U noto'g'ri hukm."]]);
  q("g29", "c2_suyuq", L3, "Gazni siqish mumkin, suyuqlikni esa siqib bo'lmaydi. Bu nimaga bog'liq?", "Gazda zarralar orasi katta; suyuqlikda zarralar bir-biriga yaqin va tortishadi",
    [["Gaz zarralari og'irroq", "Gazni siqish mumkinligi zarralar oralig'iga bog'liq."], ["Suyuqlik zarralari harakatsiz", "Suyuqlik zarralari tebranadi va aylanadi."], ["Gaz zarralari bir-biriga yopishgan", "Gaz zarralari tarqoq."]]);

  /* ===== 3-bob ===== */
  q("g30", "c3_molekula", L3, "H₂, H₂O, CO₂, O₃, CH₄ moddalar orasida oddiy moddalar nechta?", "2 ta (H₂ va O₃)",
    [["3 ta", "H₂O, CO₂ va CH₄ murakkab (ikki xil elementdan)."], ["1 ta", "O₃ ham faqat kislorod atomlaridan — oddiy modda."], ["4 ta", "Faqat H₂ va O₃ oddiy modda."]]);
  q("g31", "c3_formulalar", L3, "C₁₂H₂₂O₁₁ (saxaroza) formulasiga ko'ra molekula tarkibi qaysi javobda to'g'ri?", "3 xil element, jami 45 atom",
    [["3 xil element, jami 3 atom", "Indekslarni qo'shish kerak: 12 + 22 + 11."], ["3 xil element, jami 33 atom", "12 + 22 + 11 = 45."], ["12 xil element, jami 45 atom", "Elementlar 3 ta: C, H, O."]]);
  q("g32", "c3_nom_qoida", L3, "Al(NO₃)₃ formulasida jami nechta atom bor?", "13 ta (1 Al + 3 N + 9 O)",
    [["7 ta", "Qavs ichidagi atomlar 3 ga ko'paytiriladi."], ["10 ta", "O atomlari 9 ta, N — 3 ta, Al — 1 ta."], ["5 ta", "Qavs indeksi hisobga olinmagan."]]);
  q("g33", "c3_indeks", L3, "Ca(OH)₂ formulasida jami nechta atom bor?", "5 ta (1 Ca + 2 O + 2 H)",
    [["3 ta", "Qavs indeksi 2 ga ko'paytiradi."], ["4 ta", "Hamma atomlarni sanang."], ["6 ta", "Atomlar soni 5."]]);
  q("g34", "c3_metalloid", L3, "Uchinchi davr elementlari Na, Mg, Al, Si, P, S, Cl, Ar orasida qaysi biri metalloid?", "Si",
    [["Al", "Alyuminiy — metall."], ["P", "Fosfor — metallmas."], ["Ar", "Argon — inert metallmas."]]);
  q("g35", "c3_guruh_davr", L3, "Qaysi qatorda faqat metallmaslar (inert gazlar) berilgan?", "He, Ne, Ar",
    [["Li, Na, K", "Bular yumshoq metallar."], ["Na, Mg, Al", "Bular metallar."], ["Si, Na, He", "Na — metall, Si — metalloid."]]);
  q("g36", "c3_davr_xossa", L3, "Uchinchi davrda Na dan Ar ga qarab o'tilganda qaysi o'zgarish to'g'ri?", "Metallik xossalari kamayadi, metallmaslik ortadi, atom massasi ortadi",
    [["Metallik ortadi, atom massasi kamayadi", "Aksincha: metallik kamayadi, massa ortadi."], ["Metallik ham, massa ham kamayadi", "Atom massasi ortib boradi."], ["Hech narsa o'zgarmaydi", "Xossalar davr bo'ylab o'zgaradi."]]);
  q("g37", "c3_proporsional", L3, "Vodorod va kislorod massa bo'yicha 1 : 8 nisbatda birikadi. 10 g vodorod va 40 g kislorod aralashtirilsa, necha gramm suv hosil bo'ladi va qaysi modda ortib qoladi?", "45 g suv; 5 g vodorod ortib qoladi",
    [["50 g suv; hech narsa ortib qolmaydi", "40 g kislorodga faqat 5 g vodorod kerak."], ["45 g suv; 5 g kislorod ortib qoladi", "Kislorod to'liq sarflanadi, vodorod ortadi."], ["40 g suv; 10 g vodorod ortadi", "Suv massasi = 5 g + 40 g = 45 g."]]);
  q("g38", "c3_proporsional", L3, "Temir sulfidda 56 g temir 32 g oltingugurt bilan birikadi. 56 g temir va 40 g oltingugurt aralashmasi qizdirilsa, necha gramm temir sulfid hosil bo'ladi?", "88 g",
    [["96 g", "Ortiqcha oltingugurt (8 g) reaksiyaga kirishmaydi."], ["72 g", "Temir sulfid massasi 56 + 32 = 88."], ["56 g", "Temir sulfid temir massasidan ko'p."]]);
  q("g39", "c3_nom_jadval", L3, "N₂O, NaHCO₃, Na₂CO₃, FeS₂ moddalarining nomlari qaysi qatorda to'g'ri ketma-ketlikda berilgan?", "Diazot oksid, natriy gidrokarbonat, natriy karbonat, temir disulfid",
    [["Azot monooksid, natriy karbonat, natriy gidrokarbonat, temir sulfid", "N₂O da ikkita azot atomi — «di»; NaHCO₃ — gidrokarbonat."], ["Diazot oksid, natriy karbonat, natriy gidrokarbonat, temir disulfid", "NaHCO₃ — gidrokarbonat, Na₂CO₃ — karbonat."], ["Azot dioksid, natriy gidrokarbonat, natriy karbonat, temir monosulfid", "N₂O — diazot oksid, FeS₂ — disulfid."]]);
  q("g40", "c3_murakkab", L3, "Br₂, SO₂, CH₄, HCl, N₂ moddalar orasidan murakkab moddalarni toping.", "SO₂, CH₄ va HCl",
    [["Br₂ va N₂", "Bu oddiy moddalar."], ["SO₂ va N₂", "N₂ — oddiy modda."], ["Faqat HCl", "SO₂ va CH₄ ham murakkab."]]);
  q("g41", "c3_olinish2", L3, "Reaksiyalarni murakkab modda hosil qilish usuli bo'yicha mos qo'ying: a) magniy + kislorod; b) ammiak + vodorod xlorid; d) azot monooksidi + kislorod.", "a — oddiy + oddiy; b — murakkab + murakkab; d — murakkab + oddiy",
    [["a — murakkab + murakkab; b — oddiy + oddiy; d — murakkab + oddiy", "Magniy va kislorod ikkalasi oddiy modda."], ["a — oddiy + oddiy; b — murakkab + oddiy; d — murakkab + murakkab", "Ammiak va vodorod xlorid ikkalasi murakkab."], ["a — murakkab + oddiy; b — murakkab + murakkab; d — oddiy + oddiy", "Magniy ham, kislorod ham oddiy modda."]]);
  q("g42", "c3_belgi", L3, "Qaysi qatorda elementlarning kimyoviy belgilari to'g'ri yozilgan?", "Natriy — Na, kalsiy — Ca, temir — Fe, kumush — Ag",
    [["Natriy — N, kalsiy — K, temir — Te, kumush — Ku", "Bular noto'g'ri belgilar."], ["Natriy — Na, kalsiy — C, temir — Fe, kumush — Ag", "C — uglerodning belgisi."], ["Natriy — Na, kalsiy — Ca, temir — Fl, kumush — Sr", "Temir — Fe, kumush — Ag."]]);
  q("g43", "c3_atom_olcham", L3, "Atom, virus, bakteriya va odam sochi diametrlarini o'sish tartibida joylashtiring.", "Atom < virus < bakteriya < odam sochi",
    [["Virus < atom < bakteriya < soch", "Atom hammasidan kichik."], ["Atom < bakteriya < virus < soch", "Virus bakteriyadan kichik."], ["Soch < bakteriya < virus < atom", "Bu kamayish tartibi."]]);

  /* ===== 4-bob: jadval va shkalalar bo'yicha ===== */
  qi("t_41", "g44", "c4_jadval41", L3, "4.1-jadvalga ko'ra 50 cm³ ruxning massasi qancha?", "356,5 g",
    [["143 g", "Massa = zichlik × hajm: 7,13 × 50."], ["35,65 g", "Hajm 50 cm³ — natijani 10 ga kamaytirib yubordingiz."], ["3565 g", "7,13 × 50 = 356,5."]]);
  qi("t_41", "g45", "c4_jadval41", L3, "Jadvalga ko'ra xona haroratida (≈ 25 °C) suyuq holatda bo'lgan ikkita modda qaysi?", "Simob va brom",
    [["Xlor va brom", "Xlor xona haroratida gaz (qaynash −34 °C)."], ["Rux va simob", "Rux qattiq (suyuqlanish 419,5 °C)."], ["Vodorod va xlor", "Ikkalasi ham gaz."]]);
  qi("t_41", "g46", "c4_jadval41", L3, "Rux 500 °C da, simob −50 °C da qanday agregat holatda bo'ladi?", "Rux — suyuq, simob — qattiq",
    [["Rux — qattiq, simob — suyuq", "Rux 419,5 °C da suyuqlanadi, simob −38,8 °C da."], ["Ikkalasi ham suyuq", "−50 °C simobning suyuqlanish haroratidan past."], ["Rux — gaz, simob — qattiq", "Ruxning qaynash harorati 907 °C."]]);
  qi("t_41", "g47", "c4_jadval41", L3, "Brom 30 °C da qanday holatda bo'ladi?", "Suyuq (−7,2 °C dan yuqori, 58,8 °C dan past)",
    [["Qattiq", "30 °C suyuqlanish haroratidan (−7,2 °C) yuqori."], ["Gaz", "30 °C qaynash haroratidan (58,8 °C) past."], ["Aniqlab bo'lmaydi", "Haroratlar aniq belgilangan."]]);
  qi("t_41", "g48", "c4_jadval41", L3, "Jadvaldagi moddalardan qaysi biri suyuqlanish va qaynash harorati orasidagi eng keng oraliqda suyuq holatda bo'ladi?", "Platina",
    [["Rux", "Ruxda oraliq ≈ 488 °C, platinada ≈ 2057 °C."], ["Simob", "Simobda oraliq ≈ 395 °C."], ["Brom", "Bromda oraliq ≈ 66 °C."]]);
  qi("t_moos", "g49", "c4_moos", L3, "Moos shkalasiga ko'ra mis tanga (3,5) quyidagilardan qaysi mineralni tirnay oladi?", "Ohaktosh (3)",
    [["Fluorit (4)", "Fluorit tangadan qattiqroq."], ["Apatit (5)", "Apatit tangadan ancha qattiq."], ["Kvars (7)", "Kvars tangadan ancha qattiq."]]);
  qi("t_moos", "g50", "c4_moos", L3, "Shisha (5,5) bilan qaysi ikkita mineralni tirnash mumkin?", "Gips va fluorit",
    [["Kvars va topaz", "Bular shishadan qattiqroq (7 va 8)."], ["Apatit va ortoklaz", "Ortoklaz (6) shishadan qattiqroq."], ["Korund va olmos", "Bular juda qattiq (9 va 10)."]]);
  qi("t_moos", "g51", "c4_moos", L3, "Temir mix (4,5) quyidagi minerallardan qaysi birini tirnay olmaydi?", "Apatit (5)",
    [["Fluorit (4)", "4 < 4,5 — tirnaydi."], ["Ohaktosh (3)", "3 < 4,5 — tirnaydi."], ["Gips (2)", "2 < 4,5 — tirnaydi."]]);
  q("g52", "c4_metall_ishl", L3, "Elektr kabeli simi uchun material tanlashda qaysi xossalar muhim? 1) elektr o'tkazuvchanlik; 2) cho'ziluvchanlik; 3) kichik zichlik (yengillik); 4) shaffoflik.", "1, 2 va 3",
    [["1, 2 va 4", "Shaffoflik kerak emas, yengillik muhim."], ["2, 3 va 4", "Elektr o'tkazuvchanlik eng muhim."], ["Faqat 1", "Cho'ziluvchanlik va yengillik ham kerak."]]);
  q("g53", "c4_qotishma", L3, "Qotishmalar haqida qaysi javob to'g'ri?", "Po'lat — temir va uglerod; jez — mis va rux; bronza — mis va qalay qotishmasi",
    [["Po'lat — mis va rux; jez — temir va uglerod", "Bu moslik teskari."], ["Qotishma — sof metall", "Qotishma sof metall emas, aralashma."], ["Bronza — mis va rux qotishmasi", "Mis va rux — jez."]]);
  q("g54", "c4_plastmassa_ishl2", L3, "Qaysi qatorda plastmassa va uning qo'llanilishi to'g'ri juftlangan?", "PET — suv idishi; polikarbonat — motoshlem; PVX — bolalar o'yinchog'i",
    [["PET — motoshlem; polikarbonat — suv idishi", "Moslik teskari."], ["PVX — suv idishi; PET — o'yinchoq", "Moslik noto'g'ri."], ["Polikarbonat — o'yinchoq; PVX — shlem", "Moslik noto'g'ri."]]);

  /* ===== 5-bob ===== */
  q("g55", "ph_log", L3, "A eritmaning pH i 2, B niki 5. Qaysi javob to'g'ri?", "A eritma B dan 1000 marta kislotaliroq",
    [["A eritma B dan 3 marta kislotaliroq", "pH shkalasi logarifmik: 1 birlik = 10 marta."], ["B eritma A dan 1000 marta kislotaliroq", "pH kichik bo'lgan A kislotaliroq."], ["A eritma B dan 100 marta kislotaliroq", "Farq 3 birlik: 10×10×10 = 1000."]]);
  q("g56", "ph_log", L3, "pH 11 va pH 8 bo'lgan eritmalar haqida qaysi javob to'g'ri?", "pH 11 bo'lgani 1000 marta ishqoriyroq",
    [["pH 8 bo'lgani 1000 marta ishqoriyroq", "pH kattasi ishqoriyroq."], ["pH 11 bo'lgani 3 marta ishqoriyroq", "Shkala logarifmik."], ["Ikkalasi ham kislotali", "pH > 7 — ishqoriy."]]);
  q("g57", "neytrallanish", L3, "Kislotaga (pH 1) ishqor qo'shilganda pH ning o'zgarishi qaysi ketma-ketlikda to'g'ri?", "1 → 4 → 7 → 9",
    [["9 → 7 → 4 → 1", "Ishqor qo'shilganda pH ortadi."], ["1 → 7 → 4 → 9", "pH ketma-ket ortib boradi."], ["4 → 1 → 9 → 7", "pH tartibsiz o'zgarmaydi."]]);
  q("g58", "lakmus", L3, "Eritmaga qizil lakmus botirilganda rangi o'zgarmadi, ko'k lakmus botirilganda qizardi. Eritma qanday?", "Kislotali",
    [["Ishqoriy", "Ishqorda qizil lakmus ko'karadi."], ["Neytral", "Neytralda ko'k lakmus ham o'zgarmaydi."], ["Aniqlab bo'lmaydi", "Ko'k lakmusning qizarishi kislotani bildiradi."]]);
  qi("t_lakmus", "g59", "lakmus", L3, "Jadvalga ko'ra qaysi eritmada ikkala lakmus qog'ozi ham rangini o'zgartirmaydi?", "Neytral eritmada",
    [["Kislotali eritmada", "Kislotada ko'k lakmus qizaradi."], ["Ishqoriy eritmada", "Ishqorda qizil lakmus ko'karadi."], ["Hech qaysisida", "Neytral eritmada o'zgarmaydi."]]);
  qi("t_indikator", "g60", "osimlik_ind", L3, "Jadvalga ko'ra pH = 12 eritmada lakmus va fenolftalein qanday rangda bo'ladi?", "Lakmus — ko'k; fenolftalein — pushti-qizil",
    [["Lakmus — qizil; fenolftalein — rangsiz", "Bu kislotali muhitdagi ranglar."], ["Lakmus — ko'k; fenolftalein — rangsiz", "pH 12 da fenolftalein rangli."], ["Lakmus — qizil; fenolftalein — pushti", "pH 12 da lakmus ko'k."]]);
  qi("t_indikator", "g61", "osimlik_ind", L3, "Eritmada fenolftalein rangsiz, lakmus qizil. Eritma muhiti qanday?", "Kislotali (pH 7 dan ancha past)",
    [["Kuchli ishqoriy", "Ishqorda fenolftalein rangli, lakmus ko'k."], ["Neytral", "Neytralda lakmus qizil bo'lmaydi."], ["Aniqlab bo'lmaydi", "Ikkala indikator kislotali muhitni ko'rsatadi."]]);
  qi("t_ph", "g62", "ph_shkala", L3, "pH shkalasiga ko'ra yashil sohalar (taxminan 8–10) qaysi muhitga mos?", "Ishqoriy muhitga",
    [["Kuchli kislotali muhitga", "Kislotali muhit qizil-to'q sariq sohada."], ["Neytral muhitga", "Neytral pH 7 — sarg'ish-yashil."], ["Kuchsiz kislotali muhitga", "Kislotali muhit 7 dan past."]]);
  q("g63", "kislota_reaksiya", L3, "Qaysi reaksiyada gaz ajraladi?", "Nitrat kislota + kalsiy karbonat (CO₂ ajraladi)",
    [["Xlorid kislota + natriy gidroksid", "Tuz va suv hosil bo'ladi, gaz yo'q."], ["Sulfat kislota + kaliy gidroksid", "Neytrallanish: tuz va suv."], ["Kislota + ishqor (har qanday)", "Ishqor bilan gaz ajralmaydi."]]);
  q("g64", "kislota_reaksiya", L3, "Suyultirilgan xlorid kislota ruxga ta'sir etganda: 1) vodorod ajraladi; 2) gaz yondirilgan cho'pda «paq» etadi; 3) gaz ohakli suvni loyqalantiradi. Qaysi hukmlar to'g'ri?", "1 va 2",
    [["1 va 3", "Ohakli suvni CO₂ loyqalantiradi, vodorod emas."], ["2 va 3", "3-hukm CO₂ ga tegishli."], ["Faqat 3", "U vodorodga tegishli emas."]]);
  q("g65", "neytr_qollanish", L3, "Oshqozon shirasida kislotalilik oshganda, magniy gidroksidli tabletka (antatsid) qanday ta'sir qiladi?", "Kislotani neytrallab, pH ni oshiradi",
    [["Kislotalilikni yanada oshiradi", "Asos kislotani neytrallaydi."], ["pH ni kamaytiradi", "Neytrallanishda pH ortadi."], ["Hech qanday ta'sir qilmaydi", "Asos kislota bilan reaksiyaga kirishadi."]]);
  q("g66", "osimlik_ind", L3, "Siyohrang qizil karam ekstrakti eritmaga tomizilganda ko'k-yashil rang oldi. Eritma qanday?", "Ishqoriy",
    [["Kislotali", "Kislotada qizil-pushti rang beradi."], ["Neytral", "Neytralda siyohrang bo'lib qolardi."], ["Aniqlab bo'lmaydi", "Rang ishqoriy muhitni bildiradi."]]);
  q("g67", "asos", L3, "Quyidagi qatorlardan qaysi birida faqat ishqorlar berilgan?", "NaOH va KOH",
    [["HCl va H₂SO₄", "Bular kislotalar."], ["NaOH va HCl", "HCl — kislota."], ["KOH va H₂SO₄", "H₂SO₄ — kislota."]]);

  /* ===== 6-bob ===== */
  q("g68", "c6_eruv_asosiy", L3, "20 °C da osh tuzining eruvchanligi 36 g/100 g suv. 250 g suvda shu haroratda maksimal necha gramm tuz eriydi?", "90 g",
    [["36 g", "Bu 100 g suv uchun."], ["72 g", "Bu 200 g suv uchun."], ["144 g", "Suvni 250 g emas, 400 g deb hisobladingiz."]]);
  q("g69", "c6_eruv_asosiy", L3, "20 °C da 200 g suvga 80 g tuz solindi (eruvchanlik 36 g/100 g). Necha gramm tuz erimay qoladi?", "8 g",
    [["44 g", "200 g suvda 72 g eriydi: 80 − 72."], ["72 g", "72 g — eriydigan miqdor."], ["80 g", "Tuzning bir qismi eriydi."]]);
  q("g70", "c6_eritma_massa", L3, "Yuqoridagi tajribada (200 g suv + 80 g tuz, 20 °C) hosil bo'lgan eritmaning massasi qancha?", "272 g",
    [["280 g", "Erimay qolgan 8 g tuz eritmaga kirmaydi."], ["200 g", "Erigan tuz massasi ham qo'shiladi."], ["252 g", "Eritma = 200 + 72."]]);
  qi("g_eruv", "g71", "c6_grafik", L3, "Grafikka ko'ra qaysi moddaning eruvchanligi haroratga eng kam bog'liq?", "Natriy xlorid",
    [["Saxaroza", "Saxarozaniki harorat bilan keskin ortadi."], ["Kaliy nitrat", "Kaliy nitratniki keskin ortadi."], ["Ammoniy sulfat", "Ammoniy sulfat o'zgarishi natriy xloriddan ko'proq."]]);
  qi("g_eruv", "g72", "c6_grafik", L3, "Grafikka ko'ra 100 °C da moddalarni eruvchanlikning kamayishi bo'yicha to'g'ri joylashtiring.", "Saxaroza > kaliy nitrat > ammoniy sulfat > natriy xlorid",
    [["Natriy xlorid > ammoniy sulfat > kaliy nitrat > saxaroza", "Bu o'sish tartibi."], ["Kaliy nitrat > saxaroza > natriy xlorid > ammoniy sulfat", "Saxaroza eng yuqori."], ["Saxaroza > ammoniy sulfat > kaliy nitrat > natriy xlorid", "100 °C da kaliy nitrat ammoniy sulfatdan yuqori."]]);
  qi("t_61", "g73", "c6_jadval61", L3, "6.1-jadvalga ko'ra xona haroratida (≈ 25 °C) qaysi modda suyuq holatda?", "Suv",
    [["Natriy", "Natriy 98 °C da suyuqlanadi — xonada qattiq."], ["Xlor", "Xlor qaynashi −35 °C — xonada gaz."], ["Natriy xlorid", "801 °C da suyuqlanadi — xonada qattiq."]]);
  qi("t_61", "g74", "c6_doimiy", L3, "Nima uchun jadvalda natriy xlorid eritmasining suyuqlanish va qaynash harorati «turlicha» deb berilgan?", "Eritma aralashma: tarkibi o'zgaruvchan, shuning uchun harorati aniq emas",
    [["Eritma — oddiy modda", "Eritma aralashma, oddiy modda emas."], ["Eritma murakkab modda", "Eritma aralashma."], ["Jadvalda xato bor", "Aralashmaning harorati tarkibga bog'liq."]]);
  q("g75", "c6_magnit", L3, "Qum, osh tuzi va temir qirindisi aralashmasini ajratishning to'g'ri tartibi qaysi?", "Magnit bilan temirni ajratish → suvga solib filtrlash (qum) → filtratni bug'latish (tuz)",
    [["Bug'latish → magnit → filtrlash", "Avval magnit va filtrlash, so'ng bug'latish."], ["Filtrlash → bug'latish → magnit", "Temirni avval magnit bilan ajratish qulay."], ["Distillash → magnit → xromatografiya", "Bunday aralashma uchun bu usullar mos emas."]]);
  q("g76", "c6_filtrlash", L3, "Yog'och qipig'i, qum va ammoniy xlorid aralashmasi suvga solindi: qipiq suzadi, qum cho'kadi, ammoniy xlorid eriydi. Keyingi ajratish ishlari qaysi javobda to'g'ri?", "Qipiqni terib olish; qumni filtrlab ajratish; filtratni bug'latib ammoniy xloridni olish",
    [["Hammasini bug'latish", "Bug'latish faqat erigan moddani qoldiradi."], ["Distillash bilan qumni ajratish", "Qum filtrlash bilan ajratiladi."], ["Magnit bilan qipiqni ajratish", "Yog'och magnitga tortilmaydi."]]);
  q("g77", "c6_havo", L3, "Toza va quruq havoning hajmi bo'yicha 78% azot, 21% kislorod. 100 L havoda taxminan necha litr kislorod bor?", "21 L",
    [["78 L", "Bu azotning hajmi."], ["1 L", "Bu boshqa gazlarning hajmi."], ["50 L", "Havoning yarmi kislorod emas."]]);
  q("g78", "c6_havo_tarkib", L3, "200 L toza quruq havoda azotning hajmi taxminan qancha?", "156 L",
    [["42 L", "Bu kislorodning hajmi (21%)."], ["78 L", "Bu 100 L havo uchun."], ["100 L", "Azot havoning yarmi emas, 78%."]]);
  q("g79", "c6_fraksiyali", L3, "Neft fraksiyalari, siyohdagi bo'yoqlar va tuz eritmasidan toza suv olish uchun ketma-ket qaysi usullar qo'llanadi?", "Fraksiyali distillash; xromatografiya; distillash",
    [["Filtrlash; bug'latish; xromatografiya", "Neft va siyoh filtrlash bilan ajratilmaydi."], ["Xromatografiya; filtrlash; distillash", "Neft xromatografiya bilan ajratilmaydi."], ["Bug'latish; distillash; filtrlash", "Siyoh bo'yoqlari xromatografiya bilan ajratiladi."]]);
  q("g80", "c6_temir_olt", L3, "Temir va oltingugurt aralashmasi hamda temir sulfid haqida qaysi hukmlar to'g'ri? 1) aralashmadan temirni magnit bilan ajratish mumkin; 2) temir sulfiddan temirni magnit bilan ajratib bo'lmaydi; 3) temir sulfid aralashma.", "1 va 2",
    [["2 va 3", "Temir sulfid aralashma emas, murakkab modda."], ["1 va 3", "3-hukm noto'g'ri."], ["Faqat 3", "U noto'g'ri hukm."]]);
  q("g81", "c6_eruv_harorat", L3, "Issiq joyda turgan gazli ichimlik ochilganda, sovuqda turganiga qaraganda ko'proq gaz pufakchalari chiqadi. Nima uchun?", "Harorat ortganda gazning (CO₂) eruvchanligi kamayadi",
    [["Harorat ortganda gazning eruvchanligi ortadi", "Gazlarda aksincha: harorat ortsa kamayadi."], ["Issiq suv ko'proq gaz eritadi", "Sovuq suv ko'proq gaz eritadi."], ["Pufakchalar suvdan hosil bo'ladi", "Pufakchalar erigan gazdan."]]);
})();
