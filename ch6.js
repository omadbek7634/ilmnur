/* 6-bob. Aralashmalar (94–116-fayl betlari; kitob raqami 110-fayl betidan boshlab +2) */
(function () {
  const A = window.ILMNUR, q = A.q;
  const C = (id, title, section, page, note, steps, remember) => ({ id, title, section, page, note, steps, remember });
  A.addConcepts(6, [
    C("c6_aralashma", "Aralashma nima", "6.1", 95, "Aralashma — bir-biri bilan kimyoviy bog'lanmagan ikki yoki undan ortiq oddiy modda va/yoki murakkab moddalardan iborat.",
      ["Kundalik hayotda duch keladigan ko'plab moddalar aralashmalardir.", "Qattiq, suyuq yoki gazsimon moddalar birgalikda aralashmalarni hosil qilishi mumkin."], "Aralashma — kimyoviy bog'lanmagan moddalar."),
    C("c6_tuz_eritma", "Tuz eritmasi — aralashma", "6.1", 95, "Tuz suv bilan aralashtirilganda hech qanday kimyoviy reaksiya sodir bo'lmaydi: tuz eritmasi aralashma, murakkab modda emas.",
      ["Tuzning suvda erishi — fizik jarayon.", "Suvni bug'latib, eritma tarkibidan tuzni ajratib olish mumkin.", "Shuning uchun tuz eritmasi aralashmalarga mansub."], "Erish — fizik jarayon."),
    C("c6_havo", "Havo — gazlar aralashmasi", "6.1", 95, "Havo turli gazlar aralashmasi; uning tarkibida suv bug'lari ham bor va ularning miqdori o'zgaruvchan.",
      ["Havo turli gazlar aralashmasidir.", "Toza va quruq havo tarkibi hajm bo'yicha: azot 78%, kislorod 21%, boshqa gazlar (asosan argon 0,9%, karbonat angidrid 0,04%)."], "Havo: 78% N₂, 21% O₂."),
    C("c6_havo_tarkib", "Havo tarkibi diagrammasi", "6.1", 95, "6.2-rasm: toza va quruq havoning hajm bo'yicha tarkibi — azot 78%, kislorod 21%, boshqa gazlar 1%.",
      ["Eng katta ulush azotniki (78%), keyin kislorod (21%).", "Boshqa gazlar (argon, karbonat angidrid va inert gazlar) birgalikda taxminan 1%."], "Azot 78%, kislorod 21%."),
    C("c6_mineral_suv", "Mineral suv", "6.1", 96, "Mineral suv — tarkibida natriy va kalsiy kabi minerallarni o'z ichiga olgan aralashma.",
      ["Mineral suv aralashma: suv va ma'lum minerallar.", "Gazlangan mineral suvga gazlash uchun karbonat angidrid qo'shiladi (pufakchalar)."], "Mineral suv — aralashma."),
    C("c6_qotishma", "Qotishmalar — aralashma", "6.1", 96, "Po'lat, jez va bronza qotishmalar — aralashmalar; metallarni kam miqdordagi boshqa metallar yoki metallmaslar bilan aralashtirib olinadi.",
      ["Qotishmalar sof metallarga qaraganda mustahkam va qattiq.", "Po'lat — temir, uglerod va boshqalar; jez — mis va rux; bronza — mis va qalay; nixrom — nikel va xrom."], "Qotishma = aralashma."),
    C("c6_qotishma_misol", "Qotishmalardan yasalgan buyumlar", "6.1", 96, "Nixrom sim, bronza qo'ng'iroq, jez karnay, po'lat choynak va tangalar qotishmalardan yasalgan.",
      ["Nixrom — nikel va xrom qotishmasi (sim).", "Bronza — mis va qalay (qo'ng'iroq); jez — mis va rux (karnay); po'lat — temir, uglerod va boshqa metall/metallmaslar (choynak)."], "Misollar: nixrom, bronza, jez, po'lat."),
    C("c6_eslab", "Shaklini «eslab qoluvchi» qotishmalar", "6.1", 97, "Bunday qotishmalar egilgan yoki bukilgandan keyin ma'lum haroratgacha qizdirilganda yana dastlabki shakliga qaytadi.",
      ["Qotishma o'zining dastlabki shaklini «eslab qoladi».", "Ayrim qotishmalar qizdirilmasdan ham o'z shakliga qayta oladi.", "Misol: nikel va titan qotishmasi; mis, rux va alyuminiy qotishmasi."], "«Xotira»li qotishma shaklini tiklaydi."),
    C("c6_eslab_ishl", "«Eslab qoluvchi» qotishmalarning qo'llanilishi", "6.1", 97, "Tish breketi, ko'zoynak gardishi, tibbiy stent, kosmik kema paneli — shaklini eslab qoluvchi qotishmadan.",
      ["Tish breketi va ko'zoynak yasashda ishlatiladi.", "Tibbiy stentlar (tomirlarni ochuvchi yurak jihozi) yasashda ishlatiladi.", "Xabbl kosmik teleskopining quyosh paneli shunday qotishmadan yasalgan."], "Tibbiyot va kosmosda ishlatiladi."),
    C("c6_ar_xossa", "Aralashmalarning umumiy xossalari", "6.1", 98, "Aralashma kimyoviy reaksiyasiz hosil bo'ladi, fizik jarayonlar bilan ajratiladi, tarkibiy qismlari xossasini saqlaydi va istalgan massa nisbatida aralashishi mumkin.",
      ["Kimyoviy reaksiyasiz hosil bo'ladi (gazlar aralashib havoni hosil qiladi).", "Fizik jarayonlar bilan ajratiladi (havo tarkibidagi gazlarni fraksion haydash bilan).", "Tarkibiy qismlari bilan bir xil xossaga ega (havo rangsiz, chunki gazlar rangsiz).", "Tarkibiy qismlari istalgan massa nisbatida aralashishi mumkin."], "Aralashma: tarkib o'zgaruvchan."),
    C("c6_ar_asosiy", "Aralashmalar: asosiy tushunchalar", "6.1", 98, "Aralashma — kimyoviy bog'lanmagan ikki yoki undan ortiq oddiy modda yoki murakkab moddadan iborat.",
      ["Kimyoviy reaksiya asosida hosil bo'lmaydi.", "Tarkibiy qismlarini fizik jarayonlar bilan ajratish mumkin.", "Tarkibiy qismlari bilan o'xshash xossaga ega; istalgan massa nisbatida aralashishi mumkin."], "4 ta xossa."),
    C("c6_temir_olt", "Temir va oltingugurt: aralashma va birikma", "6.2", 99, "Temir va oltingugurt aralashtirilsa — aralashma, qizdirilsa — murakkab modda (temir sulfid).",
      ["Temir va oltingugurt oddiy moddalar. O'zaro aralashtirilsa, temir va oltingugurt aralashmasi hosil bo'ladi.", "Aralashma qizdirilsa, kimyoviy reaksiya sodir bo'lib, temir sulfid — murakkab modda — hosil bo'ladi."], "Aralashtirish — fizik; qizdirish — kimyoviy reaksiya."),
    C("c6_diagramma_temir", "Temir + oltingugurt sxemasi", "6.2", 99, "6.11-rasm: temir qirindisi va oltingugurt kukunini aralashtirsak — aralashma, qizdirsak — temir sulfid.",
      ["Aralashtirilsa: temir va oltingugurt aralashmasi.", "Qizdirilsa: murakkab modda — temir sulfid."], "Aralashma yoki birikma — qanday ta'sir."),
    C("c6_jadval61", "Suyuqlanish va qaynash harorati jadvali", "6.2", 99, "6.1-jadvalda natriy, xlor, natriy xlorid, suv va natriy xlorid eritmasining suyuqlanish va qaynash haroratlari berilgan.",
      ["Natriy: 98 °C / 883 °C; xlor: −101 °C / −35 °C; natriy xlorid: 801 °C / 1465 °C; suv: 0 °C / 100 °C.", "Natriy xlorid eritmasi (aralashma): suyuqlanish va qaynash harorati turlicha."], "Aralashmada harorat turlicha."),
    C("c6_doimiy", "Doimiy va turlicha harorat", "6.2", 99, "Oddiy va murakkab moddalarning suyuqlanish va qaynash harorati doimiy; aralashmalarniki turlicha.",
      ["Oddiy va murakkab moddalar toza moddalardir: aniq suyuqlanish va qaynash haroratiga ega.", "Aralashmalarning xossalari tarkibiga ko'ra farqlanadi, harorati aniq emas."], "Toza modda — aniq harorat."),
    C("c6_farqlash", "Oddiy, murakkab modda va aralashmani farqlash", "6.2", 100, "Ularni xossalaridan tashqari, tarkibiy qismlar turiga va kimyoviy bog'lanishiga qarab ham farqlash mumkin.",
      ["Oddiy va murakkab moddalar ma'lum suyuqlanish va qaynash harorati, zichlik va o'tkazuvchanlikka ega.", "Aralashmalar sof moddalar emas; xossalari tarkibiga bog'liq, aniq harorati yo'q.", "Moddani uni tashkil etgan atomlar turi va kimyoviy bog'lanishiga qarab farqlash mumkin."], "Toza modda ≠ aralashma."),
    C("c6_magnit", "Magnit yordamida ajratish", "6.3", 101, "Temir magnitga tortiladi, oltingugurt tortilmaydi — shuning uchun temir va oltingugurt aralashmasi magnit yordamida ajratiladi.",
      ["Aralashmaning tarkibiy qismlari xossalariga qarab ajratiladi.", "Temirni magnit bilan ajratib olish mumkin."], "Magnit temirni ajratadi."),
    C("c6_usullar", "Ajratish usullari", "6.3", 101, "Ajratish usullari: filtrlash, bug'latish, distillash va xromatografiya; ular fizik jarayonlar, yangi modda hosil bo'lmaydi.",
      ["Aralashma tarkibiy qismlarining xossalariga qarab ajratiladi.", "Bu usullar fizik jarayonlar bo'lib, yangi moddalar hosil qilmaydi."], "4 usul — fizik."),
    C("c6_filtrlash", "Filtrlash", "6.3", 101, "Filtrlash — suyuqlik va erimaydigan qattiq moddani filtr qog'oz yordamida ajratish.",
      ["Loyqa suvdan tuproqni filtrlash orqali ajratish mumkin.", "Filtr qog'ozidan suv o'tadi, loy o'tolmaydi.", "Filtr qog'ozidan o'tgan suyuqlik filtrat deyiladi."], "Filtrlash: suv o'tadi, qattiq qoladi."),
    C("c6_filtr_sxema", "Filtrlash bosqichlari", "6.3", 101, "1) aralashma filtr qog'oziga quyiladi; 2) qattiq zarrachalar qog'ozda qoladi; 3) o'tgan suyuqlik — filtrat.",
      ["Aralashma filtr qog'oziga quyiladi (qog'ozda juda mayda teshikchalar bor).", "Kichik teshiklar zarrachalarni ushlab qoladi, qattiq va yirik zarrachalar qog'ozda qoladi.", "Filtr qog'ozidan o'tgan suyuqlik yoki modda — filtrat."], "Filtrat — o'tgan suyuqlik."),
    C("c6_filtr_misol", "Filtrlash misollari", "6.3", 102, "Havo filtri, moy filtri va choy qog'ozi — kundalik hayotdagi filtrlash misollari.",
      ["Changyutkich filtri chang va qattiq zarrachalarni tutib, toza havoni o'tkazadi.", "Avtotransportda dvigatel moyidagi mayda zarrachalarni moy filtri tutadi.", "Choy qadog'i choy bargini tutib, suvni o'tkazadi."], "Filtr zarrachani ushlaydi."),
    C("c6_suv_tozalash", "Suvni tozalash inshooti", "6.3", 102, "Suvni tozalash inshootlarida qum, shag'al va toshdan iborat qatlamlar qattiq zarrachalarni tutadi.",
      ["Qum filtrlari suvdagi qattiq zarrachalarni cho'ktirish uchun ishlatiladi.", "Qatlamlar: qum, shag'al, toshlar, sim to'r; filtrlangan suv ostdan chiqadi."], "Qum filtri suvni tozalaydi."),
    C("c6_bugalatish", "Bug'latish", "6.3", 102, "Tuzli eritma filtr qog'ozidan o'tadi, shuning uchun tuz bug'latish usuli bilan ajratiladi: erituvchi bug'lanib, qattiq modda qoladi.",
      ["Tuz eritmasidan tuzni filtrlash bilan ajratib bo'lmaydi.", "Eritma qizdirilganda suv bug'lanadi va qoldiq sifatida qattiq tuz qoladi."], "Bug'latish — erituvchi ketadi, tuz qoladi."),
    C("c6_bug_lab", "Laboratoriyada bug'latish", "6.3", 103, "Eritma suv hammomi yoki gaz lampasida qizdiriladi; suv bug'lanadi va qattiq modda (tuz) qoladi.",
      ["1) Eritma suv hammomi yoki gaz lampasida qizdiriladi.", "2) Suv bug'lanadi va qoldiq sifatida qattiq modda qoladi.", "Dengiz suvidan tuz olishda ham bug'latish usuli ishlatiladi (sayoz havzalar)."], "Dengiz tuzi — bug'latish."),
    C("c6_distillash", "Distillash", "6.3", 104, "Distillash — aralashmalarni turli qaynash haroratiga ko'ra ajratish usuli; suyuqlik bug'lanib, kondensatlanib, yig'iladi.",
      ["Bug'latish orqali tuz ajratiladi, lekin toza suv olinmaydi.", "Distillashda suyuqlik qaynaguncha qizdiriladi, bug' sovitkichda kondensatlanadi va distillyat yig'iladi.", "Distillangan suv — toza suvdir."], "Distillash: qaynatish + kondensatlash."),
    C("c6_dist_sxema", "Distillash sxemasi", "6.3", 104, "1) tuz eritmasi qaynaguncha qizdiriladi; 2) bug' sovitkichda suyuqlikka aylanadi; 3) distillyat konussimon kolbaga yig'iladi.",
      ["1. Tuz eritmasi qaynaguncha qizdiriladi, suv bug'ga aylanib sovitkichga o'tadi.", "2. Sovitkichdan sovuq suv oqadi; bug' soviydi va kondensatlanib suyuq holatga o'tadi.", "3. Suyuqlik distillyat deyiladi; tuz dastlabki kolba tubida qoladi."], "Distillyat — toza suv."),
    C("c6_fraksiyali", "Fraksiyali distillash", "6.3", 105, "Fraksiyali distillash (haydash) — ikkitadan ortiq suyuqlikni turli qaynash haroratiga ko'ra ajratish usuli.",
      ["Ikkitadan ortiq suyuqlikni ajratish uchun fraksiyali distillash ishlatiladi.", "Neft xomashyosi qaynash harorati har xil moddalar aralashmasi.", "Havo ham suyuq holatga o'tkazilib, fraksiyali distillash bilan gazlarga ajratiladi."], "Fraksiyali distillash — ko'p suyuqlik."),
    C("c6_neft", "Neftni fraksiyali distillash", "6.3", 105, "Neft ajratish minorasida turli haroratda ajraladi: benzin, ligroin, kerosin, dizel yoqilg'isi, moylash moyi, mazut.",
      ["Neft xomashyosi pechda qizdiriladi.", "Neft mahsulotlari turli haroratda qaynaydi va minoraning turli qismlarida to'planadi.", "Mahsulotlar: benzin, ligroin, kerosin, dizel yoqilg'isi, moylash moyi, mazut."], "Past qaynaydigani minora tepasida."),
    C("c6_xromato", "Xromatografiya", "6.3", 106, "Xromatografiya — aralashma eritmasini maxsus modda shimdirilgan qog'ozdan o'tkazib, tarkibiy qismlarni harakat tezligiga ko'ra ajratish.",
      ["Sportchilar qonidagi dori izi xromatografiya bilan tekshiriladi.", "Qog'oz xromatografiyasi siyoh yoki oziq-ovqat bo'yoqlarining tarkibini aniqlashda ishlatiladi.", "Tarkibiy qismlar harakat tezligiga ko'ra ajratiladi."], "Xromatografiya — rang/tezlik bo'yicha."),
    C("c6_xromato_sxema", "Siyoh xromatografiyasi", "6.3", 106, "Siyoh tomchisi filtr qog'ozga tomiziladi; erituvchi ko'tarilganda bo'yoqlar turli tezlikda harakatlanib ajraladi (xromatogramma).",
      ["1. Siyoh tomchisi filtr qog'ozning pastki qismiga tomiziladi, qog'oz erituvchiga tushiriladi.", "2. Siyoh — murakkab bo'yoqlar aralashmasi; erituvchi ko'tarilib, bo'yoqlarni eritadi.", "3. Bo'yoqlar turli tezlikda harakatlanib, turli rangli qismlarga ajraladi — xromatogramma."], "Xromatogramma — rangli izlar."),
    C("c6_ajr_asosiy", "Ajratish usullari: xulosa", "6.3", 107, "Filtrlash, bug'latish, distillash va xromatografiya — aralashmalarning tarkibiy qismlarini ajratish usullari.",
      ["Ajratish usullari tarkibiy qismlarining xossalariga qarab qo'llaniladi.", "Masalan, temir va oltingugurt aralashmasi magnit yordamida ajratiladi."], "4 usul + magnit."),
    C("c6_eritma", "Eritma nima", "6.4", 108, "Eritma — erituvchida eruvchi modda erishidan hosil bo'ladigan aralashma. Erigan modda — eruvchi, eritadigan modda — erituvchi.",
      ["Shakar suvda erib, eritma hosil qiladi: shakar — eruvchi, suv — erituvchi.", "Eritma bir yoki bir necha modda erituvchida erganda hosil bo'ladigan aralashma.", "Eritmaning asosiy qismini erituvchi tashkil etadi."], "Eruvchi + erituvchi = eritma."),
    C("c6_suvli", "Suvli eritmalar", "6.4", 108, "Suv keng tarqalgan erituvchi; suv erituvchi bo'lgan eritma suvli eritma deyiladi. Barcha moddalar suvda erimaydi.",
      ["Tuz eritmasi, shakar eritmasi va mineral suv suvli eritmalardir.", "Barcha moddalar suvda erimaydi: super yelim atsetonda, ba'zi bo'yoqlar skipidarda eriydi."], "Suv — keng tarqalgan erituvchi."),
    C("c6_eritma_massa", "Eritma massasi", "6.4", 109, "Eritma massasi = erituvchi massasi + eruvchi massasi.",
      ["Modda erituvchida erganda yo'qolib ketmaydi, u erituvchining ichida bo'ladi.", "Shuning uchun umumiy massa o'zgarmaydi: 100 g suv + 5 g shakar = 105 g eritma."], "Eritma = erituvchi + eruvchi."),
    C("c6_erish_sxema", "Moddaning erishi (zarralar)", "6.4", 109, "Erituvchi zarralari eruvchi modda zarralarini o'rab oladi, zarralar alohidalanadi va erituvchi zarralari orasida teng tarqaladi.",
      ["Erituvchi zarralari eriyotgan moddaning zarralarini o'rab oladi.", "Erigan modda zarralari alohidalanib, erituvchi zarralari orasida teng tarqaladi.", "Eritma hosil bo'ladi."], "Zarralar erituvchida tarqaladi."),
    C("c6_gomogen", "Gomogen eritma", "6.4", 109, "Zarralar bir tekis tarqalganda eritma bir xil (gomogen) holga keladi: rangi, zichligi va ta'mi uning barcha qismlarida bir xil.",
      ["Eritma bir xil (gomogen) bo'ladi.", "Uning fizik va kimyoviy xossalari barcha qismida bir xil."], "Gomogen = hamma qismida bir xil."),
    C("c6_harorat", "Harorat va eruvchanlik", "6.5", 110, "Qattiq moddalarning eruvchanligi harorat ortishi bilan oshadi; mis (II) sulfat issiq suvda ko'proq eriydi.",
      ["Harorat ortishi bilan mis (II) sulfatning suvda eruvchanligi ortadi.", "Bir xil miqdordagi sovuq suvga qaraganda issiq suvda ko'proq mis sulfat kristallari eriydi."], "Issiq suvda qattiq modda ko'proq eriydi."),
    C("c6_eruv_harorat", "Gazlarning eruvchanligi", "6.5", 110, "Qattiq moddalarning eruvchanligi harorat ortishi bilan oshadi, gazlarniki esa kamayadi.",
      ["Eruvchanlik haroratga bog'liq.", "Qattiq moddalarda harorat ortsa — eruvchanlik ortadi.", "Gazlarda harorat ortsa — eruvchanlik kamayadi: suv isiganda kam miqdorda havo eriydi, sovuq suvda gaz ko'proq eriydi."], "Qattiq: harorat↑ → eruvchanlik↑; gaz: ↓."),
    C("c6_grafik", "Eruvchanlik grafigi", "6.5", 110, "6.33-rasmda turli moddalarning suvda eruvchanligi haroratga qarab ko'rsatilgan (g/100 g suv).",
      ["Saxaroza (shakar) eng yaxshi eriydi, harorat ortsa juda oshadi.", "Kaliy nitratning eruvchanligi haroratga qattiq bog'liq; natriy xlorid deyarli o'zgarmaydi.", "Aniq haroratda har xil moddalarning eruvchanligi turlicha."], "Grafik: harorat — eruvchanlik."),
    C("c6_eruv_tabiat", "Moddaning tabiati", "6.5", 111, "Eruvchanlik haroratdan tashqari moddaning tabiatiga ham bog'liq: aniq haroratda turli moddalarning eruvchanligi turlicha.",
      ["Eruvchanlik moddaning tabiatiga bog'liq.", "Aniq bir haroratda turli moddalarning suvda eruvchanligi turlicha."], "Eruvchanlik moddaga bog'liq."),
    C("c6_yod", "Erituvchining tabiati", "6.5", 111, "Yod suvda juda kam eriydi, spirtda juda yaxshi eriydi: eruvchanlik erituvchi tabiatiga ham bog'liq.",
      ["Bir xil modda turli erituvchida turlicha eriydi.", "Yod suvda kam, spirtda yaxshi eriydi."], "Yod: suvda kam, spirtda ko'p."),
    C("c6_erish_tezlik", "Erish tezligi", "6.5", 111, "Eruvchanlik moddaning maksimal erish miqdori; erish tezligi esa haroratga, aralashtirishga va moddaning sirt maydoniga bog'liq.",
      ["Eruvchanlik erish tezligidan farq qiladi: erish tezligi moddaning erituvchida qanchalik tez erishini bildiradi.", "Erish tezligi: haroratga, aralashtirish tezligiga va erigan moddaning sirt maydoniga bog'liq."], "Tezlik ≠ eruvchanlik."),
    C("c6_eruv_asosiy", "Eritma turlari va eruvchanlik", "6.5", 111, "Suyultirilgan, konsentrlangan va to'yingan eritma; eruvchanlik — aniq haroratda ma'lum miqdordagi erituvchida erishi mumkin bo'lgan maksimal miqdor.",
      ["Suyultirilgan eritma: ma'lum miqdordagi erituvchida oz miqdordagi modda erigan.", "Konsentrlangan eritma: ko'p miqdordagi modda erigan.", "To'yingan eritma: ma'lum haroratda maksimal miqdordagi modda erigan.", "Eruvchanlikka ta'sir qiluvchi omillar: harorat, erigan moddaning tabiati, erituvchining tabiati."], "To'yingan — maksimal erigan."),
    C("c6_gloss1", "Tayanch tushunchalar (A–K)", "T", 114, "Aralashma, birikma, element, ion, indikator, kimyoviy belgi va boshqa tushunchalar qisqa ta'riflari.",
      ["Agregat holat — zarralar orasidagi masofa, modda molekulalarining o'zaro bog'liq bo'lgan tartibiga bog'liq holati.", "Birikma — ikki yoki undan ortiq kimyoviy elementlarning muayyan nisbatda birikishidan hosil bo'lgan sof modda.", "Dielektrik — elektr tokini yaxshi o'tkazmaydigan modda. Element — atomlarning muayyan turi."], "Lug'at: A–K."),
    C("c6_gloss2", "Tayanch tushunchalar (K–T)", "T", 115, "Kimyoviy reaksiya, kislotalar, neytrallanish, pH, qotishma, sublimatlanish va boshqalar ta'riflari.",
      ["Neytrallanish — kislota va ishqorlarni ma'lum nisbatda aralashtirganda sodir bo'ladigan reaksiya.", "pH ko'rsatkichi — eritmaning kislotali yoki ishqoriy ekanligini ko'rsatuvchi qiymat (0 dan 14 gacha).", "Qotish — suyuq moddaning qattiq holatga o'tishi. Sublimatlanish — kristall (qattiq) holatdan suyuq holatga o'tmay, bevosita gaz holatiga o'tish."], "Lug'at: K–T."),
    C("c6_gloss3", "Tayanch tushunchalar (S–Ch)", "T", 116, "Sifat reaksiyasi, universal indikator, xromatografiya, zichlik va boshqa tushunchalar.",
      ["Termoizolyator — issiqlikni sekin o'tkazadigan moddalar.", "Universal indikator — eritmalarning kislotaliligi yoki ishqoriyligini ko'rsatish uchun turli pH qiymatlari oralig'ida rang o'zgartiruvchi indikator.", "Zichlik — moddaning hajm birligidagi massasiga teng kattalik. Cho'ziluvchanlik — modda tortilganda uzayish xususiyati."], "Lug'at: S–Ch.")
  ]);

  q("f01", "c6_aralashma", 1, "Aralashma nima?", "Bir-biri bilan kimyoviy bog'lanmagan ikki yoki undan ortiq oddiy va/yoki murakkab moddalardan iborat",
    [["Ikki yoki undan ortiq elementning kimyoviy birikishidan hosil bo'lgan sof modda", "Bu murakkab modda (birikma).", "c3_murakkab"], ["Bitta element atomlaridan iborat modda", "Bu oddiy modda.", "c3_element"], ["Faqat gazlar to'plami", "Aralashma qattiq, suyuq yoki gaz bo'lishi mumkin."]]);
  q("f02", "c6_aralashma", 1, "Quyidagilardan qaysi biri aralashma?", "Havo",
    [["Suv", "Suv — murakkab modda.", "c3_murakkab"], ["Kislorod", "Kislorod — oddiy modda.", "c3_element"], ["Uglerod dioksidi", "CO₂ — murakkab modda.", "c3_murakkab"]]);
  q("f03", "c6_tuz_eritma", 2, "Nima uchun tuz eritmasi murakkab modda emas, aralashma hisoblanadi?", "Tuzning suvda erishida kimyoviy reaksiya sodir bo'lmaydi; suvni bug'latib tuzni ajratish mumkin",
    [["Chunki tuz va suv kimyoviy bog'langan", "Ular kimyoviy bog'lanmagan.", "c6_aralashma"], ["Chunki tuz eritmasi rangli", "Rang aloqasiz."], ["Chunki u elektr o'tkazadi", "Sabab bu emas."]]);
  q("f04", "c6_havo", 1, "Toza va quruq havo tarkibida hajm bo'yicha eng ko'p gaz qaysi?", "Azot (78%)",
    [["Kislorod (21%)", "Kislorod 21% — ikkinchi o'rinda."], ["Karbonat angidrid (0,04%)", "Bu juda oz miqdor."], ["Argon (0,9%)", "Bu ham oz miqdor."]]);
  q("f05", "c6_havo_tarkib", 2, "Toza va quruq havo tarkibining taxminan qanday ulushi kislorodga to'g'ri keladi?", "21%",
    [["78%", "Bu azotning ulushi."], ["1%", "Bu boshqa gazlarning ulushi."], ["50%", "Bunday emas."]]);
  q("f06", "c6_mineral_suv", 1, "Mineral suv tarkibida qanday moddalar bor?", "Natriy va kalsiy kabi minerallar erigan suv",
    [["Faqat toza suv", "Mineral suv aralashma, minerallar bor."], ["Faqat gaz", "Gaz bilan birga minerallar ham."], ["Neft mahsulotlari", "Bunday emas."]]);
  q("f07", "c6_qotishma", 1, "Po'lat, jez va bronza qanday moddalar?", "Qotishmalar (aralashmalar)",
    [["Oddiy moddalar", "Ular bir necha moddadan iborat."], ["Sof murakkab moddalar", "Qotishma aralashma."], ["Metallmaslar", "Qotishmalar metallar aralashmasi."]]);
  q("f08", "c6_qotishma_misol", 2, "Jez qaysi metallarning qotishmasi?", "Mis va rux",
    [["Mis va qalay", "Bu bronza."], ["Nikel va xrom", "Bu nixrom."], ["Temir va uglerod", "Bu po'lat."]]);
  q("f09", "c6_eslab", 2, "«Shaklini eslab qoluvchi» qotishmalar egilgandan keyin nima qiladi?", "Ma'lum haroratgacha qizdirilganda dastlabki shakliga qaytadi",
    [["Doim egilgan holda qoladi", "Ular shaklini tiklaydi."], ["Eriydi", "Bunday emas."], ["Sinadi", "Bunday emas."]]);
  q("f10", "c6_eslab_ishl", 2, "Shaklini eslab qoluvchi qotishma qayerda ishlatiladi?", "Tish breketlari, ko'zoynak gardishi va tibbiy stentlarda",
    [["Faqat qurilishda", "Tibbiyot va kosmosda ishlatiladi."], ["Plastik paketlarda", "Paketlar polietilendan."], ["Faqat idishlarda", "Boshqa sohalarda ham."]]);
  q("f11", "c6_ar_xossa", 2, "Quyidagilardan qaysi biri aralashmalarga xos?", "Tarkibiy qismlari fizik jarayonlar bilan ajratiladi",
    [["Kimyoviy reaksiya natijasida hosil bo'ladi", "Aralashma kimyoviy reaksiyasiz hosil bo'ladi."], ["Tarkibiy qismlari doim aniq massa nisbatida", "Aralashmada istalgan massa nisbati mumkin."], ["Xossalari tarkibiy qismlariga umuman o'xshamaydi", "Aralashma tarkibiy qismlariga o'xshash xossalarga ega."]]);
  q("f12", "c6_ar_asosiy", 2, "To'g'ri yoki noto'g'ri: aralashma tarkibiy qismlari istalgan massa nisbatida aralashishi mumkin.", "To'g'ri",
    [["Noto'g'ri", "Aralashmada massa nisbati istalgancha bo'ladi (birikmada esa aniq)."]]);
  q("f13", "c6_temir_olt", 2, "Temir va oltingugurt oddiy aralashtirilsa nima hosil bo'ladi?", "Temir va oltingugurt aralashmasi",
    [["Temir sulfid", "Temir sulfid qizdirilganda hosil bo'ladi."], ["Yangi element", "Yangi element hosil bo'lmaydi."], ["Kislorod", "Bunday emas."]]);
  q("f14", "c6_temir_olt", 3, "Temir va oltingugurt aralashmasi qizdirilsa nima hosil bo'ladi?", "Temir sulfid (murakkab modda)",
    [["Faqat temir", "Kimyoviy reaksiya sodir bo'ladi."], ["Yana aralashma", "Reaksiya natijasida birikma hosil bo'ladi."], ["Oltingugurt kukuni", "Bunday emas."]]);
  q("f15", "c6_jadval61", 2, "6.1-jadvalga ko'ra, suvning suyuqlanish va qaynash harorati qancha?", "0 °C va 100 °C",
    [["98 °C va 883 °C", "Bu natriyning qiymatlari."], ["801 °C va 1465 °C", "Bu natriy xloridning qiymatlari."], ["−101 °C va −35 °C", "Bu xlorning qiymatlari."]]);
  q("f16", "c6_doimiy", 2, "Qaysi moddalarning suyuqlanish va qaynash harorati doimiy (aniq)?", "Oddiy va murakkab moddalarniki",
    [["Aralashmalarniki", "Aralashmalarniki turlicha."], ["Faqat gazlarniki", "Bunday emas."], ["Hech qaysisiniki", "Toza moddalarniki aniq."]]);
  q("f17", "c6_farqlash", 2, "Oddiy modda, murakkab modda va aralashmani farqlashda nimaga e'tibor beriladi?", "Tarkibiy qismlari, xossalari va kimyoviy bog'lanishiga",
    [["Faqat rangiga", "Bu yetarli emas."], ["Faqat narxiga", "Bu mezon emas."], ["Faqat hidiga", "Bu yetarli emas."]]);
  q("f18", "c6_magnit", 1, "Temir va oltingugurt aralashmasidan temirni qanday ajratish mumkin?", "Magnit yordamida",
    [["Filtrlash bilan", "Qattiq-qattiq aralashmani filtrlab bo'lmaydi."], ["Distillash bilan", "Distillash suyuqliklar uchun."], ["Bug'latish bilan", "Bug'latish eritma uchun."]]);
  q("f19", "c6_usullar", 1, "Quyidagilardan qaysi biri aralashmalarni ajratish usuli emas?", "Elektroliz",
    [["Filtrlash", "Bu ajratish usuli."], ["Distillash", "Bu ajratish usuli."], ["Xromatografiya", "Bu ajratish usuli."]]);
  q("f20", "c6_filtrlash", 1, "Filtrlash orqali qanday aralashmani ajratish mumkin?", "Suyuqlik va erimaydigan qattiq moddadan iborat aralashmani",
    [["Eritilgan tuz eritmasini", "Tuz filtr qog'ozidan o'tadi.", "c6_bugalatish"], ["Ikki suyuqlik aralashmasini", "Buning uchun distillash.", "c6_distillash"], ["Gazlar aralashmasini", "Buning uchun fraksiyali distillash.", "c6_fraksiyali"]]);
  q("f21", "c6_filtrlash", 1, "Filtr qog'ozidan o'tgan suyuqlik nima deb ataladi?", "Filtrat",
    [["Distillyat", "Distillyat distillashda olinadi.", "c6_distillash"], ["Cho'kma", "Cho'kma filtr qog'ozida qoladi."], ["Reagent", "Bunday emas."]]);
  q("f22", "c6_filtr_sxema", 2, "Filtrlashda yirik zarrachalar qayerda qoladi?", "Filtr qog'ozida",
    [["Filtratda", "Filtratga suyuqlik o'tadi."], ["Voronka bo'yinida", "Bunday emas."], ["Hech qayerda", "Filtr qog'ozi ularni ushlaydi."]]);
  q("f23", "c6_filtr_misol", 1, "Quyidagilardan qaysi biri filtrlashga misol?", "Choy qadog'i choy bargini tutib, suvni o'tkazadi",
    [["Tuzni suvda eritish", "Bu erish."], ["Temirni magnit bilan ajratish", "Bu magnit bilan ajratish.", "c6_magnit"], ["Suvni qaynatish", "Bu qaynash."]]);
  q("f24", "c6_suv_tozalash", 2, "Suvni tozalash inshootida qaysi materiallar filtrlash qatlamini tashkil etadi?", "Qum, shag'al va toshlar",
    [["Faqat qog'oz", "Inshootda qum, shag'al, tosh ishlatiladi."], ["Faqat sim to'r", "Sim to'r ostida, qatlamlarning asosi."], ["Tuz va shakar", "Bunday emas."]]);
  q("f25", "c6_bugalatish", 1, "Tuz eritmasidan tuzni ajratib olish uchun qaysi usul ishlatiladi?", "Bug'latish",
    [["Filtrlash", "Tuz filtr qog'ozidan o'tadi."], ["Magnit bilan ajratish", "Tuz magnitga tortilmaydi."], ["Xromatografiya", "Bunga mos emas."]]);
  q("f26", "c6_bug_lab", 2, "Eritmani bug'latganda nima sodir bo'ladi?", "Erituvchi (suv) bug'lanadi va qattiq modda qoladi",
    [["Tuz ham bug'lanib ketadi", "Tuz qoldiq sifatida qoladi."], ["Suv va tuz ajralmaydi", "Ular ajraladi."], ["Yangi modda hosil bo'ladi", "Bu fizik jarayon."]]);
  q("f27", "c6_distillash", 1, "Distillash natijasida tuz eritmasidan nima olinadi?", "Toza suv (distillyat)",
    [["Tuz va suv aralashmasi", "Distillyat toza suvdir."], ["Filtrat", "Filtrat filtrlashda olinadi.", "c6_filtrlash"], ["Cho'kma", "Distillashda cho'kma emas, distillyat."]]);
  q("f28", "c6_dist_sxema", 2, "Distillashda bug' sovitkichda qanday jarayonga uchraydi?", "Kondensatlanadi (suyuq holatga o'tadi)",
    [["Sublimatlanadi", "Bug' kondensatlanadi.", "c2_kondensatsiya"], ["Qotadi", "Bunday emas."], ["Suyuqlanadi", "Bug' suyuqlanmaydi."]]);
  q("f29", "c6_fraksiyali", 2, "Fraksiyali distillash qanday aralashmalarni ajratish uchun ishlatiladi?", "Ikkitadan ortiq suyuqlikdan iborat (masalan, neft)",
    [["Faqat qattiq moddalar aralashmasi", "Qattiqlar uchun boshqa usullar."], ["Faqat tuz eritmasi", "Bunga oddiy distillash."], ["Faqat gaz-qattiq aralashma", "Bunday emas."]]);
  q("f30", "c6_neft", 2, "Neft xomashyosi nimaga asoslanib fraksiyalarga ajratiladi?", "Mahsulotlarning qaynash haroratlari turlicha ekaniga",
    [["Mahsulotlar rangi farqiga", "Qaynash harorati farqiga."], ["Mahsulotlar hidiga", "Qaynash harorati farqiga."], ["Magnitga tortilishiga", "Neft magnitga tortilmaydi."]]);
  q("f31", "c6_xromato", 1, "Xromatografiya nima uchun ishlatiladi?", "Aralashma tarkibiy qismlarini harakat tezligiga ko'ra ajratish va aniqlash uchun",
    [["Suvni qaynatish uchun", "Bu qaynatish."], ["Metallni eritish uchun", "Bunday emas."], ["Gazni siqish uchun", "Bunday emas."]]);
  q("f32", "c6_xromato_sxema", 2, "Siyoh qog'oz xromatografiyasida bo'yoqlar nima uchun turli rangli qismlarga ajraladi?", "Ular filtr qog'ozida turli tezlikda harakatlanadi",
    [["Ular bir xil tezlikda harakatlanadi", "Tezliklari turlicha."], ["Ular bug'lanib ketadi", "Qog'ozda ajraladi."], ["Ular magnitga tortiladi", "Sabab bu emas."]]);
  q("f33", "c6_ajr_asosiy", 2, "Ajratish usuli aralashma tarkibiy qismlarining nimasiga qarab tanlanadi?", "Xossalariga qarab",
    [["Rangiga qarab faqat", "Xossalariga qarab."], ["Narxiga qarab", "Xossalariga qarab."], ["Tasodifiy", "Xossalariga qarab."]]);
  q("f34", "c6_eritma", 1, "Shakar suvda eriganda, shakar va suv qanday ataladi?", "Shakar — eruvchi, suv — erituvchi",
    [["Shakar — erituvchi, suv — eruvchi", "Aksincha."], ["Ikkalasi ham erituvchi", "Biri eruvchi."], ["Ikkalasi ham eruvchi", "Biri erituvchi."]]);
  q("f35", "c6_eritma", 2, "Eritmaning asosiy qismini nima tashkil etadi?", "Erituvchi",
    [["Eruvchi modda", "Asosiy qismi erituvchi."], ["Cho'kma", "Eritmada cho'kma yo'q."], ["Filtrat", "Bunday emas."]]);
  q("f36", "c6_suvli", 1, "Suv erituvchi bo'lgan eritma qanday ataladi?", "Suvli eritma",
    [["Distillyat", "Distillyat — kondensatlangan suyuqlik."], ["Filtrat", "Filtrat filtrlangan suyuqlik."], ["Qotishma", "Qotishma — metallar aralashmasi."]]);
  q("f37", "c6_eritma_massa", 2, "100 g suvga 5 g shakar qo'shilib eritildi. Eritma massasi qancha?", "105 g",
    [["95 g", "Ayirmang: massalar qo'shiladi."], ["100 g", "Shakar massasi ham qo'shiladi."], ["Aniqlab bo'lmaydi", "Eritma massasi = suv + shakar."]]);
  q("f38", "c6_eritma_massa", 2, "Eritma massasi nimaga teng?", "Erituvchi va eruvchi massalari yig'indisiga",
    [["Faqat erituvchi massasiga", "Eruvchi massasi ham kiradi."], ["Faqat eruvchi massasiga", "Erituvchi massasi ham kiradi."], ["Ularning ayirmasiga", "Yig'indisiga teng."]]);
  q("f39", "c6_erish_sxema", 2, "Modda erituvchida erganda uning zarralari nima bo'ladi?", "Alohida zarralarga ajraladi va erituvchi zarralari orasida teng tarqaladi",
    [["Yo'qolib ketadi", "Modda yo'qolmaydi."], ["Birlashib kattalashadi", "Aksincha, alohidalashadi."], ["Bug'lanib ketadi", "Erituvchi ichida qoladi."]]);
  q("f40", "c6_gomogen", 2, "Gomogen eritma qanday eritma?", "Rangi, zichligi va ta'mi barcha qismida bir xil bo'lgan eritma",
    [["Qismlari bir-biridan farq qiladigan", "Bu gomogen emas."], ["Faqat rangsiz eritma", "Rangli ham bo'lishi mumkin."], ["Faqat gazlardan iborat", "Bunday emas."]]);
  q("f41", "c6_harorat", 2, "Harorat ortishi bilan qattiq moddalarning (masalan, mis sulfat) suvda eruvchanligi qanday o'zgaradi?", "Ortadi",
    [["Kamayadi", "Qattiq moddalarda ortadi."], ["O'zgarmaydi", "Harorat ta'sir qiladi."], ["Yo'qoladi", "Bunday emas."]]);
  q("f42", "c6_eruv_harorat", 2, "Harorat ortishi bilan gazlarning suvda eruvchanligi qanday o'zgaradi?", "Kamayadi",
    [["Ortadi", "Qattiq moddalar uchun ortadi."], ["O'zgarmaydi", "Harorat ta'sir qiladi."], ["Gazlar erimaydi", "Gazlar ham eriydi, lekin kamroq."]]);
  q("f43", "c6_eruv_harorat", 3, "Gazli ichimlik tayyorlashda karbonat angidridni qanday haroratda qo'shish kerak?", "Sovuq suvga (past haroratda)",
    [["Qaynoq suvga", "Isiganda gaz eruvchanligi kamayadi."], ["Fark qilmaydi", "Gaz eruvchanligi haroratga bog'liq."], ["Faqat isitilgan suvga", "Past haroratda ko'proq eriydi."]]);
  q("f44", "c6_grafik", 2, "6.33-rasmga ko'ra, 100 °C da suvda qaysi modda eng yaxshi eriydi?", "Saxaroza (shakar)",
    [["Natriy xlorid", "Uning eruvchanligi eng kichiklaridan."], ["Ammoniy sulfat", "Saxarozadan kam."], ["Kaliy nitrat", "Saxarozadan kam."]]);
  q("f45", "c6_eruv_tabiat", 2, "Eruvchanlik nimalarga bog'liq?", "Haroratga, erigan moddaning tabiatiga va erituvchining tabiatiga",
    [["Faqat haroratga", "Moddaning tabiati ham ta'sir qiladi."], ["Faqat aralashtirishga", "Bu erish tezligiga ta'sir qiladi."], ["Hech narsaga", "Bir nechta omilga bog'liq."]]);
  q("f46", "c6_yod", 2, "Yod qaysi erituvchida yaxshi eriydi?", "Spirtda",
    [["Suvda", "Yod suvda juda kam eriydi."], ["Hech qaysisida", "Spirtda yaxshi eriydi."], ["Faqat havoda", "Bunday emas."]]);
  q("f47", "c6_erish_tezlik", 3, "Qaysi omillar erish tezligiga ta'sir qiladi, lekin eruvchanlikka ta'sir qilmaydi?", "Aralashtirish va erigan moddaning sirt maydoni",
    [["Harorat", "Harorat ikkalasiga ta'sir qiladi."], ["Erigan moddaning tabiati", "Eruvchanlikka ta'sir qiladi."], ["Erituvchining tabiati", "Eruvchanlikka ta'sir qiladi."]]);
  q("f48", "c6_eruv_asosiy", 2, "To'yingan eritma qanday eritma?", "Ma'lum haroratda maksimal miqdordagi modda erigan eritma",
    [["Oz modda erigan eritma", "Bu suyultirilgan eritma."], ["Ko'p, lekin maksimal bo'lmagan modda erigan", "Bu konsentrlangan eritma."], ["Erituvchi bo'lmagan eritma", "Bunday emas."]]);
  q("f49", "c6_eruv_asosiy", 2, "Suyultirilgan eritma qanday eritma?", "Ma'lum miqdordagi erituvchida oz miqdordagi modda erigan",
    [["Maksimal miqdordagi modda erigan", "Bu to'yingan eritma."], ["Ko'p modda erigan", "Bu konsentrlangan eritma."], ["Faqat erituvchidan iborat", "Bunday emas."]]);
  q("f50", "c6_gloss1", 1, "«Element» tushunchasining ta'rifi qaysi?", "Atomlarning muayyan turi",
    [["Ikki turdagi atomning birikmasi", "Bu birikma.", "c3_murakkab"], ["Zaryadli zarracha", "Bu ion."], ["Aralashma tarkibiy qismi", "Bunday emas."]]);
  q("f51", "c6_gloss1", 2, "Dielektrik nima?", "Elektr tokini yaxshi o'tkazmaydigan modda",
    [["Elektr tokini yaxshi o'tkazadigan modda", "Bu elektr o'tkazgich.", "c4_elektr"], ["Issiqlikni o'tkazmaydigan modda", "Bu termoizolyator.", "c4_issiqlik"], ["Zaryadli zarracha", "Bu ion."]]);
  q("f52", "c6_gloss2", 2, "Neytrallanish nima?", "Kislota va ishqorlarni ma'lum nisbatda aralashtirganda sodir bo'ladigan reaksiya",
    [["Qattiq moddaning to'g'ridan-to'g'ri gazga o'tishi", "Bu sublimatlanish.", "c2_sublimatlanish"], ["Suyuqlikning qotishi", "Bu muzlash/qotish.", "c2_muzlash"], ["Eritmaga indikator qo'shish", "Bu muhitni aniqlash.", "indikator"]]);
  q("f53", "c6_gloss2", 2, "pH ko'rsatkichi qanday kattalik?", "Eritmaning kislotali yoki ishqoriy ekanligini ko'rsatuvchi qiymat (0 dan 14 gacha)",
    [["Eritma massasi", "Bu massa."], ["Eritma harorati", "Bu harorat."], ["Moddaning zichligi", "Bu zichlik.", "c4_zichlik"]]);
  q("f54", "c6_gloss3", 2, "Termoizolyator nima?", "Issiqlikni sekin o'tkazadigan moddalar",
    [["Elektr tokini o'tkazadigan moddalar", "Bu elektr o'tkazgichlar.", "c4_elektr"], ["Issiqlikni tez o'tkazadigan moddalar", "Bu issiqlik o'tkazgichlar."], ["Suvda eriydigan moddalar", "Bunday emas."]]);
  q("f55", "c6_gloss3", 2, "Universal indikator nima?", "Turli pH qiymatlari oralig'ida asta-sekin rang o'zgartiruvchi indikator",
    [["Faqat bitta rangga bo'yaydigan modda", "U rangi pH ga qarab o'zgaradi.", "ph_olchash"], ["Elektr o'tkazuvchi modda", "Bunday emas."], ["Metall qotishmasi", "Bunday emas."]]);

  q("f56", "c6_diagramma_temir", 2, "Temir qirindisi va oltingugurt kukunini oddiy aralashtirsak nima hosil bo'ladi, qizdirsak-chi?", "Aralashtirsak — aralashma; qizdirsak — temir sulfid (murakkab modda)",
    [["Ikkala holatda ham aralashma", "Qizdirilganda kimyoviy reaksiya sodir bo'ladi.", "c6_temir_olt"], ["Ikkala holatda ham temir sulfid", "Aralashtirishda reaksiya bo'lmaydi.", "c6_temir_olt"], ["Aralashtirsak — temir sulfid; qizdirsak — aralashma", "Aksincha.", "c6_temir_olt"]]);

  A.tasks.push(
    { id: "u18", ch: 6, title: "Aralashma yoki birikma?", statement: "Quyidagilarni «aralashma» yoki «murakkab modda» (birikma) deb tasniflang.",
      steps: [
        { prompt: "1-qadam. Tuz eritmasi — aralashma yoki murakkab modda?", c: "c6_tuz_eritma", type: "text", accept: ["aralashma"], kw: ["aralashma"], show: "aralashma", wrong: { "murakkab": "Tuzning erishi fizik jarayon: tuz eritmasi aralashma." }, generic: "Tuz va suv kimyoviy bog'lanmagan." },
        { prompt: "2-qadam. Havo — aralashma yoki murakkab modda?", c: "c6_havo", type: "text", accept: ["aralashma"], kw: ["aralashma"], show: "aralashma", wrong: { "murakkab": "Havo turli gazlar aralashmasi." }, generic: "Havo turli gazlardan iborat." },
        { prompt: "3-qadam. Temir va oltingugurtni qizdirganda hosil bo'lgan temir sulfid — aralashma yoki murakkab modda?", c: "c6_temir_olt", type: "text", accept: ["murakkab", "murakkabmodda", "birikma"], kw: ["murakkab", "birikma"], show: "murakkab modda (birikma)", wrong: { "aralashma": "Qizdirilganda kimyoviy reaksiya sodir bo'lib, murakkab modda hosil bo'ladi." }, generic: "Qizdirish kimyoviy reaksiya." },
        { prompt: "4-qadam. Po'lat — aralashma yoki murakkab modda?", c: "c6_qotishma", type: "text", accept: ["aralashma", "qotishma"], kw: ["aralashma", "qotishma"], show: "aralashma (qotishma)", wrong: { "murakkab": "Po'lat qotishma, ya'ni aralashma." }, generic: "Qotishmalar aralashmalardir." }
      ], answer: "Tuz eritmasi, havo, po'lat — aralashma; temir sulfid — murakkab modda." },
    { id: "u19", ch: 6, title: "Ajratish usulini tanlash", statement: "Har bir aralashma uchun mos ajratish usulini yozing (filtrlash, bug'latish, distillash, fraksiyali distillash, xromatografiya, magnit).",
      steps: [
        { prompt: "1-qadam. Temir va oltingugurt aralashmasi:", c: "c6_magnit", type: "text", accept: ["magnit"], kw: ["magnit"], show: "magnit yordamida", generic: "Temir magnitga tortiladi." },
        { prompt: "2-qadam. Loyqa suv (suv va tuproq):", c: "c6_filtrlash", type: "text", accept: ["filtrlash"], kw: ["filtr"], show: "filtrlash", wrong: { "bug'latish": "Bug'latish eritmadagi erigan modda uchun." }, generic: "Erimaydigan qattiq modda — qaysi usul?" },
        { prompt: "3-qadam. Dengiz suvidan tuz olish:", c: "c6_bugalatish", type: "text", accept: ["bug'latish"], kw: ["bug'lat"], show: "bug'latish", wrong: { "filtrlash": "Tuz filtr qog'ozidan o'tadi." }, generic: "Suv bug'lanib, tuz qoladi." },
        { prompt: "4-qadam. Dengiz suvidan toza suv olish:", c: "c6_distillash", type: "text", accept: ["distillash"], kw: ["distill"], show: "distillash", generic: "Bug'lanish + kondensatlanish." },
        { prompt: "5-qadam. Havo tarkibidagi gazlarni ajratish:", c: "c6_fraksiyali", type: "text", accept: ["fraksiyalidistillash", "fraksiyalihaydash"], kw: ["fraksiya"], show: "fraksiyali distillash", wrong: { "filtrlash": "Gazlarni filtrlab bo'lmaydi." }, generic: "Turli qaynash haroratiga ega ko'p komponent." },
        { prompt: "6-qadam. Siyohdagi bo'yoqlarni ajratish:", c: "c6_xromato", type: "text", accept: ["xromatografiya"], kw: ["xromato"], show: "xromatografiya", generic: "Qog'ozda bo'yoqlar turli tezlikda harakatlanadi." }
      ], answer: "Magnit; filtrlash; bug'latish; distillash; fraksiyali distillash; xromatografiya." },
    { id: "u20", ch: 6, title: "Eritma massasini hisoblash", statement: "Eritma massasi = erituvchi massasi + eruvchi massasi.",
      steps: [
        { prompt: "1-qadam. 100 g suvga 5 g shakar eritildi. Eritma massasi necha gramm?", c: "c6_eritma_massa", type: "num", answer: 105, wrong: { 95: "Ayirmang: massalar qo'shiladi.", 500: "Ko'paytirmang: qo'shing." }, generic: "100 + 5 ni hisoblang." },
        { prompt: "2-qadam. 200 g suvga 20 g tuz eritildi. Eritma massasi?", c: "c6_eritma_massa", type: "num", answer: 220, wrong: { 180: "Ayirmang: massalar qo'shiladi.", 4000: "Ko'paytirmang: qo'shing." }, generic: "200 + 20." },
        { prompt: "3-qadam. Eritma massasi 150 g, shundan 10 g shakar. Erituvchi (suv) massasi?", c: "c6_eritma_massa", type: "num", answer: 140, wrong: { 160: "Qo'shmang: erituvchi = eritma − eruvchi.", 15: "Bo'lmang: ayiring." }, generic: "150 − 10." }
      ], answer: "105 g; 220 g; 140 g." },
    { id: "u21", ch: 6, title: "Eruvchanlik: osh tuzi (20 °C da 36 g/100 g suv)", statement: "20 °C da osh tuzining eruvchanligi 100 g suvda 36 g.",
      steps: [
        { prompt: "1-qadam. 20 °C da 100 g suvda eritilgan 30 g tuzdan hosil bo'lgan eritma massasi necha gramm?", c: "c6_eritma_massa", type: "num", answer: 130, wrong: { 136: "36 g — maksimal, bizda 30 g erigan: 100 + 30.", 70: "Ayirmang: qo'shing." }, generic: "100 + 30." },
        { prompt: "2-qadam. 20 °C da 100 g suvda 36 g tuz eriydi. 50 g suvda necha gramm tuz eriydi (maksimal)?", c: "c6_eruv_asosiy", type: "num", answer: 18, wrong: { 36: "Bu 100 g suv uchun. 50 g suv — 2 marta kam.", 72: "Suv kam, tuz ham kam bo'ladi." }, generic: "36 ÷ 2." },
        { prompt: "3-qadam. 20 °C da 100 g suvga 40 g tuz qo'shilsa, necha gramm tuz erimay qoladi?", c: "c6_eruv_asosiy", type: "num", answer: 4, wrong: { 36: "36 g eriydi, qolgani erimaydi.", 40: "Hammasi erimay qolmaydi." }, generic: "40 − 36." },
        { prompt: "4-qadam. 100 g suvda 36 g tuz erigan eritma qanday eritma? (suyultirilgan / to'yingan)", c: "c6_eruv_asosiy", type: "text", accept: ["to'yingan"], kw: ["to'yin"], show: "to'yingan", wrong: { "suyultirilgan": "Maksimal miqdor erigan: to'yingan eritma." }, generic: "Maksimal miqdorda erigan eritma." }
      ], answer: "130 g; 18 g; 4 g; to'yingan eritma." },
    { id: "u22", ch: 6, title: "Eruvchanlik va harorat", statement: "Eruvchanlikka harorat qanday ta'sir qiladi?",
      steps: [
        { prompt: "1-qadam. Qattiq moddalarning (masalan, shakar, mis sulfat) eruvchanligi harorat ortganda ... (ortadi / kamayadi)", c: "c6_harorat", type: "text", accept: ["ortadi", "oshadi"], kw: ["ortad", "oshad"], show: "ortadi", wrong: { "kamayadi": "Qattiq moddalarda harorat ortsa, eruvchanlik ortadi." }, generic: "Issiq suvda ko'proq shakar eriydi." },
        { prompt: "2-qadam. Gazlarning eruvchanligi harorat ortganda ... (ortadi / kamayadi)", c: "c6_eruv_harorat", type: "text", accept: ["kamayadi"], kw: ["kamay"], show: "kamayadi", wrong: { "ortadi": "Gazlarda harorat ortsa, eruvchanlik kamayadi." }, generic: "Isigan suvdan gaz pufakchalari ajraladi." },
        { prompt: "3-qadam. Gazli ichimlik uchun karbonat angidridni qaysi suvga qo'shish yaxshi? (sovuq / issiq)", c: "c6_eruv_harorat", type: "text", accept: ["sovuq"], kw: ["sovuq"], show: "sovuq", wrong: { "issiq": "Issiq suvda gaz kam eriydi." }, generic: "Gaz past haroratda ko'proq eriydi." }
      ], answer: "Qattiq: ortadi; gaz: kamayadi; gazli ichimlikni sovuq suvda tayyorlash." }
  );
})();
