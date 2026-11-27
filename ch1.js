/* 1-bob. Kimyo faniga kirish (1–13-betlar) */
(function () {
  const A = window.ILMNUR, q = A.q;
  A.addConcepts(1, [
    { id: "c1_kimyo", title: "Kimyo fani nimani o'rganadi", section: "1.1", page: 2,
      note: "Kimyo — moddalarning tarkibi, tuzilishi, xossalari va ularning bir turdan boshqa turga aylanishi sabablari hamda qonuniyatlarini o'rganadigan fan.",
      steps: ["Kimyo moddalarni o'rganadi: ular nimadan tuzilgan, qanday xossalarga ega va qanday o'zgaradi.", "Kimyo fani bizning kundalik hayotimiz bilan chambarchas bog'liq: oziq-ovqat, kiyim, transport va jihozlar.", "Kimyo nafaqat olimlar uchun, balki barcha uchun muhim: atrof-muhitni idrok etishga, muammolarni hal qilishda mantiqiy va tizimli fikrlashga yordam beradi."],
      remember: "Kimyo = moddalar, ularning tarkibi, tuzilishi, xossalari va aylanishlari haqidagi fan." },
    { id: "c1_sohalar", title: "Kimyo fanining sohalari", section: "1.1", page: 2,
      note: "Kimyo ko'plab sohalarga bo'linadi: fizik, analitik, anorganik, organik kimyo va kimyoviy texnologiya.",
      steps: ["1.1-rasmda kimyoning beshta sohasi ko'rsatilgan: fizik kimyo, anorganik kimyo, organik kimyo, analitik kimyo va kimyoviy texnologiya.", "Bundan tashqari boshqa sohalar ham bor (masalan, agrokimyo va biokimyo tuproq, o'simlik hamda tirik organizmlardagi jarayonlarni o'rganadi).", "Kimyoviy bilimlar kundalik faoliyatda — oziq-ovqat, qishloq xo'jaligi va sanoatda — muhim."],
      remember: "Soha: fizik, analitik, anorganik, organik kimyo, kimyoviy texnologiya." },
    { id: "c1_xususiyat", title: "Tadqiqotchiga xos xususiyatlar", section: "1.2", page: 3,
      note: "Tadqiqotchi qiziquvchan, qat'iyatli, erkin fikrlovchi, kamtar, mas'uliyatli, hamkorlikda ishlovchi, adolatli, rostgo'y va tanqidiy fikrlovchi bo'ladi.",
      steps: ["Qiziquvchan — ko'p savol beradi va ularga javob izlaydi.", "Qat'iyatli — biror ish muvaffaqiyatsiz chiqsa ham osonlikcha taslim bo'lmaydi.", "Tanqidiy fikrlaydi — barcha ma'lumotni mutlaq haqiqat deb bilmaydi, tekshiradi.", "Rostgo'y — o'zi istagan natijaga erishish uchun yolg'on ma'lumotlardan foydalanmaydi.", "Kamtar — xatolarini tan oladi va tuzatishga doim tayyor."],
      remember: "Tadqiqotchi: qiziquvchan, qat'iyatli, tanqidiy, rostgo'y, kamtar, mas'uliyatli." },
    { id: "c1_kuzatish", title: "Kuzatish", section: "1.3", page: 4,
      note: "Kuzatish — obyekt yoki sodir bo'layotgan jarayonlarni sezgi organlari yordamida idrok etish.",
      steps: ["Kuzatishda sezgi organlari (ko'rish, eshitish, hid bilish) ishlatiladi.", "Sezgi organlarining imkoniyatlari cheklangan va doim ishonchli emas, shuning uchun asbob-uskunalardan (termometr, mikroskop, teleskop) ham foydalaniladi.", "Yaxshi kuzatuvchi his-tuyg'u bilan to'liq va aniq kuzatuvlarni amalga oshiradi."],
      remember: "Kuzatish = sezgi organlari yoki asboblar yordamida idrok etish." },
    { id: "c1_taqdim", title: "Ma'lumotlarni taqdim etish", section: "1.3", page: 5,
      note: "Ma'lumotlar rasm, so'z, jadval, diagramma yoki grafik ko'rinishida taqdim etilishi mumkin.",
      steps: ["Ma'lumotni taqdim etish — uni uzatish va qabul qilish ko'nikmasi.", "Masalan, suvning qattiqligi haqidagi ma'lumotni jadval, ustunli diagramma yoki chiziqli grafik ko'rinishida berish mumkin.", "Raqamli ma'lumotlarni ustunli diagramma yoki chiziqli grafikda ifodalash ko'rinarliroq."],
      remember: "Jadval, ustunli diagramma, chiziqli grafik — ma'lumotni taqdim etish shakllari." },
    { id: "c1_xulosa", title: "Xulosa chiqarish", section: "1.3", page: 6,
      note: "Xulosa — kuzatish yoki tajribalardan olingan natijalar asosida qabul qilingan qaror.",
      steps: ["Kuzatish yoki tajribalar natijasi asosida qaror qabul qilinadi — bu xulosa.", "Kuzatish orqali turli xil xulosalar chiqarish mumkin, ammo barcha xulosalar ham to'g'ri bo'lavermaydi.", "Shuning uchun xulosa tekshirilishi, boshqa ma'lumotlar bilan solishtirilishi kerak."],
      remember: "Xulosa — natijaga asoslangan qaror, u noto'g'ri ham bo'lishi mumkin." },
    { id: "c1_faraz", title: "Farazni ilgari surish", section: "1.3", page: 6,
      note: "Faraz — tajriba orqali sinovdan o'tkazilishi mumkin bo'lgan kuzatish, hodisa uchun dastlabki ilmiy taxmin.",
      steps: ["Olimlar moddalarning tabiatini tushunish uchun yangi farazlarni yaratadi va amalda sinab ko'radi.", "Misol: ko'lmaklar issiqqa qaraganda salqin havoda sekinroq quriydi. Faraz: «Harorat yuqori bo'lganda suvning bug'lanish tezligi oshadi».", "Faraz tajriba bilan tekshirilishi mumkin bo'lishi kerak."],
      remember: "Faraz — tekshirilishi mumkin bo'lgan dastlabki ilmiy taxmin." },
    { id: "c1_metod", title: "Ilmiy tadqiqot metodi", section: "1.3", page: 7,
      note: "Kuzatish → farazni ilgari surish → farazni tekshirish → natija farazni tasdiqlasa, qabul qilinadi; tasdiqlamasa, yangi faraz ilgari suriladi.",
      steps: ["1. Kuzatish: masalan, ko'lmak issiqqa nisbatan salqin havoda sekinroq quriydi.", "2. Farazni ilgari surish: harorat yuqori bo'lganda bug'lanish tezligi oshadi.", "3. Farazni tekshirish: ikkita bir xil stakanga bir xil miqdorda suv quyiladi — biri issiq, ikkinchisi sovuq joyga qo'yiladi.", "4. Natija farazni tasdiqlasa — faraz qabul qilinadi; yo'q bo'lsa — yangi faraz ilgari suriladi va yana tekshiriladi."],
      remember: "Natija farazga mos kelmasa — yangi faraz ilgari suriladi." },
    { id: "c1_reja", title: "Tadqiqot rejasini tuzish", section: "1.3", page: 8,
      note: "Tadqiqot rejasi bir necha bosqichda tuziladi: savol/faraz, o'zgaruvchilar, o'lchov va kuzatuvlar, materiallar, bosqichlar tartibi.",
      steps: ["1. Tadqiqot uchun savol bering yoki farazni ilgari suring.", "2. Ishtirok etgan o'zgaruvchilarni aniqlang: qaysilari o'zgartirilishi, qaysilari doimiy saqlanishi kerak.", "3. O'lchovlar yoki kuzatuvlarni qanday amalga oshirish va yozib olishni belgilang.", "4. Zarur materiallar yoki jihozlarni tanlang.", "5. Tadqiqot bosqichlari yoki tartibini belgilang."],
      remember: "Reja: savol → o'zgaruvchilar → o'lchovlar → jihozlar → bosqichlar tartibi." },
    { id: "c1_ozgaruvchi", title: "O'zgaruvchilar", section: "1.3", page: 8,
      note: "Mustaqil o'zgaruvchi boshqalarga bog'liq emas; bog'liq o'zgaruvchi unga bog'liq; nazorat o'zgaruvchi taqqoslash uchun standart kattalik.",
      steps: ["Mustaqil o'zgaruvchi — tajribada boshqa o'zgaruvchilarga bog'liq bo'lmagan kattalik (uni tadqiqotchi o'zgartiradi).", "Bog'liq o'zgaruvchi — qiymati mustaqil o'zgaruvchining o'zgarishiga bog'liq kattalik (uni o'lchaymiz).", "Nazorat o'zgaruvchi — biror o'zgaruvchining ta'sirini aniqlash maqsadida taqqoslash uchun xizmat qiluvchi standart kattalik.", "Misol: harorat → bug'lanish tezligi. Harorat — mustaqil, bug'lanish tezligi — bog'liq o'zgaruvchi."],
      remember: "Mustaqil — biz o'zgartiramiz; bog'liq — natijada o'zgaradi; nazorat — taqqoslash uchun." },
    { id: "c1_xavf_umumiy", title: "Umumiy xavfsizlik qoidalari", section: "1.4", page: 9,
      note: "Laboratoriyada o'qituvchi ruxsati va ko'rsatmasi bilan ishlanadi; moddalarni tatib ko'rish, hidlash, ichish va yeyish man etiladi.",
      steps: ["Amal qiling: o'qituvchi ko'rsatmasiga rioya, jihoz va moddalardan ehtiyotkor foydalanish, idishdagi yorliqni tekshirish, ish stolini toza saqlash, tajribadan keyin qo'lni sovunlab yuvish.", "Man etiladi: o'qituvchi ruxsatisiz kirish va tajriba o'tkazish, moddalarni tatib ko'rish, notanish moddalarni hidlash, laboratoriyada ovqatlanish.", "Foydalanilmagan moddalar ifloslanishiga yo'l qo'ymaslik uchun idishga qaytarib solinmaydi."],
      remember: "Tatib ko'rma, ruxsatsiz ishlama, tajribadan keyin qo'lni yuv." },
    { id: "c1_xavf_maxsus", title: "Maxsus xavfsizlik qoidalari", section: "1.4", page: 9,
      note: "Moddalarni qizdirishda himoya ko'zoynagi taqiladi, probirka og'zi odamga qaratilmaydi; baxtsiz hodisa bo'lsa, darhol o'qituvchiga xabar beriladi.",
      steps: ["Aralashtirish yoki qizdirishdan avval himoya ko'zoynagini taqing.", "Yonuvchan moddalarni olovdan uzoqroqqa qo'ying.", "Qizdirganda probirka og'zini o'zingizga va o'rtoqlaringizga qaratmang.", "Baxtsiz hodisa (jarohat, modda og'izga yoki teriga tushishi) bo'lsa, darhol o'qituvchiga xabar bering; og'izni ko'p suv bilan chayqang."],
      remember: "Ko'zoynak, probirka og'zi odamga qaratilmaydi, hodisa — darhol o'qituvchiga." },
    { id: "c1_yorliq", title: "Xavfli moddalar yorliqlari", section: "1.4", page: 10,
      note: "Yorliqlar xavfli moddalarning tabiatini ko'rsatadi: yonuvchan, portlovchi, zaharli, bo'g'uvchi, o'yuvchi.",
      steps: ["Yonuvchan (alanga belgisi): benzin, spirt — olov yoki issiqdan uzoqroqqa qo'ying.", "Portlovchi: qizdirilganda yoki yondirilganda portlaydi, ko'rsatmalarga muvofiq foydalaning.", "Zaharli (toksik, bosh suyagi belgisi): simob, sianidlar, xlor — og'izga solmang, ichmang, tatib ko'rmang.", "Bo'g'uvchi (undov belgisi): xloroform, is gazi, xlor, brom bug'i — bug'ida nafas olishdan saqlaning, mo'rili shkafda ishlang.", "O'yuvchi: kuchli kislota va ishqorlar — teriga tushsa, ko'p suv bilan yuving."],
      remember: "Yorliqni o'qi: nima xavfli ekanini va qanday ishlashni aytadi." },
    { id: "c1_jihoz", title: "Idishlar va o'lchov jihozlari", section: "1.5", page: 11,
      note: "Probirka, stakan, kolbalar, o'lchov silindri va byuretka — moddalarni solish, qizdirish va hajmini o'lchash uchun.",
      steps: ["Probirka — kam miqdordagi moddalar bilan tajribalar uchun; issiqqa chidamli probirka — qizdirish, qaynatish uchun.", "Stakan, konussimon kolba — moddalarni solish yoki suyuqliklarni yig'ish uchun.", "Tubi yassi kolba — suyuqliklarni saqlash, eritmalar tayyorlash; tubi dumaloq kolba — yuqori haroratda qizdirish va distillash.", "O'lchov silindri — suyuqlik hajmini o'lchash; byuretka — hajmni yuqori aniqlikda o'lchash."],
      remember: "O'lchov silindri — hajm; byuretka — aniq hajm; tubi dumaloq kolba — yuqori harorat." },
    { id: "c1_jihoz2", title: "Ajratish va mahkamlash jihozlari", section: "1.5", page: 12,
      note: "Tomizg'ich, voronkalar, shtativ, chinni idish, tigel, kristallizator va uchoyoq — ajratish, bug'latish, qizdirish va jihozlarni o'rnatish uchun.",
      steps: ["Tomizg'ich — suyuqlik hajmini yuqori aniqlikda o'lchash; uzun bo'yinli voronka — suyuqlikni kolbalarga quyish.", "Shisha voronka — suyuqliklarni quyish va filtr qog'oz yordamida erimaydigan qattiq moddalarni ajratish.", "Shtativ — tajriba davomida jihozlarni o'rnatish; uchoyoq — isitishda jihozlarni qo'yish.", "Bug'latish uchun chinni idish — eritmadan erituvchini bug'latish; qopqoqli chinni tigel — qattiq moddalarni qizdirish.", "Kristallizator — ajralayotgan gazlarni suv ostida yig'ish; gazlar uchun idish — gazlarni yig'ish."],
      remember: "Filtrlash — shisha voronka; bug'latish — chinni idish; mahkamlash — shtativ." },
    { id: "c1_gorelka", title: "Gaz lampasi (Bunzen gorelkasi)", section: "1.5", page: 13,
      note: "Bunzen gaz gorelkasi laboratoriya ishlarida qizdirish maqsadida keng qo'llaniladi.",
      steps: ["Gorelka qismlari: mo'ri, havo oqimini nazorat qiluvchi nay, havo kirishi uchun teshik, jo'mrak va gaz to'ldirilgan balon.", "Jo'mrak yordamida gaz berish boshqariladi; havo kirishi uchun teshik havoni kiritadi.", "Gorelka bilan ishlashda xavfsizlik qoidalariga qat'iy rioya qilinadi."],
      remember: "Gorelka — laboratoriyada qizdirish uchun; jihozlar sxemada tasvirlanadi." }
  ]);

  /* ---- savollar ---- */
  q("a01", "c1_kimyo", 1, "Kimyo fani nimani o'rganadi?",
    "Moddalarning tarkibi, tuzilishi, xossalari va ularning bir turdan boshqa turga aylanishi sabablari hamda qonuniyatlarini",
    [["Faqat tirik organizmlarning tuzilishini", "Tirik organizmlarni asosan biologiya o'rganadi; kimyo moddalarni o'rganadi."], ["Jismlarning harakat qonunlarini", "Jismlarning harakati — fizika mavzusi."], ["Yer qatlamlari va tog' jinslarini", "Yer qatlamlari — geologiya mavzusi."]]);
  q("a02", "c1_kimyo", 1, "To'g'ri yoki noto'g'ri: kimyo fani faqat olimlar uchun muhim.",
    "Noto'g'ri",
    [["To'g'ri", "Kimyo barcha uchun muhim: atrof-muhitni idrok etishga va muammolarni mantiqiy hal qilishga yordam beradi."]]);
  q("a03", "c1_sohalar", 1, "Quyidagilardan qaysi biri kimyo fanining sohasi?",
    "Analitik kimyo",
    [["Zoologiya", "Zoologiya — hayvonlar haqidagi fan."], ["Geografiya", "Geografiya — alohida fan."], ["Astronomiya", "Astronomiya — yulduz va sayyoralarni o'rganadi."]]);
  q("a04", "c1_sohalar", 2, "1.1-rasmda kimyo fanining qaysi sohalari ko'rsatilgan?",
    "Fizik, analitik, anorganik, organik kimyo va kimyoviy texnologiya",
    [["Faqat organik va anorganik kimyo", "Rasmda beshta soha ko'rsatilgan."], ["Biologiya, fizika va geografiya", "Bular kimyo sohalari emas, boshqa fanlar."], ["Faqat kimyoviy texnologiya", "Rasmda beshta soha berilgan."]]);
  q("a05", "c1_xususiyat", 1, "Rostgo'y tadqiqotchi o'zi istagan natijaga erishish uchun nima qilmaydi?",
    "Yolg'on ma'lumotlardan foydalanmaydi",
    [["Tajribani takrorlamaydi", "Bu rostgo'ylikka emas, ishonchlilikka tegishli."], ["Atrofdagilarning fikrini so'ramaydi", "Rostgo'ylik yolg'on ma'lumot ishlatmaslikni bildiradi."], ["Natijani yashiradi", "Rostgo'y tadqiqotchi natijani yashirmaydi, lekin asosiysi yolg'on ma'lumotdan foydalanmaslikdir."]]);
  q("a06", "c1_xususiyat", 1, "Tajriba muvaffaqiyatsiz chiqsa, qat'iyatli tadqiqotchi nima qiladi?",
    "Osonlikcha taslim bo'lmaydi va urinishni davom ettiradi",
    [["Tadqiqotni butunlay tashlab ketadi", "Qat'iyatli tadqiqotchi osonlikcha taslim bo'lmaydi."], ["Natijani o'zgartirib yozadi", "Bu rostgo'ylikka zid."], ["Boshqa odamga ayb qo'yadi", "Kamtar tadqiqotchi xatosini tan oladi."]]);
  q("a07", "c1_xususiyat", 2, "Tanqidiy fikrlovchi tadqiqotchi ma'lumotlarga qanday munosabatda bo'ladi?",
    "Barcha ma'lumotni mutlaq haqiqat deb bilmaydi, tekshiradi",
    [["Hamma ma'lumotga ko'r-ko'rona ishonadi", "Tanqidiy fikrlash ma'lumotni tekshirishni talab qiladi."], ["Faqat o'zi yoqtirgan ma'lumotni qabul qiladi", "Bu adolatli va obyektiv fikrlashga zid."], ["Hech qanday ma'lumotdan foydalanmaydi", "Ma'lumotlardan foydalaniladi, lekin ishonchliligi tekshiriladi."]]);
  q("a08", "c1_kuzatish", 1, "Kuzatish nima?",
    "Obyekt yoki sodir bo'layotgan jarayonlarni sezgi organlari yordamida idrok etish",
    [["Dastlabki ilmiy taxmin", "Bu faraz.", "c1_faraz"], ["Natijalarga asoslangan qaror", "Bu xulosa.", "c1_xulosa"], ["Ma'lumotni jadvalga yozish", "Bu ma'lumotni taqdim etish.", "c1_taqdim"]]);
  q("a09", "c1_kuzatish", 1, "Quyidagilardan qaysi biri kuzatish uchun ishlatiladigan asbob?",
    "Mikroskop",
    [["Shtativ", "Shtativ jihozlarni mahkamlash uchun.", "c1_jihoz2"], ["Shisha voronka", "Voronka quyish va filtrlash uchun.", "c1_jihoz2"], ["Uchoyoq", "Uchoyoq jihozlarni qo'yish uchun.", "c1_jihoz2"]]);
  q("a10", "c1_kuzatish", 2, "Nima uchun kuzatishda faqat sezgi organlariga tayanib bo'lmaydi?",
    "Sezgi organlarining imkoniyatlari cheklangan va doim ishonchli emas",
    [["Sezgi organlari kuzatish uchun kerak emas", "Kuzatish aynan sezgi organlari yordamida amalga oshadi."], ["Asboblar sezgi organlaridan ko'ra sekinroq", "Asboblar aniqroq va ishonchliroq natija beradi."], ["Kimyoda kuzatish ishlatilmaydi", "Kuzatish ilmiy tadqiqotning birinchi bosqichi."]]);
  q("a11", "c1_taqdim", 1, "Ma'lumotlar qanday shakllarda taqdim etilishi mumkin?",
    "Rasm, so'z, jadval, diagramma yoki grafik ko'rinishida",
    [["Faqat so'z bilan", "Boshqa shakllar ham bor."], ["Faqat jadval ko'rinishida", "Jadvaldan tashqari diagramma, grafik ham ishlatiladi."], ["Faqat rasm ko'rinishida", "Boshqa shakllar ham bor."]]);
  q("a12", "c1_taqdim", 2, "1.8-rasmdagi jadvalga ko'ra, sovun eritmasidan eng ko'p tomchi qaysi suv namunasiga sarflangan?",
    "Quduq suviga (14 tomchi)",
    [["Vodoprovod suviga (12 tomchi)", "Quduq suvida 14 tomchi — bundan ko'p."], ["Yomg'ir suviga (5 tomchi)", "Yomg'ir suviga atigi 5 tomchi sarflangan."], ["Distillangan suvga (3 tomchi)", "Distillangan suvga eng kam — 3 tomchi sarflangan."]]);
  q("a13", "c1_taqdim", 2, "Suvning qattiqligi haqidagi raqamli ma'lumotni qaysi shaklda ifodalash ko'rinarliroq?",
    "Ustunli diagramma yoki chiziqli grafik",
    [["Faqat so'z bilan", "Raqamli ma'lumot diagramma yoki grafikda yaxshiroq ko'rinadi."], ["Jadvalsiz hech qanday shaklda", "Diagramma va grafik ham qulay."], ["Rasm chizmasdan faqat og'zaki", "Ko'rinarlilik uchun diagramma yoki grafik qulay."]]);
  q("a14", "c1_xulosa", 1, "Xulosa nima?",
    "Kuzatish yoki tajribalardan olingan natijalar asosida qabul qilingan qaror",
    [["Dastlabki ilmiy taxmin", "Bu faraz.", "c1_faraz"], ["Obyektni sezgi organlari bilan idrok etish", "Bu kuzatish.", "c1_kuzatish"], ["Tajriba uchun jihozlar to'plami", "Bunday emas."]]);
  q("a15", "c1_xulosa", 2, "To'g'ri yoki noto'g'ri: kuzatishdan chiqarilgan barcha xulosalar albatta to'g'ri bo'ladi.",
    "Noto'g'ri",
    [["To'g'ri", "Kuzatish orqali turli xulosalar chiqarish mumkin, ammo barchasi to'g'ri bo'lavermaydi."]]);
  q("a16", "c1_faraz", 1, "Faraz nima?",
    "Tajriba orqali sinovdan o'tkazilishi mumkin bo'lgan dastlabki ilmiy taxmin",
    [["Tajribadan so'ng chiqarilgan yakuniy xulosa", "Bu xulosa.", "c1_xulosa"], ["Aniq o'lchangan natija", "Faraz — taxmin, natija emas."], ["Xavfsizlik qoidasi", "Bunday emas."]]);
  q("a17", "c1_faraz", 2, "Ko'lmaklar issiqqa nisbatan salqin havoda sekinroq quriydi. Qaysi biri shu kuzatishga mos faraz?",
    "Harorat yuqori bo'lganda suvning bug'lanish tezligi oshadi",
    [["Ko'lmaklar hech qachon qurimaydi", "Bu kuzatishga zid."], ["Suv faqat yomg'irdan hosil bo'ladi", "Kuzatishga aloqasi yo'q."], ["Yo'l toshlardan iborat", "Kuzatishga aloqasi yo'q."]]);
  q("a18", "c1_metod", 1, "Ilmiy tadqiqot metodining birinchi bosqichi qaysi?",
    "Kuzatish",
    [["Farazni tekshirish", "Bu uchinchi bosqich.", "c1_metod"], ["Xulosa chiqarish", "Bu oxirgi bosqich."], ["Natijani e'lon qilish", "Bu metodning birinchi bosqichi emas."]]);
  q("a19", "c1_metod", 2, "Tajriba natijasi farazni tasdiqlamasa, ilmiy tadqiqot metodiga ko'ra nima qilinadi?",
    "Yangi faraz ilgari suriladi va yana tekshiriladi",
    [["Faraz baribir qabul qilinadi", "Faraz faqat tasdiqlansa qabul qilinadi."], ["Tadqiqot to'xtatiladi", "Yangi faraz bilan tadqiqot davom etadi."], ["Kuzatish natijalari o'zgartiriladi", "Natijalarni o'zgartirish rostgo'ylikka zid.", "c1_xususiyat"]]);
  q("a20", "c1_metod", 3, "Qaysi javobda ilmiy tadqiqot bosqichlari to'g'ri tartibda berilgan?",
    "Kuzatish → faraz ilgari surish → farazni tekshirish → natijani baholash",
    [["Faraz ilgari surish → kuzatish → natijani baholash → farazni tekshirish", "Avval kuzatish bo'ladi, so'ng faraz."], ["Farazni tekshirish → kuzatish → faraz → xulosa", "Faraz tekshirishdan oldin ilgari suriladi."], ["Xulosa → kuzatish → faraz → tekshirish", "Xulosa oxirida chiqariladi."]]);
  q("a21", "c1_reja", 1, "Tadqiqot rejasini tuzishda birinchi qadam nima?",
    "Tadqiqot uchun savol berish yoki farazni ilgari surish",
    [["Jihozlarni tanlash", "Bu 4-qadam."], ["Natijani yozish", "Bu rejaning boshida emas."], ["Bosqichlar tartibini belgilash", "Bu 5-qadam."]]);
  q("a22", "c1_reja", 2, "Tadqiqotni rejalashtirishda o'zgaruvchilarni aniqlash nimani anglatadi?",
    "Qaysi kattaliklar o'zgartirilishi va qaysilari doimiy saqlanishi kerakligini belgilash",
    [["Faqat jihozlar ro'yxatini tuzish", "Jihozlar alohida qadamda tanlanadi."], ["Faqat natijani yozish usulini tanlash", "Bu o'lchov va kuzatuvlar qadami."], ["Xavfsizlik qoidalarini yozish", "Bu o'zgaruvchilar bilan bog'liq emas."]]);
  q("a23", "c1_ozgaruvchi", 2, "Mustaqil o'zgaruvchi nima?",
    "Tajribada boshqa o'zgaruvchilarga bog'liq bo'lmagan kattalik",
    [["Qiymati mustaqil o'zgaruvchining o'zgarishiga bog'liq kattalik", "Bu bog'liq o'zgaruvchi."], ["Taqqoslash uchun xizmat qiluvchi standart kattalik", "Bu nazorat o'zgaruvchi."], ["Tajriba natijasi", "Mustaqil o'zgaruvchi tadqiqotchi o'zgartiradigan kattalik."]]);
  q("a24", "c1_ozgaruvchi", 2, "Nazorat o'zgaruvchi nima?",
    "Biror o'zgaruvchining ta'sirini aniqlash maqsadida taqqoslash uchun xizmat qiluvchi standart kattalik",
    [["Tajribada o'zgartiriladigan kattalik", "Bu mustaqil o'zgaruvchi."], ["Natijada o'zgarib boradigan kattalik", "Bu bog'liq o'zgaruvchi."], ["Faqat jihoz nomi", "Bunday emas."]]);
  q("a25", "c1_ozgaruvchi", 3, "Tajriba: turli haroratda suvning bug'lanish tezligi o'lchanadi. Mustaqil o'zgaruvchi qaysi?",
    "Harorat",
    [["Bug'lanish tezligi", "Bu bog'liq o'zgaruvchi — u haroratga bog'liq.", "c1_ozgaruvchi"], ["Stakan shakli", "Stakan shakli doimiy saqlanadi."], ["Suv rangi", "Bu tadqiqotga aloqasiz."]]);
  q("a26", "c1_xavf_umumiy", 1, "Quyidagi harakatlardan qaysi biri laboratoriyada man etiladi?",
    "Kimyoviy moddalarni tatib ko'rish",
    [["Ish stolini toza saqlash", "Bu amal qilinishi kerak bo'lgan qoida."], ["Tajribadan keyin qo'llarni sovunlab yuvish", "Bu amal qilinishi kerak."], ["Idishdagi yorliqni tekshirish", "Bu amal qilinishi kerak."]]);
  q("a27", "c1_xavf_umumiy", 2, "Foydalanilmagan kimyoviy moddani asl idishiga qaytarib solish mumkinmi?",
    "Yo'q, bu moddalar ifloslanishiga sabab bo'ladi",
    [["Ha, har doim mumkin", "Qaytarib solish moddalarni ifloslantiradi."], ["Faqat o'quvchi xohlasa", "Qoida hamma uchun bir xil."], ["Faqat suyuq moddalarni", "Moddaning turiga qaramay qaytarib solinmaydi."]]);
  q("a28", "c1_xavf_maxsus", 1, "Probirkada moddani qizdirganda uning og'ziga qanday munosabatda bo'lish kerak?",
    "Og'zini o'zingizga va o'rtoqlaringizga qaratmaslik",
    [["Og'ziga yaqin kelib qarash", "Bu xavfli."], ["Og'zini o'rtoqlaringizga qaratish", "Bu xavfli, jarohat olish mumkin."], ["Og'zini berkitib qo'yish", "Qizdirishda probirka berk bo'lmaydi."]]);
  q("a29", "c1_xavf_maxsus", 1, "Kimyoviy modda og'zingizga tushsa, nima qilasiz?",
    "Tezda og'zingizni ko'p miqdordagi suv bilan chayqayman va o'qituvchiga xabar beraman",
    [["Hech narsa qilmayman", "Darhol harakat qilish kerak."], ["Moddani yutib yuboraman", "Bu juda xavfli."], ["Qo'lim bilan artaman", "Ko'p suv bilan chayish kerak."]]);
  q("a30", "c1_xavf_maxsus", 2, "Aralashtirish yoki qizdirishdan avval qanday himoya vositasidan foydalanish kerak?",
    "Himoya ko'zoynagi",
    [["Qo'shimcha kiyim", "Himoya ko'zoynagi taqish kerak."], ["Quloqchin", "Tajribada ko'zni himoya qilish kerak."], ["Hech narsa kerak emas", "Himoya ko'zoynagi taqiladi."]]);
  q("a31", "c1_yorliq", 1, "Benzin va spirt qanday xavfli moddalarga kiradi?",
    "Yonuvchan moddalar",
    [["Portlovchi moddalar", "Portlovchi moddalar boshqa belgiga ega."], ["O'yuvchi moddalar", "O'yuvchi moddalarga kuchli kislota va ishqorlar misol."], ["Zaharli moddalar", "Zaharli moddalarga simob, sianidlar, xlor misol."]]);
  q("a32", "c1_yorliq", 1, "Kuchli kislota va ishqorlar qaysi guruhga kiradi?",
    "O'yuvchi moddalar",
    [["Yonuvchan moddalar", "Yonuvchanlarga benzin, spirt misol."], ["Portlovchi moddalar", "Bu boshqa guruh."], ["Bo'g'uvchi moddalar", "Bo'g'uvchilarga is gazi, xlor, brom bug'i misol."]]);
  q("a33", "c1_yorliq", 2, "Yonuvchan moddalarni qanday saqlash kerak?",
    "Olov yoki issiqdan uzoqroqqa qo'yish",
    [["Isitgich yonida saqlash", "Yonuvchan moddalarni issiqdan uzoqroqda saqlash kerak."], ["Ochiq olov yonida ishlatish", "Bu xavfli."], ["Quyoshda qoldirish", "Issiqdan uzoqda saqlanadi."]]);
  q("a34", "c1_yorliq", 2, "Bug'ida nafas olish xavfli bo'lgan (bo'g'uvchi) moddalar bilan tajribani qayerda bajarish kerak?",
    "Mo'rili shkafda",
    [["Oddiy stolda", "Bo'g'uvchi moddalar bilan mo'rili shkafda ishlanadi."], ["Derazadan uzoqda", "Mo'rili shkaf zarur."], ["Isitgich yonida", "Bu xavfsizlikka zid."]]);
  q("a35", "c1_yorliq", 2, "To'g'ri yoki noto'g'ri: zaharli moddalarni og'izga solish, ichish yoki tatib ko'rish mumkin emas.",
    "To'g'ri",
    [["Noto'g'ri", "Zaharli (toksik) moddalarni og'izga solish, ichish, tatib ko'rish qat'iyan man etiladi."]]);
  q("a36", "c1_jihoz", 1, "Suyuqlik hajmini o'lchash uchun qaysi jihoz ishlatiladi?",
    "O'lchov silindri",
    [["Shtativ", "Shtativ jihozlarni mahkamlaydi.", "c1_jihoz2"], ["Uchoyoq", "Uchoyoq jihozlarni qo'yish uchun.", "c1_jihoz2"], ["Kristallizator", "Kristallizator gazlarni suv ostida yig'ish uchun.", "c1_jihoz2"]]);
  q("a37", "c1_jihoz", 1, "Kam miqdordagi moddalarni qizdirish va qaynatish uchun qaysi idish ishlatiladi?",
    "Issiqqa chidamli probirka",
    [["O'lchov silindri", "Silindr qizdirish uchun emas, o'lchash uchun."], ["Byuretka", "Byuretka hajmni aniq o'lchash uchun."], ["Tomizg'ich", "Tomizg'ich hajmni o'lchash uchun.", "c1_jihoz2"]]);
  q("a38", "c1_jihoz", 2, "Eritmalar tayyorlash va suyuqliklarni saqlash uchun qaysi kolba mo'ljallangan?",
    "Tubi yassi kolba",
    [["Tubi dumaloq kolba", "U yuqori haroratda qizdirish va distillash uchun."], ["Konussimon kolba", "U moddalarni solish yoki suyuqliklarni yig'ish uchun."], ["Probirka", "Probirka kam miqdordagi moddalar uchun."]]);
  q("a39", "c1_jihoz", 2, "Byuretka nima uchun ishlatiladi?",
    "Suyuqlik hajmini yuqori aniqlikda o'lchash uchun",
    [["Gazlarni yig'ish uchun", "Gazlar uchun idish ishlatiladi.", "c1_jihoz2"], ["Qattiq moddalarni qizdirish uchun", "Buning uchun qopqoqli chinni tigel.", "c1_jihoz2"], ["Eritmani bug'latish uchun", "Buning uchun chinni idish.", "c1_jihoz2"]]);
  q("a40", "c1_jihoz2", 1, "Eritmadan erituvchini bug'latish uchun qaysi idish ishlatiladi?",
    "Bug'latish uchun chinni idish",
    [["Kristallizator", "Kristallizator gazlarni suv ostida yig'ish uchun."], ["Stakan", "Stakan moddalarni solish uchun.", "c1_jihoz"], ["Gazlar uchun idish", "Bu gazlarni yig'ish uchun."]]);
  q("a41", "c1_jihoz2", 1, "Suyuqlikdan erimaydigan qattiq moddani filtr qog'oz yordamida ajratish uchun qaysi jihoz kerak?",
    "Shisha voronka",
    [["Shtativ", "Shtativ faqat jihozlarni o'rnatadi."], ["Tomizg'ich", "Tomizg'ich hajmni o'lchash uchun."], ["Uchoyoq", "Uchoyoq jihozlarni qo'yadi."]]);
  q("a42", "c1_jihoz2", 2, "Tajriba davomida jihozlarni o'rnatish uchun nima ishlatiladi?",
    "Shtativ",
    [["Kristallizator", "U gazlarni suv ostida yig'adi."], ["Qopqoqli chinni tigel", "U qattiq moddalarni qizdirish uchun."], ["Shisha voronka", "U quyish va filtrlash uchun."]]);
  q("a43", "c1_jihoz2", 2, "Tajribada ajralayotgan gazlarni suv ostida yig'ish uchun qaysi jihoz ishlatiladi?",
    "Kristallizator",
    [["Shtativ", "Shtativ jihozlarni mahkamlaydi."], ["Uzun bo'yinli voronka", "U suyuqlikni kolbalarga quyish uchun."], ["Chinni idish", "U eritmani bug'latish uchun."]]);
  q("a44", "c1_gorelka", 1, "Bunzen gaz gorelkasi laboratoriyada nima uchun ishlatiladi?",
    "Qizdirish uchun",
    [["Moddalarni sovutish uchun", "Gorelka qizdirish uchun."], ["Hajmni o'lchash uchun", "Hajmni o'lchov silindri o'lchaydi.", "c1_jihoz"], ["Suyuqlikni filtrlash uchun", "Filtrlash voronka bilan.", "c1_jihoz2"]]);
  q("a45", "c1_gorelka", 2, "Gaz gorelkasida gaz berilishini qaysi qism boshqaradi?",
    "Jo'mrak",
    [["Mo'ri", "Mo'ri — gorelkaning yuqori qismi."], ["Havo kirishi uchun teshik", "U havoni kiritish uchun."], ["Gaz to'ldirilgan balon", "Balon gaz saqlaydi."]]);

  /* ---- daftar masalalari ---- */
  A.tasks.push(
    { id: "u1", ch: 1, title: "Farazni shakllantirish: shakar choyda eriydi",
      statement: "Kuzatish: shakar sovuq choyga nisbatan issiq choyda tezroq eriydi. Ilmiy tadqiqot elementlarini aniqlang.",
      steps: [
        { prompt: "1-qadam. Mustaqil o'zgaruvchi nima? (tajribada biz nimani o'zgartiramiz?)", c: "c1_ozgaruvchi", type: "text", accept: ["harorat", "choyharorati", "suvharorati"], kw: ["harorat"], show: "harorat",
          wrong: { "erishtezligi": "Erish tezligi — natijada o'lchanadigan, ya'ni bog'liq o'zgaruvchi.", "shakar": "Shakar miqdori doimiy saqlanadi." }, generic: "Tajribada qaysi kattalikni o'zgartirasiz: issiq yoki sovuq choy — ya'ni nimani?" },
        { prompt: "2-qadam. Bog'liq o'zgaruvchi nima? (nimani o'lchaymiz?)", c: "c1_ozgaruvchi", type: "text", accept: ["erishtezligi", "shakarningerishtezligi"], kw: ["erish", "tezlik"], show: "shakarning erish tezligi",
          wrong: { "harorat": "Harorat — mustaqil o'zgaruvchi." }, generic: "Natijada nima o'zgaradi va o'lchanadi?" },
        { prompt: "3-qadam. Natijani to'g'ri taqqoslash uchun nimani bir xil saqlash kerak? (bitta javob: masalan, shakar yoki suv miqdori)", c: "c1_ozgaruvchi", type: "text", accept: ["shakarmiqdori", "suvhajmi", "suvmiqdori", "shakarvasuvmiqdori"], kw: ["shakar", "suv", "hajm", "miqdor"], show: "shakar va suv miqdori",
          generic: "Taqqoslash adolatli bo'lishi uchun shakar va suvdan nimasi teng bo'lishi kerak?" }
      ], answer: "Mustaqil: harorat. Bog'liq: erish tezligi. Nazorat: shakar va suv miqdori bir xil." },
    { id: "u2", ch: 1, title: "Xavfli moddalar yorliqlari",
      statement: "Quyidagi moddalarning xavfli tabiatini aniqlang.",
      steps: [
        { prompt: "1-qadam. Benzin va spirt qanday xavfli moddalar?", c: "c1_yorliq", type: "text", accept: ["yonuvchan", "yonuvchanmoddalar"], kw: ["yonuv"], show: "yonuvchan",
          wrong: { "portlovchi": "Benzin va spirt yonuvchan moddalar.", "zaharli": "Bu zaharlilarga emas, yonuvchanlarga misol." }, generic: "Alanga belgisi bilan belgilanadigan xavf turi?" },
        { prompt: "2-qadam. Simob va sianidlar qanday?", c: "c1_yorliq", type: "text", accept: ["zaharli", "toksik", "zaharlitoksik"], kw: ["zahar", "toksik"], show: "zaharli (toksik)",
          wrong: { "yonuvchan": "Simob va sianidlar zaharli (toksik)." }, generic: "Bosh suyagi belgisi bilan belgilanadigan xavf?" },
        { prompt: "3-qadam. Kuchli kislota va ishqorlar qanday?", c: "c1_yorliq", type: "text", accept: ["o'yuvchi", "o'yuvchimoddalar"], kw: ["o'yuv"], show: "o'yuvchi",
          wrong: { "portlovchi": "Kuchli kislota va ishqorlar o'yuvchi moddalardir." }, generic: "Teri va to'qimalarni yemiruvchi moddalar qanday ataladi?" },
        { prompt: "4-qadam. Bug'ida nafas olish xavfli moddalar bilan tajribani qayerda bajarasiz?", c: "c1_yorliq", type: "text", accept: ["mo'rilishkafda", "mo'rilishkaf"], kw: ["mo'ri"], show: "mo'rili shkafda", generic: "Bunday moddalar bilan maxsus shkafda ishlanadi — qanday shkaf?" }
      ], answer: "Benzin, spirt — yonuvchan; simob, sianid — zaharli; kuchli kislota va ishqor — o'yuvchi; bo'g'uvchilar bilan mo'rili shkafda ishlanadi." },
    { id: "u3", ch: 1, title: "Laboratoriya jihozini tanlash",
      statement: "Berilgan vazifa uchun to'g'ri jihozni yozing.",
      steps: [
        { prompt: "1-qadam. Eritmadan erituvchini bug'latish uchun qaysi idish ishlatiladi?", c: "c1_jihoz2", type: "text", accept: ["bug'latishuchunchinniidish", "chinniidish"], kw: ["chinni"], show: "bug'latish uchun chinni idish", generic: "Bu idish chinnidan yasalgan." },
        { prompt: "2-qadam. Filtr qog'oz bilan filtrlash uchun qaysi voronka kerak? (shisha yoki uzun bo'yinli)", c: "c1_jihoz2", type: "text", accept: ["shisha", "shishavoronka"], kw: ["shisha"], show: "shisha voronka", wrong: { "uzunbo'yinli": "Uzun bo'yinli voronka suyuqlikni kolbalarga quyish uchun." }, generic: "Filtrlash uchun odatdagi shisha voronka ishlatiladi." },
        { prompt: "3-qadam. Hajmni yuqori aniqlikda o'lchash uchun qaysi jihoz (stakan yoki byuretka)?", c: "c1_jihoz", type: "text", accept: ["byuretka"], kw: ["byuretka"], show: "byuretka", wrong: { "stakan": "Stakan moddalarni solish uchun, aniq o'lchash uchun emas." }, generic: "Yuqori aniqlikdagi o'lchov jihozi." }
      ], answer: "Bug'latish — chinni idish; filtrlash — shisha voronka; aniq hajm — byuretka." }
  );
})();
