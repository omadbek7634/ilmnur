/* ILMNUR — 7-sinf Kimyo, 5-bob "Kislotalar va asoslar" (76–90-betlar)
   Barcha savollar va izohlar oldindan yozilgan, tekshirilgan. AI ishlatilmaydi.
   rect = [x, y, eni, bo'yi] — sahifa o'lchamining foizlarida (marker joyi). */

window.ILMNUR = (function () {
  const book = { title: "Kimyo, 7-sinf", firstPage: 1, lastPage: 116 };
  const chapters = [
    { n: 1, title: "Kimyo faniga kirish" }, { n: 2, title: "Moddaning tuzilishi" }, { n: 3, title: "Kimyoviy elementlar. Oddiy va murakkab moddalar" },
    { n: 4, title: "Moddalar va ularning xossalari" }, { n: 5, title: "Kislotalar va asoslar" }, { n: 6, title: "Aralashmalar" }];
  /* kitob mundarijasi: [bet, bo'lim raqami, nomi, bob] */
  const toc = [
    [1, "1", "Kimyo faniga kirish", 1], [2, "1.1", "Kimyo fani nimani o'rganadi?", 1], [3, "1.2", "Tadqiqotchilikka xos xususiyatlar", 1], [4, "1.3", "Kimyo fanini o'rganishda ilmiy tadqiqot metodlari", 1], [9, "1.4", "Kimyo laboratoriyasida texnika xavfsizligi qoidalari", 1], [11, "1.5", "Kimyo laboratoriyasida foydalaniladigan jihozlar", 1],
    [14, "2", "Moddaning tuzilishi", 2], [15, "2.1", "Moddaning tuzilishi", 2], [19, "2.2", "Modda holatlarining o'zgarishi", 2],
    [27, "3", "Kimyoviy elementlar. Oddiy va murakkab moddalar", 3], [28, "3.1", "Kimyoviy elementlar", 3], [31, "3.2", "Atom va molekula", 3], [34, "3.3", "Metall va metallmaslar", 3], [37, "3.4", "Davriy jadval", 3], [39, "3.5", "Murakkab moddalar", 3], [44, "3.6", "Murakkab moddalarning xossalari", 3], [46, "3.7", "Murakkab moddalarning olinishi", 3],
    [52, "4", "Moddalar va ularning xossalari", 4], [53, "4.1", "Moddalarning fizik xossalari", 4], [59, "4.2", "Metall va metallmaslarning fizik xossalari", 4], [62, "4.3", "Kundalik hayotda foydalaniladigan moddalar va ularning xossalari", 4],
    [75, "5", "Kislotalar va asoslar", 5], [76, "5.1", "Kislotalar", 5], [80, "5.2", "Asoslar", 5], [83, "5.3", "Indikatorlar", 5], [85, "5.4", "pH ko'rsatkichi", 5], [88, "5.5", "Neytrallanish reaksiyasi", 5],
    [94, "6", "Aralashmalar", 6], [95, "6.1", "Aralashmalar", 6], [99, "6.2", "Oddiy moddalar, murakkab moddalar va aralashmalarni o'zaro farqlash", 6], [101, "6.3", "Aralashmalarni ajratish", 6], [108, "6.4", "Eritmalar", 6], [110, "6.5", "Eruvchanlik", 6], [114, "T", "Tayanch tushunchalar", 6]
  ];

  /* ---------- TUSHUNCHALAR ---------- */
  const concepts = [
    { id: "kislota", title: "Kislota nima", section: "5.1", page: 76, rect: [8, 9, 84, 6],
      note: "Kislotalar — suvda eriydigan va ma'lum xususiyatlarga ega eritmalar hosil qiluvchi moddalar.",
      steps: [
        "Kislota — modda sinfi. Uning suvdagi eritmasi nordon ta'mga ega bo'ladi va kislota eritmasi deyiladi.",
        "Misollar: limon, karbonat, xlorid, sulfat va nitrat kislotalar.",
        "Nordon ta'm — kislotalarning xossalaridan biri, lekin kimyo laboratoriyasida hech qachon ta'mi tatib ko'rilmaydi."],
      remember: "Kislota = suvda eriydigan modda sinfi, eritmasi nordon." },
    { id: "kislota_tabiat", title: "Kislotalar atrofimizda", section: "5.1", page: 77, rect: [4, 20, 92, 35],
      note: "Kislotalar oziq-ovqatda, yomg'ir suvida va tirik organizmlarda uchraydi.",
      steps: [
        "Oziq-ovqatda: limon kislotasi (sitrus), sirka (etan) kislotasi, sut kislotasi (yogurt), olma, vino kislotasi (uzum), karbonat kislota (gazli ichimlik).",
        "Tirik organizmda: chumoli kislotasi (chumoli va ari chaqqanda), xlorid kislota (oshqozon shirasida, mikroblarni o'ldiradi), sut kislotasi (tish orasidagi bakteriyalar ishlab chiqaradi, kariesga olib keladi).",
        "Yomg'ir suvi havodagi karbonat angidrid erishi tufayli biroz kislotali. Oltingugurt dioksidi va azot oksidlari erisa — kislotali yomg'ir hosil bo'ladi."],
      remember: "Chumoli — chumoli kislotasi; oshqozon — xlorid kislota; tish kariesi — sut kislotasi." },
    { id: "xavfsizlik", title: "Xavfsizlik qoidalari", section: "5.1–5.2", page: 77, rect: [54, 62, 38, 24],
      note: "Kislota va ishqorlar bilan ishlashda xavfsizlik qoidalariga qat'iy amal qilinadi.",
      steps: [
        "Himoya ko'zoynaklari va qo'lqoplardan foydalaniladi.",
        "Eritma tomizg'ich (kislota) yoki pipeta (ishqor) yordamida tomiziladi.",
        "Eritma og'izga tushsa — darhol ko'p suv bilan chayiladi; teri yoki kiyimga tushsa — ko'p suv bilan yuviladi. Ikkala holatda ham o'qituvchiga xabar beriladi.",
        "Laboratoriyadagi moddalarning ta'mi tatib ko'rilmaydi."],
      remember: "Himoya vositasi → ko'p suv → o'qituvchiga xabar." },
    { id: "kislota_xossa", title: "Kislotalarning umumiy xossalari", section: "5.1", page: 80, rect: [12, 39, 80, 23],
      note: "Ko'pchilik kislotalar: kuydiruvchi, nordon, indikator rangini o'zgartiradi, elektr tokini o'tkazadi.",
      steps: [
        "Kuydiruvchi (korroziya): ko'p materiallarni va teri to'qimasini yemiradi.",
        "Nordon ta'mga ega.",
        "Indikator qog'ozi rangini qizartiradi.",
        "Elektr tokini yaxshi o'tkazadi — shu sababli sulfat kislota eritmasi avtomobil akkumulyatorida ishlatiladi."],
      remember: "Kislota: nordon, kuydiradi, indikatorni qizartiradi, tok o'tkazadi." },
    { id: "kislota_reaksiya", title: "Kislotalarning reaksiyalari", section: "5.1", page: 79, rect: [36, 21, 58, 66],
      note: "Kislota ishqor, karbonat va ayrim metallar bilan reaksiyaga kirishadi.",
      steps: [
        "Kislota + ishqor → tuz + suv (masalan, HCl + NaOH → natriy xlorid + suv).",
        "Kislota + karbonat → tuz + suv + uglerod dioksid. CO₂ ohakli suvni loyqalantiradi (oq cho'kma).",
        "Kislota + ayrim metallar → tuz + vodorod (masalan, HCl + rux). Vodorod yondirilgan cho'p yaqinlashtirilganda «paq» etadi."],
      remember: "Ishqor → tuz+suv; karbonat → tuz+suv+CO₂; metall → tuz+H₂." },
    { id: "asos", title: "Asos va ishqor nima", section: "5.2", page: 80, rect: [8, 70, 86, 12],
      note: "Tarkibida metall atomi va gidroksil (OH) guruhi bo'lgan murakkab moddalar — asoslar. Suvda yaxshi eriydiganlari — ishqorlar.",
      steps: [
        "Asos = metall atomi + OH guruhi (gidroksid).",
        "Asoslarning ba'zilari suvda yaxshi eriydi — ularni ishqorlar deyiladi: NaOH, KOH.",
        "Kalsiy gidroksid va ammoniy gidroksid ham asoslarga misol. Magniy gidroksid ovqat hazm qilishga yordam beruvchi tabletkalarda (antatsidlar) bo'ladi."],
      remember: "Asos — metall + OH. Suvda eriydigan asos — ishqor." },
    { id: "ishqor_xossa", title: "Ishqorlarning umumiy xossalari", section: "5.2", page: 82, rect: [10, 68, 66, 20],
      note: "Ishqorlar o'yuvchi, achchiq, sovun kabi sirpanadi, indikatorni ko'k qiladi, tok o'tkazadi.",
      steps: [
        "O'yuvchi — teri va to'qimalarni yemiradi (shuning uchun kaustik soda deb ataladi).",
        "Achchiq ta'mga ega, ushlaganda sovun kabi sirpanadi.",
        "Universal indikator qog'ozini ko'k rangga bo'yaydi.",
        "Elektr tokini yaxshi o'tkazadi (batareyalarda KOH ishlatiladi).",
        "Kislotalar bilan reaksiyaga kirishib, tuz va suv hosil qiladi."],
      remember: "Ishqor: sirpanchiq, achchiq, indikator ko'k, kislotani neytrallaydi." },
    { id: "indikator", title: "Indikator nima", section: "5.3", page: 83, rect: [4, 36, 62, 12],
      note: "Indikator — eritmaning kislotali yoki ishqoriyligiga qarab rangi o'zgaradigan bo'yoq yoki bo'yoqlar aralashmasi.",
      steps: [
        "Indikator eritma muhitini «ko'rsatadi»: rang o'zgarishi muhit haqida xabar beradi.",
        "Lakmus — indikatorlardan biri; u lishayniklardan olinadi.",
        "Neytral eritma (masalan, natriy xlorid eritmasi) kislotali ham, ishqoriy ham emas."],
      remember: "Indikator rangi muhitga qarab o'zgaradi." },
    { id: "lakmus", title: "Lakmus rangining o'zgarishi", section: "5.3", page: 83, rect: [3, 54, 91, 21],
      note: "Kislotada ko'k lakmus qizaradi; ishqorda qizil lakmus ko'karadi; neytralda ikkalasi o'zgarmaydi.",
      steps: [
        "Kislota: qizil lakmus o'zgarmaydi, ko'k lakmus → qizil.",
        "Ishqor: qizil lakmus → ko'k, ko'k lakmus o'zgarmaydi.",
        "Neytral: ikkala lakmus ham o'zgarmaydi.",
        "Shuning uchun faqat bitta lakmus o'zgarmasa, to'liq xulosa chiqarib bo'lmaydi — ikkinchisi bilan tekshirish kerak."],
      remember: "Kislota qizartiradi, ishqor ko'kartiradi, neytral o'zgartirmaydi." },
    { id: "osimlik_ind", title: "O'simlik ekstraktlari — indikator", section: "5.3", page: 84, rect: [14, 15, 80, 29],
      note: "Ba'zi o'simliklar (qizil karam, rayhon, yalpiz...) kislotali va ishqoriy muhitda turli rang beradi, shuning uchun indikator bo'la oladi.",
      steps: [
        "Indikator bo'lishi uchun ekstrakt kislotali va ishqoriy eritmada turli rang berishi kerak.",
        "Rayhon: ekstrakt qizil → kislotada pushti, ishqorda sariq.",
        "Tirnoqgul: hamma muhitda sariq — indikator bo'la olmaydi.",
        "Qizil karamdan oddiy usulda indikator tayyorlash mumkin: maydalab, suv bilan ekstraktini ajratib olish."],
      remember: "Rang kislotada va ishqorda farq qilsa — o'simlik indikator bo'ladi." },
    { id: "ph_shkala", title: "pH ko'rsatkichi va shkalasi", section: "5.4", page: 85, rect: [4, 47, 64, 11],
      note: "pH 0 dan 14 gacha. pH=7 neytral, pH<7 kislotali, pH>7 ishqoriy.",
      steps: [
        "pH — eritmaning kislotali yoki ishqoriy ekanini ko'rsatuvchi kattalik, 0 dan 14 gacha bo'ladi.",
        "Distillangan suv va neytral eritmalarda pH = 7.",
        "pH < 7 → kislotali; pH > 7 → ishqoriy.",
        "Eritma qanchalik kislotali bo'lsa, pH shunchalik kichik; qanchalik ishqoriy bo'lsa, shunchalik katta."],
      remember: "7 — neytral; 7 dan past — kislotali; 7 dan baland — ishqoriy." },
    { id: "ph_log", title: "pH shkalasi — logarifmik", section: "5.4", page: 85, rect: [7, 59, 69, 32],
      note: "pH ning har bir birlik farqi kislotalik (ishqoriylik)da 10 marta farqni bildiradi.",
      steps: [
        "pH shkalasi logarifmik: 1 birlik farq = 10 marta farq.",
        "pH 1 eritma pH 2 dan 10 marta, pH 3 dan 100 marta kislotaliroq.",
        "2 birlik farq = 10 × 10 = 100 marta. (Farqni «2 marta» deb o'ylash xato — bu chiziqli shkala bo'lardi.)",
        "Ishqoriy tomonda ham shunday: pH 10 eritma pH 8 dan 100 marta ishqoriyroq."],
      remember: "Farq 1 → 10 marta; farq 2 → 100 marta; farq 3 → 1000 marta." },
    { id: "ph_olchash", title: "pH ni o'lchash", section: "5.4", page: 87, rect: [4, 6, 60, 15],
      note: "Universal indikator turli indikatorlar aralashmasi, rangi pH ga qarab o'zgaradi. pH-metr pH ni tez va aniq o'lchaydi.",
      steps: [
        "Universal indikator — turli indikatorlar aralashmasi. Rangi eritmaning pH iga bog'liq.",
        "Universal indikator qog'ozi eritmaga botiriladi, rangi pH solishtirma rang jadvali bilan taqqoslanadi.",
        "pH ni tez va aniq o'lchash uchun pH-metrdan foydalaniladi."],
      remember: "Rang jadvali — taxminiy, pH-metr — tez va aniq." },
    { id: "neytrallanish", title: "Neytrallanish reaksiyasi", section: "5.5", page: 89, rect: [6, 40, 84, 18],
      note: "Kislota va ishqor o'zaro ta'sirlashib, tuz va suv hosil qiladi. pH 7 ga yaqinlashadi.",
      steps: [
        "Kislota + ishqor → tuz + suv.",
        "Kislotaga ishqor tomchilab qo'shilsa, kislotalik kamayadi, pH ortadi.",
        "To'liq neytrallanganda pH = 7, hosil bo'lgan eritma neytral bo'ladi.",
        "Ishqor qo'shish davom ettirilsa, eritma ishqoriy bo'ladi (pH > 7)."],
      remember: "Kislota + ishqor → tuz + suv; pH → 7." },
    { id: "neytr_qollanish", title: "Neytrallanishning qo'llanilishi", section: "5.5", page: 90, rect: [5, 13, 90, 78],
      note: "Neytrallanish havo ifloslanishini kamaytirishda, tish pastasida, tuproq va suv havzalari kislotaliligini kamaytirishda qo'llaniladi.",
      steps: [
        "Elektrostansiya chiqindilaridagi oltingugurt dioksidi ohak, ohaktosh yoki natriy gidroksid bilan neytrallanadi.",
        "Tish pastasi pH ≈ 8 — kuchsiz ishqoriy; og'izdagi kislotani neytrallab, kariesning oldini oladi.",
        "Kislotali tuproq va suv havzalariga kalsiy karbonat (ohaktosh) yoki so'ndirilgan ohak qo'shiladi."],
      remember: "Zararli kislotani ishqoriy modda bilan neytrallaymiz." }
  ];

  /* ---------- SAVOLLAR ----------
     q(id, concept, daraja, matn, to'g'ri, [[noto'g'ri variant, nima uchun xato, (boshqa tushuncha)]...], izoh) */
  const Q = [];
  function q(id, c, lvl, text, ok, wrongs, expl) {
    Q.push({ id, c, lvl, text, options: [{ t: ok, ok: true }].concat(wrongs.map(w => ({ t: w[0], why: w[1], c: w[2] || c }))), expl: expl || "" });
  }

  /* kislota */
  q("q01", "kislota", 1, "Kislotalar nima?",
    "Suvda eriydigan va ma'lum xususiyatlarga ega eritmalar hosil qiluvchi moddalar",
    [["Faqat nordon ta'mli oziq-ovqatlar", "Nordon ta'm kislotaning xossalaridan biri, lekin kislota modda sinfi — laboratoriyada ta'mi tatib ko'rilmaydi."],
     ["Tarkibida metall atomi va OH guruhi bo'lgan moddalar", "Bu asosning ta'rifi.", "asos"],
     ["Sovun kabi sirpanadigan moddalar", "Sirpanchiqlik ishqorlarning xossasi.", "ishqor_xossa"]],
    "Kislotalar suvda eriydi va kislota eritmasini hosil qiladi.");
  q("q02", "kislota", 1, "Quyidagilardan qaysi biri kislotaga misol bo'la oladi?",
    "Limon kislotasi",
    [["Natriy gidroksid", "NaOH — ishqor (asos).", "asos"], ["Kaliy gidroksid", "KOH — ishqor.", "asos"], ["Magniy gidroksid", "Mg(OH)₂ — asos, antatsid tabletkalarda bo'ladi.", "asos"]]);

  /* kislota_tabiat */
  q("q03", "kislota_tabiat", 1, "Chumoli chaqqanda teriga qaysi kislota tushadi?",
    "Chumoli kislotasi",
    [["Xlorid kislota", "Xlorid kislota oshqozon shirasida bo'ladi."], ["Sut kislotasi", "Sut kislotasi tish orasidagi bakteriyalar ishlab chiqaradi."], ["Sirka kislotasi", "Sirka kislotasi oziq-ovqatda (sirka) uchraydi."]]);
  q("q04", "kislota_tabiat", 1, "Oshqozonda ishlab chiqariladigan va yegulik tarkibidagi mikroblarni o'ldiradigan kislota qaysi?",
    "Xlorid kislota",
    [["Sut kislotasi", "Sut kislotasi tishlarda kariesga sabab bo'ladi."], ["Chumoli kislotasi", "Chumoli kislotasi chumoli va ari chaqishida uchraydi."], ["Sulfat kislota", "Sulfat kislota akkumulyatorlarda ishlatiladi."]]);
  q("q05", "kislota_tabiat", 2, "Kislotali yomg'ir havoga qaysi moddalar tushishi natijasida hosil bo'ladi?",
    "Oltingugurt dioksidi va azot oksidlari",
    [["Faqat kislorod", "Kislorod havoning tabiiy tarkibiy qismi.", "kislota_tabiat"],
     ["Vodorod va geliy", "Bular yomg'irni kislotali qilmaydi.", "kislota_tabiat"],
     ["Faqat suv bug'i", "Suv bug'i o'zi kislota hosil qilmaydi.", "kislota_tabiat"]],
    "Karbonat angidrid yomg'irni biroz kislotali qiladi; oltingugurt dioksidi va azot oksidlari esa kislotali yomg'ir hosil qiladi.");
  q("q06", "kislota_tabiat", 2, "To'g'ri yoki noto'g'ri: toza yomg'ir ham biroz kislotali, chunki havodagi karbonat angidrid unda eriydi.",
    "To'g'ri",
    [["Noto'g'ri", "Havodagi karbonat angidrid yomg'ir suvida eriganda biroz kislota hosil bo'ladi."]]);

  /* xavfsizlik */
  q("q07", "xavfsizlik", 1, "Kislota og'zingizga tushib ketsa, nima qilish kerak?",
    "Darhol ko'p miqdordagi suv bilan chayish va o'qituvchiga xabar berish",
    [["Hech narsa qilmay, darsni davom ettirish", "Kislota to'qimalarni yemiradi — darhol chayish va xabar berish shart."],
     ["Ishqor eritmasi bilan chayish", "Kuchli ishqor ham o'yuvchi — o'zboshimchalik bilan neytrallash xavfli. Faqat ko'p suv."],
     ["Uyga borgach aytish", "Hodisa haqida o'qituvchiga darhol xabar berish kerak."]]);
  q("q08", "xavfsizlik", 1, "To'g'ri yoki noto'g'ri: laboratoriyada kislota eritmasining ta'mini tatib ko'rish mumkin.",
    "Noto'g'ri",
    [["To'g'ri", "Laboratoriyada moddalarni tatib ko'rish mumkin emas; konsentrlangan kislotalar juda xavfli."]]);

  /* kislota_xossa */
  q("q09", "kislota_xossa", 1, "Quyidagi xossalardan qaysi biri kislotalarga xos?",
    "Nordon ta'mga ega",
    [["Sovun kabi sirpanadi", "Bu ishqorning xossasi.", "ishqor_xossa"],
     ["Elektr tokini o'tkazmaydi", "Kislota eritmalari tokni yaxshi o'tkazadi."],
     ["Universal indikatorni ko'k qiladi", "Ko'k rang ishqoriy muhitda; kislotada indikator qizaradi.", "lakmus"]]);
  q("q10", "kislota_xossa", 2, "Sulfat kislota eritmasi avtomobil akkumulyatorini tayyorlashda nima uchun ishlatiladi?",
    "Elektr tokini yaxshi o'tkazadi",
    [["Nordon ta'mi uchun", "Ta'mning akkumulyatorga aloqasi yo'q."],
     ["Sirpanchiq bo'lgani uchun", "Sirpanchiqlik ishqorlarga xos.", "ishqor_xossa"],
     ["Indikator rangini o'zgartirgani uchun", "Bu xossa akkumulyator ishiga aloqador emas.", "indikator"]]);
  q("q11", "kislota_xossa", 2, "To'g'ri yoki noto'g'ri: kislotalar ko'plab materiallar bilan reaksiyaga kirishib, ularning yemirilishiga sabab bo'ladi.",
    "To'g'ri",
    [["Noto'g'ri", "Kislotalar korroziya hosil qiladi, teriga ham ta'sir qiladi."]]);

  /* kislota_reaksiya */
  q("q12", "kislota_reaksiya", 1, "Suyultirilgan xlorid kislota rux bilan reaksiyaga kirishganda qaysi gaz hosil bo'ladi?",
    "Vodorod",
    [["Uglerod dioksid", "Uglerod dioksid kislota karbonat bilan reaksiyaga kirishganda hosil bo'ladi."], ["Kislorod", "Kislorod hosil bo'lmaydi."], ["Azot", "Azot hosil bo'lmaydi."]]);
  q("q13", "kislota_reaksiya", 2, "Nitrat kislota kalsiy karbonat bilan reaksiyaga kirishsa, qaysi mahsulotlar hosil bo'ladi?",
    "Kalsiy nitrat, suv va uglerod dioksid",
    [["Kalsiy nitrat va vodorod", "Vodorod kislota metall bilan reaksiyaga kirishganda hosil bo'ladi."],
     ["Kalsiy nitrat va suv", "Bu ishqor bilan neytrallanishdagi mahsulotlar.", "neytrallanish"],
     ["Faqat uglerod dioksid", "Tuz va suv ham hosil bo'ladi."]]);
  q("q14", "kislota_reaksiya", 2, "Uglerod dioksid gazini qanday aniqlash mumkin?",
    "Ohakli suvdan o'tkazish: suv loyqalanadi, oq cho'kma hosil bo'ladi",
    [["Yondirilgan cho'p yaqinlashtirilganda «paq» etadi", "Bu vodorodni aniqlash usuli.", "kislota_reaksiya"],
     ["Universal indikatorga botirish", "Indikator gazni emas, muhitni ko'rsatadi."],
     ["Hidiga qarab", "Uglerod dioksid rangsiz va hidsiz."]]);

  /* asos */
  q("q15", "asos", 1, "Tarkibida metall atomi va gidroksil (OH) guruhi bo'lgan murakkab moddalar qanday ataladi?",
    "Asoslar",
    [["Kislotalar", "Kislotalar suvda eriydigan boshqa modda sinfi.", "kislota"], ["Indikatorlar", "Indikator — rangi o'zgaradigan bo'yoq.", "indikator"], ["Neytral moddalar", "Bu ta'rif asoslarga tegishli."]]);
  q("q16", "asos", 1, "Quyidagilardan qaysi biri ishqor?",
    "Natriy gidroksid",
    [["Limon kislotasi", "Limon kislotasi — kislota.", "kislota"], ["Xlorid kislota", "HCl — kislota.", "kislota"], ["Sulfat kislota", "H₂SO₄ — kislota.", "kislota"]]);
  q("q17", "asos", 2, "Ovqat hazm qilishga yordam beruvchi tabletkalar (antatsidlar) tarkibida qaysi asos bo'ladi?",
    "Magniy gidroksid",
    [["Natriy gidroksid", "NaOH — o'yuvchi, tozalovchi vositalarda ishlatiladi; tabletkada bo'lmaydi."],
     ["Kaliy gidroksid", "KOH — bo'yoq tozalovchi vositalarda ishlatiladi."],
     ["Xlorid kislota", "Xlorid kislota — kislota; u oshqozon shirasida bor.", "kislota_tabiat"]]);

  /* ishqor_xossa */
  q("q18", "ishqor_xossa", 1, "Quyidagilardan qaysi biri ishqorlarga xos xossa?",
    "Sovun kabi sirpanadi",
    [["Nordon ta'mga ega", "Nordon ta'm kislotaga xos.", "kislota_xossa"],
     ["Elektr tokini o'tkazmaydi", "Ishqor eritmalari tokni yaxshi o'tkazadi."],
     ["Ko'k lakmus qizaradi", "Ko'k lakmus kislotada qizaradi.", "lakmus"]]);
  q("q19", "ishqor_xossa", 1, "Ishqoriy eritmada universal indikator qog'ozi qanday rangga o'zgaradi?",
    "Ko'k rangga",
    [["Qizil rangga", "Qizil rang kislotali muhitga xos.", "kislota_xossa"], ["O'zgarmaydi", "Ishqorda indikator rangi o'zgaradi."], ["Sariq rangga", "Sariq — neytral/kuchsiz muhit rangi, ishqorda ko'k bo'ladi."]]);
  q("q20", "ishqor_xossa", 2, "Nima uchun ishqorlar bilan ishlaganda xavfsizlik qoidalariga qat'iy amal qilinadi?",
    "Ular o'yuvchi: teri va to'qimalarni yemiradi",
    [["Ular juda tez bug'lanib ketadi", "Xavfning sababi bug'lanish emas, o'yuvchi xossa."],
     ["Ular rangini o'zgartiradi", "Rang o'zgarishi xavfli emas."],
     ["Ular kislotaga aylanadi", "Ishqor kislotaga aylanmaydi."]]);

  /* indikator */
  q("q21", "indikator", 1, "Indikator nima?",
    "Eritmaning kislotali yoki ishqoriyligiga qarab rangini o'zgartiradigan bo'yoq yoki bo'yoqlar aralashmasi",
    [["Eritmaning massasini o'lchaydigan asbob", "Indikator bo'yoq, asbob emas."],
     ["Kislotani neytrallovchi modda", "Neytrallovchi modda — ishqor.", "neytrallanish"],
     ["Faqat kislotalarda rangi o'zgaradigan modda", "Indikator ishqorda ham rang o'zgartiradi."]]);
  q("q22", "indikator", 1, "Lakmus bo'yoqlari qayerdan olinadi?",
    "Lishayniklardan",
    [["Qizil karamdan", "Qizil karam ekstrakti ham indikator, lekin lakmus lishayniklardan olinadi."], ["Neftdan", "Lakmus tabiiy — lishayniklardan olinadi."], ["Osh tuzidan", "Osh tuzi indikator emas."]]);

  /* lakmus */
  q("q23", "lakmus", 1, "Ko'k lakmus qog'ozi eritmaga botirilganda qizil rangga o'tdi. Eritma qanday?",
    "Kislotali",
    [["Ishqoriy", "Ishqorda ko'k lakmus o'zgarmaydi; qizil lakmus ko'karadi."], ["Neytral", "Neytral eritmada lakmus rangi o'zgarmaydi."], ["Aniqlab bo'lmaydi", "Bu natija kislotali ekanini ko'rsatadi."]]);
  q("q24", "lakmus", 1, "Qizil lakmus qog'ozi eritmada ko'k rangga o'tdi. Eritma qanday?",
    "Ishqoriy",
    [["Kislotali", "Kislotada qizil lakmus o'zgarmaydi.", "lakmus"], ["Neytral", "Neytralda lakmus o'zgarmaydi."], ["Kuchli kislotali", "Qizil lakmus kislotada rang o'zgartirmaydi."]]);
  q("q25", "lakmus", 2, "Natriy xlorid eritmasiga qizil va ko'k lakmus botirildi. Nima kuzatiladi?",
    "Ikkalasi ham rangini o'zgartirmaydi",
    [["Qizil lakmus ko'karadi", "Bu faqat ishqorda bo'ladi."], ["Ko'k lakmus qizaradi", "Bu faqat kislotada bo'ladi."], ["Ikkalasi ham qizaradi", "Bunday natija bo'lmaydi."]],
    "Natriy xlorid eritmasi neytral: kislotali ham, ishqoriy ham emas.");
  q("q26", "lakmus", 3, "Eritmaga qizil lakmus botirildi, rangi o'zgarmadi. Qanday xulosa chiqarish mumkin?",
    "Eritma kislotali yoki neytral bo'lishi mumkin, lekin ishqoriy emas",
    [["Eritma kislotali", "Qizil lakmus kislotada ham, neytralda ham o'zgarmaydi — ko'k lakmus bilan ham tekshirish kerak."],
     ["Eritma ishqoriy", "Ishqorda qizil lakmus ko'karadi."],
     ["Eritma neytral", "Kislotali bo'lishi ham mumkin — ikkinchi lakmus kerak."]]);

  /* osimlik_ind */
  q("q27", "osimlik_ind", 2, "Rayhon ekstrakti (qizil rangli) kislotali eritmada qanday rangga o'tadi?",
    "Pushti",
    [["Sariq", "Sariq rang ishqoriy eritmada.", "osimlik_ind"], ["Yashil", "Rayhon ekstrakti yashil rang bermaydi.", "osimlik_ind"], ["Rangi o'zgarmaydi", "Rayhon ekstrakti kislotada rang o'zgartiradi."]]);
  q("q28", "osimlik_ind", 2, "Quyidagi o'simlik ekstraktlaridan qaysi biri indikator sifatida yaroqsiz?",
    "Tirnoqgul — kislotali va ishqoriy eritmada ham sariq",
    [["Yalpiz — kislotada pushti, ishqorda sariq", "Rang farq qilgani uchun yalpiz indikator bo'la oladi."],
     ["Yorongul — kislotada olovrang, ishqorda sariq", "Rang farq qilgani uchun yorongul indikator bo'la oladi."],
     ["Xitoy atirguli — kislotada qizil, ishqorda yashil", "Rang farq qilgani uchun yaroqli."]]);

  /* ph_shkala */
  q("q29", "ph_shkala", 1, "pH ko'rsatkichi qaysi oraliqda bo'ladi?",
    "0 dan 14 gacha",
    [["1 dan 10 gacha", "Shkala 0 dan 14 gacha."], ["-7 dan +7 gacha", "Shkalada manfiy qiymat yo'q."], ["0 dan 100 gacha", "Shkala 0 dan 14 gacha."]]);
  q("q30", "ph_shkala", 1, "Distillangan suvning pH qiymati qancha?",
    "7",
    [["0", "pH 0 — eng kuchli kislotali muhit."], ["14", "pH 14 — eng kuchli ishqoriy muhit."], ["1", "pH 1 — kuchli kislotali muhit."]]);
  q("q31", "ph_shkala", 1, "Quyidagi eritmalardan qaysi biri ishqoriy?",
    "pH = 11",
    [["pH = 2", "pH 7 dan kichik — kislotali."], ["pH = 5", "pH 7 dan kichik — kislotali."], ["pH = 7", "pH 7 — neytral."]]);
  q("q32", "ph_shkala", 1, "Eritma qanchalik kislotali bo'lsa, uning pH qiymati shunchalik ...",
    "kichik bo'ladi",
    [["katta bo'ladi", "pH katta bo'lsa, eritma ishqoriy."], ["7 ga teng bo'ladi", "pH=7 faqat neytral eritmaga xos."], ["o'zgarmaydi", "pH eritma kislotaliligiga bog'liq."]]);
  q("q33", "ph_shkala", 2, "A (pH 1), B (pH 4), D (pH 6), E (pH 8) eritmalardan qaysi biri eng kuchli kislotali?",
    "A",
    [["B", "B ning pH i A nikidan katta — kislotaligi kuchsizroq."], ["D", "D ning pH i katta — kislotaligi kuchsizroq."], ["E", "E ning pH i 7 dan katta, u ishqoriy.", "ph_shkala"]]);

  /* ph_log */
  q("q34", "ph_log", 2, "pH 1 bo'lgan eritma pH 2 bo'lgan eritmadan qanday farq qiladi?",
    "10 marta kislotaliroq",
    [["2 marta kislotaliroq", "pH shkalasi logarifmik: 1 birlik farq = 10 marta."], ["1 birlikka kislotaliroq (chiziqli)", "Farq 10 marta — ko'paytma, qo'shilma emas."], ["100 marta kislotaliroq", "100 marta — 2 birlik farqda."]]);
  q("q35", "ph_log", 3, "pH 3 bo'lgan eritma pH 1 bo'lgan eritmaga nisbatan qanday?",
    "100 marta kuchsizroq kislotali",
    [["2 marta kuchsizroq", "2 birlik farq = 10 × 10 = 100 marta."], ["10 marta kuchsizroq", "10 marta — 1 birlik farqda."], ["3 marta kuchsizroq", "pH qiymatini oddiy nisbat deb bo'lmaydi — shkala logarifmik."]]);
  q("q36", "ph_log", 3, "pH 10 bo'lgan eritma pH 8 bo'lgan eritmadan necha marta ishqoriyroq?",
    "100 marta",
    [["2 marta", "2 birlik farq = 100 marta."], ["10 marta", "10 marta — 1 birlik farqda."], ["20 marta", "10 × 2 emas, 10 × 10 = 100."]]);

  /* ph_olchash */
  q("q37", "ph_olchash", 1, "pH ni tez va aniq o'lchash uchun nimadan foydalaniladi?",
    "pH-metrdan",
    [["Termometrdan", "Termometr harorat o'lchaydi."], ["Byuretkadan", "Byuretka eritma hajmini aniq tomizish uchun.", "neytrallanish"], ["Qizil lakmusdan", "Lakmus faqat kislotali yoki ishqoriyligini ko'rsatadi, pH qiymatini emas.", "lakmus"]]);
  q("q38", "ph_olchash", 2, "Universal indikator nima va uning rangi nimaga bog'liq?",
    "Turli indikatorlar aralashmasi; rangi eritmaning pH iga bog'liq",
    [["Faqat bitta indikator; rangi doim qizil", "Universal indikator — aralashma, rangi pH ga qarab o'zgaradi."], ["Elektr tokini o'tkazuvchi modda", "Bunday emas."], ["Faqat kislotada rang o'zgartiradigan modda", "Ishqorda ham rang o'zgartiradi."]]);
  q("q39", "ph_olchash", 2, "Eritmaning pH ini universal indikator qog'ozi bilan aniqlashda qog'oz rangi nima bilan taqqoslanadi?",
    "pH solishtirma rang jadvali bilan",
    [["Lakmus jadvali bilan", "Lakmus faqat kislotali yoki ishqoriyligini ko'rsatadi.", "lakmus"], ["Eritma massasi bilan", "Bunday emas."], ["Tuz miqdori bilan", "Bunday emas."]]);

  /* neytrallanish */
  q("q40", "neytrallanish", 1, "Neytrallanish reaksiyasi nima?",
    "Kislota va ishqorning o'zaro ta'siri: tuz va suv hosil bo'ladi",
    [["Kislota va metallning reaksiyasi: vodorod hosil bo'ladi", "Bu kislota va metall reaksiyasi.", "kislota_reaksiya"],
     ["Eritmaga indikator qo'shish", "Bu muhitni aniqlash usuli.", "indikator"],
     ["Ikki ishqorning aralashishi", "Neytrallanish kislota va ishqor orasida bo'ladi."]]);
  q("q41", "neytrallanish", 1, "Kislota + ishqor → ?",
    "Tuz + suv",
    [["Tuz + vodorod", "Bu kislota va metall reaksiyasi.", "kislota_reaksiya"], ["Tuz + suv + uglerod dioksid", "Bu kislota va karbonat reaksiyasi.", "kislota_reaksiya"], ["Faqat suv", "Tuz ham hosil bo'ladi."]]);
  q("q42", "neytrallanish", 2, "Kislotaga ishqor tomchilab qo'shilganda eritmaning pH qiymati qanday o'zgaradi?",
    "Ortadi va 7 ga yaqinlashadi",
    [["Kamayadi", "Ishqor qo'shilgani sari kislotalik kamayadi — pH ortadi.", "ph_shkala"], ["O'zgarmaydi", "Kislotalik kamayadi, pH o'zgaradi."], ["Avval 0 ga tushadi", "pH kamaymaydi — ortadi."]]);
  q("q43", "neytrallanish", 3, "Kislotaga neytrallanish nuqtasidan keyin ham ishqor qo'shishda davom etildi. Eritma qanday bo'ladi?",
    "Ishqoriy (pH > 7)",
    [["Neytral (pH = 7)", "Neytral nuqtadan keyin ishqor ortiqcha bo'ladi."], ["Kislotali", "Kislota allaqachon neytrallangan, endi ishqor ortiqcha."], ["Indikator yo'qoladi", "Indikator rangi o'zgaradi."]]);
  q("q44", "neytrallanish", 3, "Neytrallanishda ishqorni nima uchun tomchilab qo'shish kerak?",
    "pH = 7 nuqtasidan o'tib ketmaslik uchun",
    [["Reaksiyani to'xtatish uchun", "Maqsad — neytral nuqtani aniq tutish."], ["Kislotani bug'latish uchun", "Bunday emas."], ["Indikatorni yo'qotish uchun", "Bunday emas."]]);

  /* neytr_qollanish */
  q("q45", "neytr_qollanish", 2, "Tish pastasining pH qiymati taxminan 8. Bu nima uchun kerak?",
    "Og'izdagi kislotani neytrallab, kariesning oldini oladi",
    [["Tishni kislota bilan yemirish uchun", "Kislota tishni yemiradi — pasta ishqoriy bo'lib uni neytrallaydi."],
     ["Pasta ta'mini nordon qilish uchun", "Bunday emas."],
     ["Indikator vazifasini bajarish uchun", "Pasta indikator emas.", "indikator"]]);
  q("q46", "neytr_qollanish", 2, "Kislotali tuproq yoki suv havzasini neytrallash uchun nima qo'shiladi?",
    "Kalsiy karbonat (ohaktosh) yoki so'ndirilgan ohak",
    [["Sirka kislotasi", "Kislotani kislotali muhitga qo'shish uni yanada kislotali qiladi."], ["Limon sharbati", "Bu ham kislota."], ["Osh tuzi", "Osh tuzi muhitni neytrallamaydi."]]);
  q("q47", "neytr_qollanish", 2, "Elektrostansiya chiqindilaridagi kislotali oltingugurt dioksidini neytrallash uchun nima ishlatiladi?",
    "Ohak yoki ohaktosh",
    [["Sirka kislotasi", "Kislotali gazni kislota bilan neytrallab bo'lmaydi."], ["Limon sharbati", "Bu ham kislota."], ["Toza suv", "Toza suv uni neytrallamaydi."]]);

  const tasks = []; // tasks.js da to'ldiriladi

  const byId = {};
  concepts.forEach(c => { c.ch = 5; byId[c.id] = c; });
  function addConcepts(ch, list) { list.forEach(c => { c.ch = ch; concepts.push(c); byId[c.id] = c; }); }
  return { book, chapters, toc, concepts, byId, questions: Q, tasks, q, addConcepts };
})();
