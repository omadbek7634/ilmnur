/* 4-bob. Moddalar va ularning xossalari (52–74-betlar) */
(function () {
  const A = window.ILMNUR, q = A.q;
  const C = (id, title, section, page, note, steps, remember) => ({ id, title, section, page, note, steps, remember });
  A.addConcepts(4, [
    C("c4_fizik_xossa", "Fizik xossa nima", "4.1", 53, "Fizik xossa — moddaning tarkibini o'zgartirmasdan kuzatish va o'lchash mumkin bo'lgan xususiyati.",
      ["Rang, yaltiroqlik, qayishqoqlik, mustahkamlik, elektr va issiqlik o'tkazuvchanlik moddaning fizik xossalaridir.", "Moddalarni tavsiflash yoki tasniflash uchun fizik xossalardan foydalanamiz.", "Mahsulotlarni tayyorlashda moddalarni fizik xossalariga qarab tanlaymiz."], "Fizik xossa — tarkib o'zgarmaydi."),
    C("c4_mustahkamlik", "Mustahkamlik", "4.1", 54, "Mustahkamlik — moddaning buzilmasdan yoki yirtilmasdan yuk ko'tara olish xususiyati.",
      ["Qog'oz va polietilen paketga 3 kg yuk solinsa, qog'oz paket yirtiladi, polietilen paket yirtilmaydi.", "Demak, polietilen paket qog'ozga nisbatan mustahkamroq."], "Mustahkamlik — yukka chidamlilik."),
    C("c4_cho_ziluvchan", "Cho'ziluvchanlik", "4.1", 54, "Cho'ziluvchanlik — modda tortilganda uzayish xususiyati.",
      ["Metallar cho'ziluvchan bo'lgani uchun ulardan simlar tayyorlanadi (alyuminiy, mis, temir sim)."], "Cho'ziluvchanlik → sim."),
    C("c4_bolgalanuvchan", "Bolg'alanuvchanlik", "4.1", 54, "Bolg'alanuvchanlik — moddaga bolg'a yoki bosim bilan ishlov berilganda yupqalashish va yoyilish xususiyati.",
      ["Zarb bilan urilganda qalin mis sim bolg'alanuvchanligi sababli tekislanib, yupqa folgaga aylanadi.", "Sof oltindan bolg'alanuvchanligi tufayli yupqa folga yasash mumkin."], "Bolg'alanuvchanlik → yupqa folga."),
    C("c4_qayishqoq", "Qayishqoqlik", "4.1", 54, "Qayishqoqlik — moddaning sinmasdan bukilishi, ya'ni egilish xususiyati.",
      ["Mis qayishqoq bo'lgani uchun turli shaklda egilganda sinmaydi (masalan, «A» harfi shaklida egish mumkin).", "Chinni qoshiq qayishqoq emas — egilganda sinadi."], "Qayishqoq — egilganda sinmaydi."),
    C("c4_qattiqlik", "Qattiqlik", "4.1", 55, "Qattiqlik — moddaning tirnalishga chidamlilik xususiyati.",
      ["Bo'r bo'lagini tirnab ko'ring: tirnoqda iz qoladi; bo'r bilan tirnog'ingizni tirnasangiz, izlar bo'lmaydi.", "Qattiqroq modda yumshoqroq moddani tirnay oladi."], "Qattiqlik — tirnalishga chidamlilik."),
    C("c4_moos", "Moos qattiqlik shkalasi", "4.1", 55, "Moos shkalasi mineralning qattiqligini 1 (eng yumshoq, talk) dan 10 (eng qattiq, olmos) gacha baholaydi.",
      ["1 talk, 2 gips, 3 ohaktosh, 4 fluorit, 5 apatit, 6 ortoklaz, 7 kvars, 8 topaz, 9 korund, 10 olmos.", "Tirnoq — 2,5; mis tanga — 3,5; temir mix — 4,5; shisha va pichoq tig'i — 5,5.", "Yuqori raqamli modda past raqamlini tirnay oladi."], "Moos: 1 — talk, 10 — olmos."),
    C("c4_suyuqlanish", "Suyuqlanish harorati", "4.1", 56, "Suyuqlanish harorati — moddaning qattiq holatdan suyuq holatga o'tish harorati.",
      ["Aksariyat metallar yuqori haroratda suyuqlanadi: misning suyuqlanish harorati 1085 °C.", "Shuning uchun mis xona haroratida suyuq holda uchramaydi, simob esa suyuq (−38,8 °C da suyuqlanadi)."], "Suyuqlanish: qattiq → suyuq harorati."),
    C("c4_qaynash", "Qaynash harorati", "4.1", 56, "Qaynash harorati — moddaning qaynaydigan va suyuqlikdan gaz holatiga o'tadigan harorati.",
      ["Suv 100 °C da qaynaydi; mis 2560 °C da qaynaydi (metallarning qaynash harorati yuqori).", "Suyuq kislorod −183 °C da qaynaydi, shuning uchun kislorod xona haroratida gaz holatida bo'ladi.", "Azot: suyuqlanish −210 °C, qaynash −196 °C: −200 °C da azot suyuq."], "Qaynash: suyuq → gaz harorati."),
    C("c4_zichlik", "Zichlik (fizik xossa)", "4.1", 56, "Zichlik — moddaning hajm birligidagi massasi: g/cm³. Suvning zichligi 1 g/cm³.",
      ["1 cm³ misning massasi 8,96 g, suvniki 1 g — misning zichligi 8,96 g/cm³, suvniki 1 g/cm³.", "Aksariyat metallarning zichligi suvnikidan katta, shuning uchun ular suvda cho'kadi.", "Yog'och g'o'lasi suv yuzida qalqib turadi: zichligi suvnikidan kichik."], "Zichlik > 1 g/cm³ — cho'kadi."),
    C("c4_elektr", "Elektr o'tkazuvchanlik", "4.1", 57, "Elektr o'tkazuvchanlik — moddaning elektr tokini o'tkazish xususiyati. Tokni o'tkazadiganlar — o'tkazgichlar, o'tkazmaydiganlar — dielektriklar.",
      ["Mis yuqori elektr o'tkazuvchanlikka ega — elektr simlari misdan tayyorlanadi.", "Elektr tokini yaxshi o'tkazadigan moddalar elektr o'tkazgichlar deyiladi.", "Plastmassa tokni o'tkazmaydi (dielektrik) — sim qoplamasi plastmassadan."], "Mis — o'tkazgich; plastmassa — dielektrik."),
    C("c4_issiqlik", "Issiqlik o'tkazuvchanlik", "4.1", 57, "Issiqlik o'tkazuvchanlik — moddaning issiqlikni o'tkazish xususiyati. Issiqlikni o'tkazmaydiganlar — termoizolyatorlar.",
      ["Metallning issiqlik o'tkazuvchanligi yuqori — metall qoshiq tez qiziydi.", "Issiqlikni o'tkazuvchi moddalar — issiqlik o'tkazgichlar; o'tkazmaydiganlari — termoizolyatorlar.", "Qaynoq taomni plastik yoki chinni qoshiq bilan ichish oson."], "Termoizolyator issiqlikni o'tkazmaydi."),
    C("c4_jadval_xossa", "Fizik xossalar ta'riflari jadvali", "4.1", 58, "Jadvalda mustahkamlik, cho'ziluvchanlik, bolg'alanuvchanlik, qayishqoqlik, qattiqlik va boshqa xossalar ta'rifi berilgan.",
      ["Mustahkamlik — buzilmasdan yuk ko'tara olish; cho'ziluvchanlik — tortilganda uzayish.", "Bolg'alanuvchanlik — yupqalashish va yoyilish; qayishqoqlik — sinmasdan bukilish; qattiqlik — tirnalishga chidamlilik.", "Zichlik — hajm birligiga to'g'ri keladigan massa."], "Har bir xossa — o'z ta'rifi."),
    C("c4_jadval41", "Turli moddalarning fizik xossalari (4.1-jadval)", "4.2", 59, "Jadvalda rux, simob, xlor, brom, vodorod va platinaning qaynash, suyuqlanish harorati va zichligi keltirilgan.",
      ["Platinaning zichligi eng katta (21,50 g/cm³), vodorodniki eng kichik (0,000082 g/cm³).", "Vodorodning suyuqlanish harorati eng past: −259,2 °C.", "Rux xona haroratida qattiq: suyuqlanish harorati 419,5 °C."], "Jadval: haroratlar va zichlik."),
    C("c4_metall", "Metallarning fizik xossalari", "4.2", 60, "Metallar yaltiroq, zichligi katta, suyuqlanish va qaynash harorati yuqori, elektr va issiqlikni o'tkazadi, cho'ziluvchan, bolg'alanuvchan, urilganda jaranglaydi.",
      ["Rux, platina va simob metallarga misol.", "Metallar: yaltiroq; zichligi katta; yuqori suyuqlanish va qaynash harorati; yaxshi o'tkazuvchan; cho'ziluvchan; bolg'alanuvchan; urilganda jaranglab ovoz chiqaradi."], "Metall: yaltiroq, jaranglaydi, o'tkazadi."),
    C("c4_metallmas", "Metallmaslarning fizik xossalari", "4.2", 60, "Metallmaslar yaltiroq emas, zichligi kichik, harorati past, issiqlik va tokni o'tkazmaydi, cho'ziluvchan va bolg'alanuvchan emas, jaranglamaydi.",
      ["Xlor, vodorod va brom metallmaslarga misol.", "Metallmaslar: yaltiroq emas; zichligi kichik; suyuqlanish va qaynash harorati past; issiqlik va tokni o'tkazmaydi; cho'ziluvchan emas; bolg'alanuvchan emas; urilganda jaranglamaydi."], "Metallmas: yaltiroq emas, o'tkazmaydi."),
    C("c4_royxat", "Metallar va metallmaslar ro'yxati", "4.2", 61, "4.2-jadvalda metallar (natriy, magniy, alyuminiy, titan, temir, mis, kumush, oltin va boshqalar) va metallmaslar (geliy, uglerod, azot, kislorod, fosfor, oltingugurt, yod va boshqalar) keltirilgan.",
      ["Metallar: natriy, magniy, alyuminiy, titan, temir, kobalt, nikel, mis, kumush, qalay, volfram, oltin, qo'rg'oshin.", "Metallmaslar: geliy, uglerod, azot, kislorod, ftor, neon, fosfor, oltingugurt, argon, kripton, yod, ksenon, radon."], "Metall — Na, Mg, Al, Fe...; metallmas — He, C, N, O, S..."),
    C("c4_oltin", "Oltinning fizik xossalari", "4.2", 61, "Oltin — metall: qattiq, yaltiroq, sariq; zichligi 19,3 g/cm³; suyuqlanish harorati 1064 °C; qaynash harorati 2836 °C.",
      ["25 °C da oltin qattiq, yaltiroq, sariq rangli.", "Zichligi 19,3 g/cm³, suyuqlanish harorati 1064 °C, qaynash harorati 2836 °C.", "Elektr va issiqlik o'tkazuvchan, cho'ziluvchan va bolg'alanuvchan."], "Oltin: 19,3 g/cm³; 1064 °C; 2836 °C."),
    C("c4_kundalik", "Kundalik hayotdagi moddalar", "4.3", 62, "Kundalik buyumlar metall, shisha, keramika, tola va plastmassa kabi moddalardan tayyorlanadi; ular fizik xossalariga qarab tanlanadi.",
      ["Buyumlar metall, shisha, keramika, tola va plastmassa kabi moddalardan tayyorlanadi.", "Ushbu moddalar fizik xossalari va boshqa xususiyatlariga qarab tanlanadi."], "Buyum uchun modda xossasiga qarab tanlanadi."),
    C("c4_qotishma", "Qotishmalar", "4.3", 62, "Qotishma — metallga oz miqdorda boshqa metall yoki metallmas qo'shib hosil qilingan qattiqroq va mustahkamroq material.",
      ["Ko'plab sof metallar qattiq yoki mustahkam bo'lmaydi, shuning uchun ularga oz miqdorda boshqa moddalar qo'shiladi.", "Po'lat — temir va oz miqdordagi uglerod; jez (latun) — mis va rux; bronza — mis, qalay va boshqalar qotishmasi."], "Qotishma = metall + qo'shimcha."),
    C("c4_metall_ishl", "Metall va qotishmalarning ishlatilishi", "4.3", 63, "Po'lat — idishlar, oltin — zargarlik, alyuminiy qotishmasi — velosiped ramasi, alyuminiy — elektr kabellari uchun.",
      ["Po'lat: issiqlikni o'tkazadi, suyuqlanish va qaynash harorati yuqori — tova kabi yuqori haroratga bardosh beradigan tovarlar.", "Oltin: yaltiroq, cho'ziluvchan, bolg'alanuvchan — zargarlik buyumlari.", "Alyuminiy qotishmasi: bolg'alanuvchan, mustahkam, yengil — velosiped ramasi.", "Alyuminiy: cho'ziluvchan, elektr o'tkazuvchan, yengil — elektr kabellari."], "Xossa → qo'llanilish."),
    C("c4_shisha", "Shisha", "4.3", 64, "Shisha — qattiq va mo'rt modda, ko'pincha shaffof; issiqlik va elektr tokini yaxshi o'tkazmaydi.",
      ["Shisha qayishqoq emas, oson sinadi.", "Ko'pgina turlari shaffof, ba'zilari yarim shaffof (xiralashtirilgan).", "Issiqlik va elektr tokini yaxshi o'tkazmaydi."], "Shisha: qattiq, mo'rt, shaffof."),
    C("c4_shisha_ishl", "Optik va qurilish shishasi", "4.3", 64, "Optik shisha shaffof va yorug'likni sindiradi (linzalar); qurilish shishasi mustahkam, qattiq, shaffof (deraza).",
      ["Optik shisha: shaffof, yorug'likni sindira oladi — kamera, ko'zoynak va mikroskop linzalari.", "Qurilish shishasi: mustahkam, qattiq, shaffof — deraza va devorlar; binoni yorug'lik bilan ta'minlaydi."], "Optik — linza; qurilish — deraza."),
    C("c4_shisha_ishl2", "Shisha tola, optik tola, issiqqa chidamli shisha", "4.3", 65, "Shisha tolali mato — issiqlik izolyatsiyasi; optik tola — aloqa kabellari; issiqqa chidamli shisha — laboratoriya idishlari.",
      ["Shisha tolali mato: qayishqoq, zichligi kichik, issiqlik izolyatori — sovitkich, pech, devor izolyatsiyasi.", "Optik tola: yorug'likni qaytaradi, yupqa va qayishqoq — uzoq masofali aloqa kabellari.", "Yuqori haroratga chidamli shisha: kimyoviy ta'sirga chidamli, suyuqlanish harorati yuqori — laboratoriya idishlari."], "Shisha turlari — turli maqsad."),
    C("c4_keramika", "Keramika", "4.3", 66, "Keramika gil tuproqni yuqori haroratda pishirib tayyorlanadi: qattiq, mustahkam, issiqlik va tok izolyatori.",
      ["Keramika asosan gil tuproqni yuqori haroratda pishirish orqali tayyorlanadi.", "Qattiq va mustahkam; cho'ziluvchan emas, bolg'alanmaydi, shaffof emas.", "Issiqlik va elektr tokini yaxshi izolyatsiyalaydi; suyuqlanish harorati yuqori."], "Keramika: gil + yuqori harorat."),
    C("c4_sopol_gisht", "Sirlanmagan sopol va g'isht", "4.3", 66, "Sirlanmagan sopol g'ovak — gultuvak; g'isht mustahkam, suv o'tkazmaydi, issiqlikni saqlaydi — qurilish.",
      ["Sirlanmagan sopol: qattiq, mustahkam, g'ovak; havo va suvni yaxshi o'tkazadi — gultuvaklar.", "G'isht: mustahkam, qattiq, suv o'tkazmaydi, shaffof emas, yonmaydi, issiqlikni saqlaydi — binolar qurilishi."], "Sopol g'ovak; g'isht mustahkam."),
    C("c4_keramika_ishl", "Keramikaning ishlatilishi", "4.3", 67, "Toblangan sopol — idishlar; tish keramikasi — sun'iy tishlar; zamonaviy keramika — kosmik kema issiqlik himoyasi.",
      ["Toblangan sopol: yuqori haroratga bardosh — piyola, kosa; ovqatni pechda xavfsiz qizdiradi.", "Tish keramikasi: qattiq, silliq — sun'iy tishlar.", "Zamonaviy keramika: issiqlik izolyatori — kosmik kema qoplamasi, atmosferaga kirishdagi issiqlikdan himoya qiladi."], "Keramika: idish, tish, kosmik kema."),
    C("c4_plastmassa", "Plastmassalar", "4.3", 68, "Plastmassalar neftdan olinadigan sun'iy moddalar: zichligi kichik, suv o'tkazmaydi, issiqlik va tokni o'tkazmaydi.",
      ["Plastmassalar sun'iy moddalar, ko'pi neftdan tayyorlanadi.", "Zichligi kichik bo'lgani bois turli shakllarga keltirish mumkin.", "Suv o'tkazmaydi yoki suvga chidamli, issiqlik va elektr tokini o'tkazmaydi."], "Plastmassa: neftdan, yengil, izolyator."),
    C("c4_plastmassa_ishl", "Neylon, penopolistirol, akril, polietilen", "4.3", 68, "Neylon — qarmoq ipi, penopolistirol — issiqlik izolyatsiya idishi, akril — displey, polietilen — paket.",
      ["Neylon: mustahkam, qayishqoq, shaffof — baliq tutish qarmoq iplari.", "Penopolistirol: suv va issiqlik o'tkazmaydi, yengil — ovqatni salqin saqlovchi idish.", "Akril: turg'un, shaffof, suv o'tkazmaydi — displey, ekranlar.", "Polietilen: mustahkam, qayishqoq, suv o'tkazmaydi — paketlar."], "Neylon — ip; akril — ekran; polietilen — paket."),
    C("c4_plastmassa_ishl2", "Poliefir, PVX, PET, polikarbonat", "4.3", 69, "Poliefir tola — sport kiyimi, PVX — o'yinchoq, PET — suv idishlari, polikarbonat — motoshlem.",
      ["Poliefir tola: mustahkam, qayishqoq, cho'ziluvchan — yengil sport kiyimi.", "PVX: rang berish oson, chidamli — bolalar o'yinchoqlari.", "PET: suv o'tkazmaydi, yengil — suv idishlari (qayta ishlash mumkin).", "Polikarbonat: juda mustahkam, zichligi kichik — motoshlem."], "PET — shisha idish; polikarbonat — shlem."),
    C("c4_plastik_chiqindi", "Plastmassa chiqindilari", "4.3", 69, "Plastmassaning tabiatda parchalanishi bir necha yuz yil davom etadi va tabiat ifloslanishiga sabab bo'ladi.",
      ["Plastmassalar arzon va turli xossalarga ega bo'lgani uchun ko'p ishlatiladi.", "Ularning tabiatda parchalanishi yuzlab yil davom etadi — tabiat ifloslanadi.", "Qirg'oq va suv havzalaridagi plastmassa chiqindilarni kamaytirish muhim."], "Plastmassa — uzoq parchalanadi."),
    C("c4_tola", "Tolalar", "4.3", 70, "Tolalar — o'simlik, hayvon yoki sun'iy moddalardan olingan ip yoki ipsimon bo'laklar; ulardan mato to'qiladi.",
      ["Paxta, ipak, jun, bambuk — tabiiy tolalar; poliefir, spandeks — sun'iy tolalar.", "Tolalar qayishqoq hamda issiqlik va tokni o'tkazmaydi.", "Ba'zi tolalar suvni yaxshi yutadi, boshqalari esa suv yuqtirmaydi."], "Tola: tabiiy yoki sun'iy."),
    C("c4_paxta_jun", "Paxta va jun", "4.3", 70, "Paxta mustahkam va suvni yutuvchi — yengil kiyim; jun issiqlikni yaxshi saqlaydi — issiq kiyim.",
      ["Paxta: mustahkam, absorbent (yutuvchi), shaffof emas — yengil kiyimlar.", "Jun: issiqlikni yaxshi saqlaydi, qayishqoq, shaffof emas — issiq kiyimlar."], "Paxta — yengil; jun — issiq."),
    C("c4_ipak_kevlar", "Ipak, spandeks, kevlar", "4.3", 71, "Ipak — sharf; spandeks — cho'milish kiyimi; kevlar — o'q o'tkazmaydigan nimcha.",
      ["Ipak: yumshoq, issiqlikni yaxshi saqlaydi, yengil — sharflar.", "Spandeks: mustahkam, tez quriydi, elastik (cho'zilgandan so'ng qayta asl holatiga qaytadi) — cho'milish kiyimlari.", "Kevlar: juda mustahkam, issiqlikni yaxshi saqlaydi — o'q o'tkazmaydigan nimchalar."], "Kevlar — o'qdan himoya."),
    C("c4_kompozit", "Kompozit moddalar", "4.3", 72, "Kompozit moddalar har xil xususiyatlarga ega ikki yoki undan ortiq moddalardan iborat.",
      ["Ilm-fan va texnologiya yordamida yangi moddalar ixtiro qilinmoqda; ularning aksariyati kompozit moddalardir.", "Kompozit modda — har xil xususiyatli ikki yoki undan ortiq moddalar birikmasi."], "Kompozit = bir necha moddadan."),
    C("c4_ugl_kompozit", "Uglerod tolali kompozit", "4.3", 72, "Uglerod tolali kompozit mustahkam va yengil: samolyot, velosiped, sport avtomobili va tennis raketkasi tayyorlanadi.",
      ["Uglerod tolasi va uning kompozitlaridan samolyot, velosiped, sport avtomobili, tennis raketkalari yasaladi.", "Moddalar mustahkamroq va yengilroq bo'lgani uchun uglerod toladan foydalaniladi.", "Samolyot korpusi alyuminiy qotishma o'rniga uglerod tolali kompozitdan bo'lsa, yengilroq bo'ladi va yoqilg'i sarfi kamayadi."], "Uglerod tola — mustahkam va yengil."),
    C("c4_aerogel", "Aerogel", "4.3", 72, "Aerogel — 95–99% havodan iborat, zichligi juda kichik qattiq modda; issiqlik va tovushni o'tkazmaydigan juda yaxshi izolyator.",
      ["Aerogel ko'plab mayda g'ovaklardan iborat, zichligi juda kichik qattiq modda.", "G'ovaklardagi havo issiqlik va tovushning tez o'tishiga imkon bermaydi — ajoyib izolyator.", "Binolarni izolyatsiyalash, juda yengil va issiq qishki kiyimlar tayyorlashda ishlatilishi mumkin."], "Aerogel — havodan iborat izolyator.")
  ]);

  q("e01", "c4_fizik_xossa", 1, "Fizik xossa nima?", "Moddaning tarkibini o'zgartirmasdan kuzatish va o'lchash mumkin bo'lgan xususiyati",
    [["Moddaning boshqa moddaga aylanishi", "Bu kimyoviy reaksiya.", "c3_reaksiya"], ["Moddaning formulasi", "Formula tarkibni ko'rsatadi, fizik xossa emas."], ["Faqat moddaning rangi", "Rang fizik xossalardan biri, xolos."]]);
  q("e02", "c4_fizik_xossa", 1, "Quyidagilardan qaysi biri moddaning fizik xossasi?", "Suyuqlanish harorati",
    [["Moddaning narxi", "Narx fizik xossa emas."], ["Moddaning nomi", "Nom fizik xossa emas."], ["Do'konda sotilishi", "Bu moddaning xossasi emas."]]);
  q("e03", "c4_mustahkamlik", 1, "Mustahkamlik nima?", "Moddaning buzilmasdan yoki yirtilmasdan yuk ko'tara olish xususiyati",
    [["Tortilganda uzayish xususiyati", "Bu cho'ziluvchanlik.", "c4_cho_ziluvchan"], ["Tirnalishga chidamlilik", "Bu qattiqlik.", "c4_qattiqlik"], ["Sinmasdan egilish xususiyati", "Bu qayishqoqlik.", "c4_qayishqoq"]]);
  q("e04", "c4_mustahkamlik", 1, "3 kg yuk solinganda qog'oz paket yirtildi, polietilen paket yirtilmadi. Qaysi biri mustahkamroq?", "Polietilen paket",
    [["Qog'oz paket", "U yirtilib ketdi."], ["Ikkalasi teng", "Ular turlicha natija ko'rsatdi."], ["Aniqlab bo'lmaydi", "Tajriba natijasi aniq."]]);
  q("e05", "c4_cho_ziluvchan", 1, "Cho'ziluvchanlik nima?", "Modda tortilganda uzayish xususiyati",
    [["Moddaning bolg'a bilan yupqalanishi", "Bu bolg'alanuvchanlik.", "c4_bolgalanuvchan"], ["Moddaning sinmasdan bukilishi", "Bu qayishqoqlik.", "c4_qayishqoq"], ["Yuk ko'tarish xususiyati", "Bu mustahkamlik.", "c4_mustahkamlik"]]);
  q("e06", "c4_cho_ziluvchan", 2, "Nima uchun metallardan simlar tayyorlanadi?", "Metallar cho'ziluvchan",
    [["Metallar bolg'alanmaydi", "Metallar bolg'alanuvchan ham."], ["Metallar shaffof", "Metallar shaffof emas."], ["Metallar juda yengil", "Metallarning zichligi katta."]]);
  q("e07", "c4_bolgalanuvchan", 1, "Bolg'alanuvchanlik nima?", "Moddaga bolg'a yoki bosim bilan ishlov berilganda yupqalashish va yoyilish xususiyati",
    [["Tortilganda uzayish", "Bu cho'ziluvchanlik.", "c4_cho_ziluvchan"], ["Tirnalishga chidamlilik", "Bu qattiqlik.", "c4_qattiqlik"], ["Elektr tokini o'tkazish", "Bu elektr o'tkazuvchanlik.", "c4_elektr"]]);
  q("e08", "c4_bolgalanuvchan", 2, "Sof oltindan nima yasash mumkin, chunki u bolg'alanuvchan?", "Yupqa folga",
    [["Elastik rezina", "Oltindan rezina yasalmaydi."], ["Shaffof oyna", "Oltin shaffof emas."], ["Plastmassa paket", "Oltindan plastmassa yasalmaydi."]]);
  q("e09", "c4_qayishqoq", 1, "Qayishqoqlik nima?", "Moddaning sinmasdan bukilishi, ya'ni egilish xususiyati",
    [["Tirnalishga chidamlilik", "Bu qattiqlik.", "c4_qattiqlik"], ["Yupqalashish va yoyilish", "Bu bolg'alanuvchanlik.", "c4_bolgalanuvchan"], ["Issiqlikni o'tkazish", "Bu issiqlik o'tkazuvchanlik.", "c4_issiqlik"]]);
  q("e10", "c4_qayishqoq", 2, "Mis simni «A» harfi shaklida egish mumkin. Bu qaysi xossa bilan bog'liq?", "Qayishqoqlik",
    [["Qattiqlik", "Qattiqlik — tirnalishga chidamlilik.", "c4_qattiqlik"], ["Zichlik", "Zichlik hajm birligidagi massa.", "c4_zichlik"], ["Qaynash harorati", "Bu issiqlik bilan bog'liq xossa.", "c4_qaynash"]]);
  q("e11", "c4_qattiqlik", 1, "Qattiqlik nima?", "Moddaning tirnalishga chidamlilik xususiyati",
    [["Yuk ko'tara olish xususiyati", "Bu mustahkamlik.", "c4_mustahkamlik"], ["Sinmasdan egilish", "Bu qayishqoqlik.", "c4_qayishqoq"], ["Elektr o'tkazish", "Bu elektr o'tkazuvchanlik.", "c4_elektr"]]);
  q("e12", "c4_qattiqlik", 2, "Qattiqroq modda yumshoqroq moddaga nisbatan nimani qila oladi?", "Uni tirnay oladi",
    [["Uni suyuqlantira oladi", "Qattiqlik tirnalishga oid."], ["Uni egib sindirmaydi", "Bu qayishqoqlikka oid."], ["Uni suvda cho'ktiradi", "Bu zichlikka oid."]]);
  q("e13", "c4_moos", 1, "Moos shkalasida eng qattiq mineral qaysi?", "Olmos (10)",
    [["Talk (1)", "Talk — eng yumshoq."], ["Kvars (7)", "Kvars 7, olmos 10."], ["Gips (2)", "Gips yumshoq."]]);
  q("e14", "c4_moos", 1, "Moos shkalasida eng yumshoq mineral qaysi?", "Talk (1)",
    [["Olmos (10)", "Olmos — eng qattiq."], ["Korund (9)", "Korund qattiq."], ["Ohaktosh (3)", "Ohaktosh 3."]]);
  q("e15", "c4_moos", 2, "Mis tanga (3,5) yordamida qaysi mineralni tirnash mumkin?", "Gips (2)",
    [["Fluorit (4)", "Fluorit tangadan qattiqroq."], ["Kvars (7)", "Kvars ancha qattiq."], ["Olmos (10)", "Olmos eng qattiq."]]);
  q("e16", "c4_suyuqlanish", 1, "Suyuqlanish harorati nima?", "Moddaning qattiq holatdan suyuq holatga o'tish harorati",
    [["Moddaning qaynash harorati", "Bu suyuqlikdan gazga o'tish harorati.", "c4_qaynash"], ["Moddaning muzlash joyi", "Bunday ta'rif emas."], ["Xona harorati", "Bu xona harorati."]]);
  q("e17", "c4_suyuqlanish", 2, "Misning suyuqlanish harorati 1085 °C. Mis xona haroratida qanday holatda?", "Qattiq holatda",
    [["Suyuq holatda", "Xona harorati 1085 °C dan ancha past."], ["Gaz holatda", "Mis xona haroratida gaz emas."], ["Plazma holatda", "Bunday emas."]]);
  q("e18", "c4_qaynash", 1, "Qaynash harorati nima?", "Moddaning qaynaydigan va suyuqlikdan gaz holatiga o'tadigan harorati",
    [["Qattiq holatdan suyuq holatga o'tish harorati", "Bu suyuqlanish harorati.", "c4_suyuqlanish"], ["Moddaning eng past harorati", "Bunday ta'rif emas."], ["Faqat suv qaynaydigan harorat", "Har bir moddaning o'z qaynash harorati bor."]]);
  q("e19", "c4_qaynash", 2, "Kislorod −183 °C da qaynaydi. U nima uchun xona haroratida gaz holatida?", "Xona harorati uning qaynash haroratidan ancha yuqori",
    [["Xona harorati uning qaynash haroratidan past", "Aksincha: xona harorati −183 °C dan yuqori."], ["Kislorod hech qachon suyuq bo'lmaydi", "U −183 °C dan past haroratda suyuq."], ["Kislorod metall", "Kislorod metallmas."]]);
  q("e20", "c4_qaynash", 3, "Azotning suyuqlanish harorati −210 °C, qaynash harorati −196 °C. −200 °C da azot qanday holatda bo'ladi?", "Suyuq holatda",
    [["Gaz holatda", "−200 °C qaynash haroratidan (−196 °C) past."], ["Qattiq holatda", "−200 °C suyuqlanish haroratidan (−210 °C) yuqori."], ["Aniqlab bo'lmaydi", "Haroratlar bo'yicha aniqlanadi."]]);
  q("e21", "c4_zichlik", 1, "Zichlik nima?", "Moddaning hajm birligidagi massasi",
    [["Moddaning umumiy massasi", "Zichlik massaning hajmga nisbati."], ["Moddaning rangi", "Bunday emas."], ["Moddaning qattiqligi", "Bu boshqa xossa.", "c4_qattiqlik"]]);
  q("e22", "c4_zichlik", 2, "1 cm³ misning massasi 8,96 g. Misning zichligi qancha?", "8,96 g/cm³",
    [["1 g/cm³", "Bu suvning zichligi."], ["0,896 g/cm³", "1 cm³ ning massasi — 8,96 g."], ["89,6 g/cm³", "1 cm³ massa — 8,96 g."]]);
  q("e23", "c4_zichlik", 2, "Nima uchun yog'och g'o'la suv yuzida qalqib turadi?", "Yog'ochning zichligi suvnikidan kichik",
    [["Yog'ochning zichligi suvnikidan katta", "Zichligi katta bo'lsa, cho'kardi."], ["Yog'och suvni yutmaydi", "Sabab zichlikda."], ["Yog'och shaffof", "Shaffoflik aloqasiz."]]);
  q("e24", "c4_zichlik", 2, "Aksariyat metallarning zichligi suvnikidan katta. Shuning uchun ular suvda...", "cho'kadi",
    [["qalqib turadi", "Zichligi katta bo'lgani uchun cho'kadi."], ["bug'lanadi", "Bunday emas."], ["erib ketadi", "Metallar suvda erimaydi."]]);
  q("e25", "c4_elektr", 1, "Elektr tokini yaxshi o'tkazadigan moddalar nima deyiladi?", "Elektr o'tkazgichlar",
    [["Dielektriklar", "Dielektriklar tokni o'tkazmaydi."], ["Termoizolyatorlar", "Bular issiqlikni o'tkazmaydi.", "c4_issiqlik"], ["Qotishmalar", "Qotishma — metall aralashmasi.", "c4_qotishma"]]);
  q("e26", "c4_elektr", 2, "Nima uchun elektr sim qoplamasi plastmassadan tayyorlanadi?", "Plastmassa elektr tokini o'tkazmaydi (dielektrik)",
    [["Plastmassa elektr tokini yaxshi o'tkazadi", "U o'tkazmaydi."], ["Plastmassa yaltiroq", "Bu sababga aloqador emas."], ["Plastmassa og'ir", "Plastmassa yengil."]]);
  q("e27", "c4_issiqlik", 1, "Issiqlikni o'tkazmaydigan moddalar nima deyiladi?", "Termoizolyatorlar",
    [["Issiqlik o'tkazgichlar", "Ular issiqlikni o'tkazadi."], ["Dielektriklar", "Dielektriklar elektr tokini o'tkazmaydi.", "c4_elektr"], ["Elektr o'tkazgichlar", "Ular elektr tokini o'tkazadi.", "c4_elektr"]]);
  q("e28", "c4_issiqlik", 2, "Nima uchun qaynoq taomni plastik yoki chinni qoshiq bilan ichish osonroq?", "Ular issiqlikni metall qoshiq kabi tez o'tkazmaydi",
    [["Ular metalldan og'irroq", "Sabab issiqlik o'tkazuvchanlikda."], ["Ular elektr o'tkazadi", "Sabab bu emas."], ["Ular yaltiroq", "Yaltiroqlik sabab emas."]]);
  q("e29", "c4_jadval_xossa", 2, "«Modda tortilganda uzayish xususiyati» qaysi fizik xossaning ta'rifi?", "Cho'ziluvchanlik",
    [["Mustahkamlik", "Mustahkamlik — yuk ko'tara olish.", "c4_mustahkamlik"], ["Qayishqoqlik", "Qayishqoqlik — sinmasdan egilish.", "c4_qayishqoq"], ["Bolg'alanuvchanlik", "Bolg'alanuvchanlik — yupqalashish.", "c4_bolgalanuvchan"]]);
  q("e30", "c4_jadval41", 2, "4.1-jadvalga ko'ra, qaysi modda eng katta zichlikka ega?", "Platina (21,50 g/cm³)",
    [["Simob (13,53 g/cm³)", "Platinaning zichligi katta."], ["Rux (7,13 g/cm³)", "Bu platinadan kichik."], ["Brom (3,10 g/cm³)", "Bu ancha kichik."]]);
  q("e31", "c4_jadval41", 2, "4.1-jadvalga ko'ra, qaysi moddaning suyuqlanish harorati eng past?", "Vodorod (−259,2 °C)",
    [["Xlor (−101,5 °C)", "Vodorodniki bundan past."], ["Simob (−38,8 °C)", "Bu ancha yuqori."], ["Platina (1768,2 °C)", "Bu eng yuqori."]]);
  q("e32", "c4_metall", 1, "Quyidagi xossalardan qaysi biri metallarga xos?", "Urilganda jaranglab ovoz chiqaradi",
    [["Yaltiroq emas", "Bu metallmaslarga xos.", "c4_metallmas"], ["Zichligi kichik", "Bu metallmaslarga xos.", "c4_metallmas"], ["Elektr tokini o'tkazmaydi", "Metallar o'tkazadi."]]);
  q("e33", "c4_metallmas", 1, "Quyidagi xossalardan qaysi biri metallmaslarga xos?", "Bolg'alanuvchan emas, urilganda jaranglamaydi",
    [["Yaltiroq, zichligi katta", "Bu metallarga xos.", "c4_metall"], ["Cho'ziluvchan", "Metallmaslar cho'ziluvchan emas."], ["Elektr tokini yaxshi o'tkazadi", "Bu metallarga xos.", "c4_metall"]]);
  q("e34", "c4_royxat", 1, "Quyidagilardan qaysi biri metall?", "Qo'rg'oshin",
    [["Fosfor", "Fosfor — metallmas."], ["Argon", "Argon — metallmas (inert gaz)."], ["Ftor", "Ftor — metallmas."]]);
  q("e35", "c4_royxat", 1, "Quyidagilardan qaysi biri metallmas?", "Oltingugurt",
    [["Titan", "Titan — metall."], ["Nikel", "Nikel — metall."], ["Qalay", "Qalay — metall."]]);
  q("e36", "c4_oltin", 2, "Oltinning zichligi qancha?", "19,3 g/cm³",
    [["1 g/cm³", "Bu suvning zichligi."], ["8,96 g/cm³", "Bu misning zichligi.", "c4_zichlik"], ["1064 g/cm³", "1064 — suyuqlanish harorati (°C)."]]);
  q("e37", "c4_oltin", 2, "Oltinning suyuqlanish harorati qancha?", "1064 °C",
    [["2836 °C", "Bu qaynash harorati."], ["19,3 °C", "19,3 — zichligi."], ["25 °C", "Bu xona harorati."]]);
  q("e38", "c4_kundalik", 1, "Kundalik hayotdagi buyumlar asosan qaysi moddalardan tayyorlanadi?", "Metall, shisha, keramika, tola va plastmassa",
    [["Faqat metall", "Boshqa moddalar ham ishlatiladi."], ["Faqat plastmassa", "Boshqa moddalar ham ishlatiladi."], ["Faqat shisha", "Boshqa moddalar ham ishlatiladi."]]);
  q("e39", "c4_kundalik", 1, "Buyum uchun modda qanday tanlanadi?", "Moddaning fizik va boshqa xususiyatlariga qarab",
    [["Narxiga qarab faqat", "Asosiy mezon — xususiyat."], ["Rangiga qarab faqat", "Asosiy mezon — xususiyat."], ["Tasodifiy", "Xossalarga qarab tanlanadi."]]);
  q("e40", "c4_qotishma", 1, "Qotishma nima?", "Metallga oz miqdorda boshqa metall yoki metallmas qo'shib hosil qilingan material",
    [["Faqat sof metall", "Qotishma sof metall emas."], ["Metallning rangini o'zgartirgan bo'yoq", "Qotishma material."], ["Metall oksid", "Bu boshqa tushuncha."]]);
  q("e41", "c4_qotishma", 2, "Po'lat qaysi moddalarning qotishmasi?", "Temir va oz miqdordagi uglerod",
    [["Mis va rux", "Bu jez (latun)."], ["Mis va qalay", "Bu bronza."], ["Oltin va kumush", "Bu po'lat emas."]]);
  q("e42", "c4_qotishma", 2, "Nima uchun metallarga boshqa moddalar qo'shib qotishma hosil qilinadi?", "Qattiqroq va mustahkamroq bo'lishi uchun",
    [["Yumshoqroq bo'lishi uchun", "Maqsad — qattiqlik va mustahkamlik."], ["Rangini o'zgartirish uchun", "Asosiy maqsad bu emas."], ["Zichligini kamaytirish uchun", "Asosiy maqsad mustahkamlik."]]);
  q("e43", "c4_metall_ishl", 2, "Nima uchun tova po'latdan tayyorlanadi?", "Po'lat issiqlikni o'tkazadi va suyuqlanish harorati yuqori",
    [["Po'lat issiqlikni o'tkazmaydi", "Po'lat issiqlik o'tkazuvchan."], ["Po'lat shaffof", "Po'lat shaffof emas."], ["Po'lat juda yengil", "Asosiy sabab bu emas."]]);
  q("e44", "c4_metall_ishl", 2, "Nima uchun velosiped ramasi alyuminiy qotishmasidan yasaladi?", "Bolg'alanuvchan, mustahkam va yengil",
    [["Qayishqoq emas va og'ir", "U yengil bo'lgani uchun tanlanadi."], ["Shaffof va mo'rt", "Alyuminiy shaffof emas."], ["Elektr tokini o'tkazmaydi", "Bu sabab emas."]]);
  q("e45", "c4_metall_ishl", 2, "Oltindan zargarlik buyumlari nima uchun yasaladi?", "Yaltiroq, cho'ziluvchan va bolg'alanuvchan",
    [["Qora rangda va mo'rt", "Oltin yaltiroq, sariq."], ["Shaffof", "Oltin shaffof emas."], ["Zichligi juda kichik", "Oltinning zichligi katta (19,3 g/cm³)."]]);
  q("e46", "c4_shisha", 1, "Shisha qanday modda?", "Qattiq va mo'rt, ko'pincha shaffof",
    [["Qayishqoq va yumshoq", "Shisha qayishqoq emas, oson sinadi."], ["Elektr tokini yaxshi o'tkazuvchi", "Shisha tokni yaxshi o'tkazmaydi."], ["Doim qora rangli", "Ko'pincha shaffof."]]);
  q("e47", "c4_shisha_ishl", 2, "Optik shisha qayerlarda ishlatiladi?", "Kamera, ko'zoynak va mikroskop linzalarini tayyorlashda",
    [["Deraza oynalarida faqat", "Deraza uchun qurilish shishasi."], ["Elektr kabellarida", "Kabellarda optik tola ishlatiladi.", "c4_shisha_ishl2"], ["Sovitkich izolyatsiyasida", "Bu shisha tolali mato.", "c4_shisha_ishl2"]]);
  q("e48", "c4_shisha_ishl", 2, "Qurilish shishasi qanday xossalarga ega?", "Mustahkam, qattiq va shaffof",
    [["Yumshoq va xira", "Qurilish shishasi mustahkam."], ["Faqat yupqa va mo'rt", "U mustahkam bo'lishi kerak."], ["Elektr tokini o'tkazadigan", "Bu xossasi emas."]]);
  q("e49", "c4_shisha_ishl2", 2, "Optik tola nima uchun ishlatiladi?", "Uzoq masofalarga tortiladigan aloqa kabellarini ishlab chiqarishda",
    [["Issiqlik izolyatsiyasi uchun", "Bu shisha tolali mato.", "c4_shisha_ishl2"], ["Laboratoriya idishlari uchun", "Bu issiqqa chidamli shisha.", "c4_shisha_ishl2"], ["Deraza yasash uchun", "Bu qurilish shishasi.", "c4_shisha_ishl"]]);
  q("e50", "c4_shisha_ishl2", 2, "Laboratoriya idishlari nima uchun yuqori haroratga chidamli shishadan yasaladi?", "Sinib ketmaydi va kimyoviy ta'sirlarga chidamli",
    [["Chunki u mo'rt", "Maqsad — sinmaslik."], ["Chunki u yengil", "Asosiy sabab chidamlilik."], ["Chunki u elektr o'tkazadi", "Bu sabab emas."]]);
  q("e51", "c4_keramika", 1, "Keramika nimadan va qanday tayyorlanadi?", "Gil tuproqni yuqori haroratda pishirish orqali",
    [["Neftdan kimyoviy usulda", "Bu plastmassa.", "c4_plastmassa"], ["Metallni eritib", "Bu metallurgiya."], ["Qum va soda aralashmasidan sovuq holda", "Keramika pishirib tayyorlanadi."]]);
  q("e52", "c4_keramika", 2, "Quyidagilardan qaysi biri keramikaga xos?", "Qattiq, mustahkam, issiqlik va tok izolyatori",
    [["Cho'ziluvchan va bolg'alanuvchan", "Keramika bunday emas."], ["Shaffof va qayishqoq", "Keramika shaffof emas."], ["Tok o'tkazuvchi metall", "Keramika izolyator."]]);
  q("e53", "c4_sopol_gisht", 2, "Nima uchun sirlanmagan sopol gultuvaklar uchun ishlatiladi?", "G'ovak bo'lgani uchun havo va suvni yaxshi o'tkazadi",
    [["Suv o'tkazmaydi", "U g'ovak, suv o'tkazadi."], ["Shaffof", "Shaffoflik aloqasiz."], ["Juda yengil plastmassa", "Bu sopol."]]);
  q("e54", "c4_sopol_gisht", 2, "Nima uchun g'isht binolar qurishda ishlatiladi?", "Mustahkam, qattiq, suv o'tkazmaydi va issiqlikni saqlaydi",
    [["Yengil va mo'rt", "G'isht mustahkam."], ["Suvni yutadi", "G'isht suv o'tkazmaydi."], ["Shaffof", "G'isht shaffof emas."]]);
  q("e55", "c4_keramika_ishl", 2, "Zamonaviy keramika kosmik kemada nima uchun ishlatiladi?", "Atmosferaga kirishda kuchli issiqlikdan himoya qilish uchun",
    [["Kemani og'irlashtirish uchun", "U yengil, kemaning vaznini oshirmaydi."], ["Elektr o'tkazish uchun", "U issiqlik izolyatori."], ["Rang berish uchun", "Maqsad himoya."]]);
  q("e56", "c4_keramika_ishl", 2, "Tish keramikasi nima uchun sun'iy tishlar yasashda ishlatiladi?", "Qattiq, silliq va tabiiy tishlarga o'xshaydi",
    [["Yumshoq va mo'rt", "Tish keramikasi qattiq."], ["Elektr o'tkazadi", "Bu sabab emas."], ["Sovuq saqlaydi", "Bu sabab emas."]]);
  q("e57", "c4_plastmassa", 1, "Plastmassalar qanday moddalar va ko'pi nimadan olinadi?", "Sun'iy moddalar; neftdan",
    [["Tabiiy moddalar; daraxtdan", "Plastmassalar sun'iy, ko'pi neftdan."], ["Metall qotishmalar; ruddadan", "Bu plastmassa emas."], ["Tabiiy tolalar; paxtadan", "Bu plastmassa emas."]]);
  q("e58", "c4_plastmassa", 2, "Plastmassalarning zichligi kichik bo'lgani nimaga imkon beradi?", "Ularni turli shakllarga keltirish va yengil buyumlar yasash",
    [["Ularni metallga aylantirish", "Bunday emas."], ["Ularni tok o'tkazuvchi qilish", "Plastmassalar tok o'tkazmaydi."], ["Ularni suvda eritish", "Plastmassa suvga chidamli."]]);
  q("e59", "c4_plastmassa_ishl", 1, "Baliq tutish qarmoq iplari qaysi plastmassadan tayyorlanadi?", "Neylon",
    [["Polietilen", "Polietilen — paketlar uchun."], ["Akril", "Akril — displey, ekranlar uchun."], ["Penopolistirol", "Bu issiqlik izolyatsiyasi uchun."]]);
  q("e60", "c4_plastmassa_ishl", 1, "Plastik paketlar qaysi plastmassadan tayyorlanadi?", "Polietilen",
    [["Neylon", "Neylon — ip uchun."], ["Akril", "Akril — displey uchun."], ["Polikarbonat", "Polikarbonat — shlem uchun."]]);
  q("e61", "c4_plastmassa_ishl", 2, "Ovqatni salqin holatda saqlovchi idishlar qaysi plastmassadan?", "Penopolistirol",
    [["Akril", "Akril ekran uchun."], ["Neylon", "Neylon ip uchun."], ["Polietilen", "Polietilen paket uchun."]]);
  q("e62", "c4_plastmassa_ishl2", 1, "Plastik suv idishlari (shishalar) qaysi plastmassadan tayyorlanadi?", "PET (polietilen tereftalat)",
    [["PVX", "PVX — o'yinchoqlar uchun."], ["Polikarbonat", "Polikarbonat — shlem uchun."], ["Neylon", "Neylon — ip uchun.", "c4_plastmassa_ishl"]]);
  q("e63", "c4_plastmassa_ishl2", 2, "Motoshlemlar qaysi plastmassadan tayyorlanadi?", "Polikarbonat",
    [["PET", "PET — suv idishlari uchun."], ["PVX", "PVX — o'yinchoqlar uchun."], ["Poliefir tola", "Poliefir — sport kiyimi uchun."]]);
  q("e64", "c4_plastmassa_ishl2", 2, "Bolalar o'yinchoqlari uchun qaysi plastmassa qulay (rang berish oson, chidamli)?", "PVX",
    [["PET", "PET — suv idishlari."], ["Polikarbonat", "Polikarbonat — shlem."], ["Neylon", "Neylon — ip.", "c4_plastmassa_ishl"]]);
  q("e65", "c4_plastik_chiqindi", 2, "Plastmassa chiqindilari nima uchun muammo?", "Tabiatda parchalanishi yuzlab yil davom etadi va tabiatni ifloslantiradi",
    [["Ular tez chirib ketadi", "Plastmassa uzoq parchalanadi."], ["Ular suvda eriydi", "Plastmassa suvda erimaydi."], ["Ular zararsiz", "Ular tabiatni ifloslantiradi."]]);
  q("e66", "c4_tola", 1, "Quyidagilardan qaysi biri tabiiy tola?", "Paxta",
    [["Poliefir", "Poliefir — sun'iy tola."], ["Spandeks", "Spandeks — sun'iy tola."], ["Kevlar", "Kevlar — sun'iy tola."]]);
  q("e67", "c4_paxta_jun", 2, "Issiq kiyimlar tayyorlash uchun qaysi tola ko'proq mos?", "Jun",
    [["Paxta", "Paxta yengil kiyim uchun."], ["Spandeks", "Spandeks cho'milish kiyimi uchun."], ["Kevlar", "Kevlar himoya buyumlari uchun."]]);
  q("e68", "c4_paxta_jun", 2, "Paxtaning «absorbent» ekani nimani anglatadi?", "Suvni yaxshi yutadi",
    [["Suvni o'tkazmaydi", "Absorbent — yutuvchi."], ["Tezda yonib ketadi", "Bu ma'no emas."], ["Elektr tokini o'tkazadi", "Bu ma'no emas."]]);
  q("e69", "c4_ipak_kevlar", 1, "O'q o'tkazmaydigan nimchalar qaysi tolaning chiqarilishidan tayyorlanadi?", "Kevlar",
    [["Ipak", "Ipak sharf uchun."], ["Paxta", "Paxta yengil kiyim uchun."], ["Spandeks", "Spandeks cho'milish kiyimi uchun."]]);
  q("e70", "c4_ipak_kevlar", 2, "Spandeksning «elastik» ekani nimani bildiradi?", "Cho'zilgandan so'ng asl holatiga qayta oladi",
    [["Suvni yutadi", "Bu absorbent."], ["O'q o'tkazmaydi", "Bu kevlar xossasi."], ["Elektr tokini o'tkazadi", "Bu ma'no emas."]]);
  q("e71", "c4_kompozit", 1, "Kompozit moddalar nima?", "Har xil xususiyatlarga ega ikki yoki undan ortiq moddalardan iborat moddalar",
    [["Bitta element atomlaridan iborat modda", "Bu oddiy modda."], ["Faqat metallar", "Kompozit — turli moddalar."], ["Sof suv", "Suv kompozit emas."]]);
  q("e72", "c4_ugl_kompozit", 2, "Nima uchun samolyot korpusi uglerod tolali kompozitdan yasalsa, foydali?", "Yengilroq bo'lib, yoqilg'i sarfini kamaytiradi",
    [["Og'irroq bo'lib, barqaror uchadi", "Kompozit yengilroq."], ["Elektr o'tkazadi", "Bu sabab emas."], ["Shaffof bo'ladi", "Bu sabab emas."]]);
  q("e73", "c4_aerogel", 2, "Aerogel qanday modda?", "Ko'plab mayda g'ovaklardan iborat, 95–99% havodan tarkib topgan, zichligi juda kichik qattiq modda",
    [["Og'ir metall", "Aerogel eng yengil qattiq modda."], ["Suyuq izolyator", "Aerogel qattiq modda."], ["Plastmassa paket", "Bunday emas."]]);
  q("e74", "c4_aerogel", 2, "Nima uchun aerogel yaxshi izolyator?", "G'ovaklaridagi havo issiqlik va tovushning tez o'tishiga imkon bermaydi",
    [["U elektr tokini o'tkazadi", "Izolyatsiya issiqlik va tovush bilan bog'liq."], ["U juda og'ir", "Aerogel juda yengil."], ["U shaffof emas", "Izolyatsiya sababi — g'ovaklardagi havo."]]);

  A.tasks.push(
    { id: "u13", ch: 4, title: "Fizik xossalarni aniqlash", statement: "Ta'rifdan fizik xossani aniqlang (qattiqlik, mustahkamlik, qayishqoqlik, cho'ziluvchanlik, elektr o'tkazuvchanlik, issiqlik o'tkazuvchanlik).",
      steps: [
        { prompt: "1-qadam. «Modda bilan ko'plab boshqa moddalarni tirnash mumkin» — qaysi xossa?", c: "c4_qattiqlik", type: "text", accept: ["qattiqlik"], kw: ["qattiq"], show: "qattiqlik", wrong: { "mustahkamlik": "Mustahkamlik — yuk ko'tara olish." }, generic: "Tirnalishga chidamlilik qanday ataladi?" },
        { prompt: "2-qadam. «Modda sinmasdan yoki yirtilmasdan juda og'ir yukni ko'tara oladi» — qaysi xossa?", c: "c4_mustahkamlik", type: "text", accept: ["mustahkamlik"], kw: ["mustahkam"], show: "mustahkamlik", wrong: { "qattiqlik": "Qattiqlik — tirnalishga chidamlilik." }, generic: "Yuk ko'tara olish xususiyati." },
        { prompt: "3-qadam. «Moddani turli shakllarda egish mumkin» — qaysi xossa?", c: "c4_qayishqoq", type: "text", accept: ["qayishqoqlik"], kw: ["qayishqoq"], show: "qayishqoqlik", generic: "Sinmasdan bukilish xususiyati." },
        { prompt: "4-qadam. «Moddani sim shaklida tortish mumkin» — qaysi xossa?", c: "c4_cho_ziluvchan", type: "text", accept: ["cho'ziluvchanlik"], kw: ["cho'ziluvchan"], show: "cho'ziluvchanlik", wrong: { "bolg'alanuvchanlik": "Bolg'alanuvchanlik — urib yupqalash." }, generic: "Tortilganda uzayish xususiyati." },
        { prompt: "5-qadam. «Modda elektr tokini yaxshi o'tkazadi» — qaysi xossa?", c: "c4_elektr", type: "text", accept: ["elektro'tkazuvchanlik", "elektro'tkazuvchanligi"], kw: ["elektr"], show: "elektr o'tkazuvchanlik", wrong: { "issiqlik": "Issiqlik o'tkazuvchanlik — issiqlikni o'tkazish." }, generic: "Elektr tokini o'tkazish xususiyati." }
      ], answer: "Qattiqlik, mustahkamlik, qayishqoqlik, cho'ziluvchanlik, elektr o'tkazuvchanlik." },
    { id: "u14", ch: 4, title: "Zichlik va suvda cho'kish", statement: "Suvning zichligi 1 g/cm³. 1 cm³ F moddaning massasi 21,5 g.",
      steps: [
        { prompt: "1-qadam. F moddaning zichligi necha g/cm³?", c: "c4_zichlik", type: "num", answer: 21.5, wrong: { 1: "Bu suvning zichligi.", 20.5: "Ayirmang: 1 cm³ ning massasi — zichlik." }, generic: "Zichlik — 1 cm³ massasi." },
        { prompt: "2-qadam. F modda suvdan necha marta og'irroq (bir xil hajmda)?", c: "c4_zichlik", type: "num", answer: 21.5, wrong: { 20.5: "Ayirmang, bo'ling: 21,5 ÷ 1.", 22.5: "Qo'shmang, bo'ling." }, generic: "21,5 g ÷ 1 g." },
        { prompt: "3-qadam. F modda suvda cho'kadimi yoki qalqib turadimi?", c: "c4_zichlik", type: "text", accept: ["cho'kadi"], kw: ["cho'k"], show: "cho'kadi", wrong: { "qalqib": "Zichligi suvnikidan katta bo'lsa, cho'kadi.", "qalqiydi": "Zichligi suvnikidan katta bo'lsa, cho'kadi." }, generic: "Zichligi suvnikidan katta modda suvda qanday bo'ladi?" },
        { prompt: "4-qadam. Yog'ochning zichligi 0,5 g/cm³ bo'lsa, u suvda cho'kadimi yoki qalqib turadimi?", c: "c4_zichlik", type: "text", accept: ["qalqibturadi", "qalqiydi"], kw: ["qalqi"], show: "qalqib turadi", wrong: { "cho'kadi": "Zichligi suvnikidan kichik bo'lsa, qalqib turadi." }, generic: "0,5 < 1 — kichikmi yoki kattami?" }
      ], answer: "21,5 g/cm³; 21,5 marta; cho'kadi; yog'och qalqib turadi." },
    { id: "u15", ch: 4, title: "Moos shkalasi", statement: "Moos shkalasi: talk 1, gips 2, ohaktosh 3, fluorit 4, apatit 5, ortoklaz 6, kvars 7, topaz 8, korund 9, olmos 10. Tirnoq 2,5; mis tanga 3,5; temir mix 4,5; shisha 5,5.",
      steps: [
        { prompt: "1-qadam. Eng qattiq mineral qaysi?", c: "c4_moos", type: "text", accept: ["olmos"], show: "olmos", wrong: { "talk": "Talk — eng yumshoq (1)." }, generic: "10 balli mineral." },
        { prompt: "2-qadam. Eng yumshoq mineral qaysi?", c: "c4_moos", type: "text", accept: ["talk"], show: "talk", wrong: { "olmos": "Olmos — eng qattiq (10)." }, generic: "1 balli mineral." },
        { prompt: "3-qadam. Tirnoq (2,5) bilan talkni tirnash mumkinmi? (ha / yo'q)", c: "c4_moos", type: "text", accept: ["ha"], kw: ["ha"], show: "ha", wrong: { "yo'q": "Tirnoq (2,5) talk (1) dan qattiqroq — tirnaydi." }, generic: "2,5 va 1 ni solishtiring." },
        { prompt: "4-qadam. Mis tanga (3,5) bilan fluoritni (4) tirnash mumkinmi? (ha / yo'q)", c: "c4_moos", type: "text", accept: ["yo'q"], kw: ["yoq"], show: "yo'q", wrong: { "ha": "Fluorit (4) tangadan (3,5) qattiqroq — tanga uni tirnay olmaydi." }, generic: "3,5 va 4 ni solishtiring." }
      ], answer: "Olmos; talk; ha; yo'q." },
    { id: "u16", ch: 4, title: "Buyum uchun material tanlash", statement: "Buyumni tayyorlash uchun mos moddani yozing (po'lat, plastmassa, alyuminiy, shisha, keramika va h.k.).",
      steps: [
        { prompt: "1-qadam. Tova (kosasi) qaysi materialdan? (xossasi: issiqlikni o'tkazadi, suyuqlanish harorati yuqori)", c: "c4_metall_ishl", type: "text", accept: ["po'lat", "metall"], kw: ["po'lat", "metall"], show: "po'lat (metall)", wrong: { "plastmassa": "Plastmassa issiqlikni o'tkazmaydi va past haroratda suyuqlanadi." }, generic: "Yuqori haroratga bardosh beradigan metall qotishma." },
        { prompt: "2-qadam. Tovaning tutqichi qaysi materialdan? (issiqlikni o'tkazmasligi kerak)", c: "c4_plastmassa", type: "text", accept: ["plastmassa"], kw: ["plast"], show: "plastmassa", wrong: { "metall": "Metall issiqlikni o'tkazadi — tutqich qizib ketardi.", "po'lat": "Po'lat issiqlikni o'tkazadi." }, generic: "Issiqlikni o'tkazmaydigan modda." },
        { prompt: "3-qadam. Elektr kabellari uchun qaysi metall? (cho'ziluvchan, elektr o'tkazuvchan, yengil)", c: "c4_metall_ishl", type: "text", accept: ["alyuminiy"], kw: ["alyumin", "mis"], show: "alyuminiy (yoki mis)", generic: "Yengil va cho'ziluvchan metall." },
        { prompt: "4-qadam. Sim qoplamasi (tok o'tkazmasligi kerak) uchun qaysi modda?", c: "c4_elektr", type: "text", accept: ["plastmassa"], kw: ["plast"], show: "plastmassa (dielektrik)", wrong: { "metall": "Metall tokni o'tkazadi." }, generic: "Dielektrik modda." },
        { prompt: "5-qadam. Kamera va mikroskop linzalari uchun qaysi material?", c: "c4_shisha_ishl", type: "text", accept: ["optikshisha", "shisha"], kw: ["shisha"], show: "optik shisha", generic: "Shaffof va yorug'likni sindiradigan material." }
      ], answer: "Tova — po'lat; tutqich — plastmassa; kabel — alyuminiy/mis; sim qoplamasi — plastmassa; linza — optik shisha." },
    { id: "u17", ch: 4, title: "Azotning holati haroratga qarab", statement: "Azotning suyuqlanish harorati −210 °C, qaynash harorati −196 °C. Quyidagi haroratlarda azot qanday holatda?",
      steps: [
        { prompt: "1-qadam. −200 °C da (qattiq, suyuq yoki gaz)?", c: "c4_qaynash", type: "text", accept: ["suyuq"], kw: ["suyuq"], show: "suyuq", wrong: { "gaz": "−200 °C qaynash haroratidan (−196) past — gaz emas.", "qattiq": "−200 °C suyuqlanish haroratidan (−210) yuqori — qattiq emas." }, generic: "−210 < −200 < −196." },
        { prompt: "2-qadam. −230 °C da?", c: "c4_suyuqlanish", type: "text", accept: ["qattiq"], kw: ["qattiq"], show: "qattiq", wrong: { "suyuq": "−230 °C suyuqlanish haroratidan (−210) past — qattiq.", "gaz": "−230 °C da azot gaz emas." }, generic: "−230 < −210." },
        { prompt: "3-qadam. 0 °C (xona harorati) da?", c: "c4_qaynash", type: "text", accept: ["gaz"], kw: ["gaz"], show: "gaz", wrong: { "suyuq": "0 °C qaynash haroratidan (−196) ancha yuqori — gaz.", "qattiq": "0 °C da azot qattiq emas." }, generic: "0 > −196." }
      ], answer: "−200 °C — suyuq; −230 °C — qattiq; 0 °C — gaz." }
  );
})();
