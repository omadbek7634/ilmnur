/* 3-bob. Kimyoviy elementlar. Oddiy va murakkab moddalar (27–51-betlar) */
(function () {
  const A = window.ILMNUR, q = A.q;
  const C = (id, title, section, page, note, steps, remember) => ({ id, title, section, page, note, steps, remember });
  A.addConcepts(3, [
    C("c3_reaksiya", "Kimyoviy reaksiya", "3.1", 28, "Kimyoviy reaksiya — bir yoki bir necha moddaning boshqa moddalarga aylanish jarayoni.",
      ["Suv molekulasi modelida qizil shar kislorod atomini, oq shar vodorod atomini bildiradi.", "Kislorod va vodorodni kimyoviy reaksiyalar orqali parchalab bo'lmaydi.", "Kimyoviy reaksiyada yangi moddalar hosil bo'ladi."], "Kimyoviy reaksiya: moddalar → boshqa moddalar."),
    C("c3_element", "Kimyoviy element nima", "3.1", 28, "Atomlarning muayyan turi kimyoviy elementdir.",
      ["Element — bitta turdagi atomlar.", "Suv kislorod va vodorod elementlaridan tarkib topgan, lekin suvning o'zi element emas."], "Element = atomlarning muayyan turi."),
    C("c3_elektroliz", "Suv element emas: elektroliz", "3.1", 28, "Suvdan elektr toki o'tkazilsa, u vodorod va kislorodga parchalanadi (elektroliz), shuning uchun suv element emas.",
      ["Qadimda odamlar suvni element deb hisoblagan.", "Keyinchalik olimlar suv orqali elektr toki o'tkazib, uni kislorod va vodorodga parchalash mumkinligini kashf qilgan.", "Bu kimyoviy jarayon elektroliz deyiladi. Demak, suv element emas."], "Elektroliz: suv → vodorod + kislorod."),
    C("c3_tabiat", "Tabiatdagi elementlar", "3.1", 29, "Tabiatda 100 dan ortiq kimyoviy element mavjud; ularning aksariyati tabiiy holatda uchraydi.",
      ["Atrofimizdagi jonli va jonsiz tabiat elementlardan iborat.", "Ayrim elementlar tabiiy holatda uchramaydi — ularni olimlar laboratoriyada kashf etgan.", "2015-yilda yangi 4 ta element qo'shildi: moskoviy, nihoniy, tennesin, oganesson."], "100 dan ortiq element; bir qismi sun'iy olingan."),
    C("c3_tarqalish", "Elementlarning tarqalishi", "3.1", 29, "Koinotda eng ko'p vodorod, keyin geliy; Yer po'stlog'ida kislorod va kremniy; inson organizmida kislorod, uglerod, vodorod.",
      ["Koinotda eng ko'p vodorod tarqalgan, undan keyingi o'rinda geliy turadi.", "Yer po'stlog'ida eng katta ulushni kislorod, keyin kremniy egallaydi (so'ng alyuminiy, temir, kalsiy...).", "Inson organizmida kislorod, uglerod va vodorod katta ulushni tashkil etadi (azot, kalsiy, fosfor ham bor)."], "Koinot: H; Yer po'sti: O, Si; inson: O, C, H."),
    C("c3_belgi", "Kimyoviy belgi", "3.1", 30, "Har bir elementning nomi va kimyoviy belgisi bor; belgi odatda lotincha nomning harflaridan olinadi.",
      ["Element nomi turli tillarda har xil bo'lishi mumkin, uning kimyoviy belgisi esa hamma uchun bir xil.", "Masalan: alyuminiy — Al, kalsiy — Ca, uglerod — C, xlor — Cl, mis — Cu, temir — Fe, natriy — Na, kumush — Ag.", "Belgi bosh harf bilan boshlanadi; ikkinchi harf bo'lsa, kichik harf bilan yoziladi."], "Belgi — elementning xalqaro «qisqa nomi»."),
    C("c3_belgi_qoida", "Belgi yozish qoidalari", "3.1", 30, "Belgi lotincha nomning birinchi harfi, birinchi va ikkinchi harflari yoki birinchi va keyingi harfi bilan beriladi.",
      ["Birinchi harf: uglerod (Carboneum) — C.", "Birinchi va ikkinchi harflar: kalsiy (Calcium) — Ca.", "Birinchi va keyingi biror harf: magniy (Magnesium) — Mg."], "C; Ca; Mg — uch xil qoida."),
    C("c3_atom", "Atom nima", "3.2", 31, "Har bir element faqat bitta turdagi atomdan iborat. Atomlar o'zaro bog'lanib moddalarni hosil qiladi.",
      ["Moddalar to'xtovsiz va tasodifiy harakatdagi kichik zarralardan tuzilgan: atom va molekulalar.", "Kumush taqinchoq kumush atomlaridan, neon gazi neon atomlaridan iborat.", "Hujayra — tirik organizmlarning asosiy birligi; u turli element atomlaridan tarkib topgan."], "Element = bir turdagi atomlar."),
    C("c3_atom_olcham", "Atom o'lchami", "3.2", 32, "Atom juda kichik: diametri taxminan 10⁻¹⁰ m (0,1 nm). Uni skanerlovchi tunnel mikroskop bilan ko'rish mumkin.",
      ["Atomlarni oddiy mikroskopda ko'rib bo'lmaydi.", "Turli atomlar turli o'lchamga ega; oltin atomi vodorod atomidan katta.", "Atom, virus, bakteriya, hujayra va soch diametrlarini solishtirganda atom eng kichik."], "Atom diametri ≈ 10⁻¹⁰ m."),
    C("c3_atom_model", "Atomlarning modellari", "3.2", 32, "Atomlar modellarda aylana yoki shar shaklida, har xil atom turi har xil rang va o'lchamda tasvirlanadi.",
      ["Oltingugurt molekulasi modelida sariq sharlar — oltingugurt atomlari, chiziqchalar — atomlarni bog'lab turgan kuch.", "Kislorod molekulasi modelida qizil sharlar — kislorod atomlari.", "Model atomlarning joylashuvini ko'rsatadi."], "Model: har xil rang/o'lcham — har xil atom."),
    C("c3_allotrop", "Olmos, grafit, fulleren", "3.2", 32, "Olmos, grafit va fulleren uglerod atomlaridan tuzilgan, ammo atomlar turlicha joylashgani uchun xossalari keskin farq qiladi.",
      ["Atomlarning turlicha joylashuvi natijasida har xil xossali moddalar hosil bo'ladi.", "Olmos, grafit va fulleren faqat uglerod atomlaridan tuzilgan.", "Atomlar joylashuvi boshqacha bo'lgani uchun ularning xossalari bir-biridan farq qiladi."], "Bir xil atom, boshqa joylashuv — boshqa xossa."),
    C("c3_molekula", "Molekula", "3.2", 33, "Molekula — kimyoviy bog' bilan birikkan ikki yoki undan ortiq atomdan tarkib topgan zarra.",
      ["Geliy gazi geliy atomlaridan, kislorod gazi esa kislorod molekulalaridan iborat.", "Oddiy moddaning molekulasi — kimyoviy bog'langan bir xil turdagi atomlarning aniq sonidan tarkib topgan.", "Kislorod molekulasi ikkita kislorod atomidan tuzilgan."], "Molekula = kimyoviy bog'langan atomlar."),
    C("c3_molekula_misol", "Oddiy modda molekulalari", "3.2", 33, "Ozon molekulasi — 3 ta kislorod atomi; fosfor — 4 ta; oltingugurt — 8 ta atom. Geliy, argon kabi inert gazlar molekula hosil qilmaydi.",
      ["Vodorod, kislorod va azotning har bir molekulasi ikkita bir xil atomdan tuzilgan.", "Ozon — O₃ (3 atom), fosfor — 4 atom, oltingugurt — 8 atom.", "Geliy, argon va metallar alohida atomlar holatida bo'ladi."], "Inert gazlar va metallar — atomlar holatida."),
    C("c3_formula", "Kimyoviy formula", "3.2", 34, "Kimyoviy formula molekula tarkibidagi atomlarning soni va turini ko'rsatadi.",
      ["Oddiy modda molekulasi model yoki kimyoviy formula ko'rinishida ifodalanadi.", "Masalan, vodorod molekulasi ikkita vodorod atomidan iborat: formulasi H₂.", "Ozonning formulasi O₃."], "H₂ = ikkita vodorod atomi."),
    C("c3_indeks", "Indeks", "3.2", 34, "Indeks formuladagi atomlar sonini bildiradi; indeks yozilmasa, atom bitta bo'ladi.",
      ["Kimyoviy belgi mavjud atom turini ko'rsatadi: H — vodorod.", "Indeksdagi son molekuladagi atomlar sonini bildiradi: H₂da ikkita vodorod atomi.", "Indeks yozilmagan bo'lsa, molekulada faqat bitta shu atom bor."], "Indeks = atomlar soni."),
    C("c3_metall_nomlar", "Metall va metallmaslar", "3.3", 35, "Oddiy moddalar xossalariga ko'ra metall va metallmaslarga ajratiladi. Mis — metall, xlor — metallmas.",
      ["Mis va xlor xona haroratida turli ko'rinish va agregat holatiga ega: ularning zichligi, issiqlik va elektr o'tkazuvchanligi keskin farq qiladi.", "Mis — metall: temir, kumush singari boshqa metallar bilan o'xshash xossalarga ega.", "Xlor — metallmas: oltingugurt, yod singari boshqa metallmaslarga o'xshaydi."], "Metall: mis, temir, kumush; metallmas: xlor, oltingugurt, yod."),
    C("c3_taqqoslash", "Metall va metallmaslarni taqqoslash", "3.3", 35, "Metallar yaltiroq, zichligi katta, issiqlik va tokni o'tkazadi; metallmaslar yaltiroq emas, zichligi kichik, issiqlik va tokni o'tkazmaydi.",
      ["Metall: yaltiroq, zichligi katta, issiqlik va elektr tokini o'tkazadi (oltin, mis, kumush, alyuminiy).", "Metallmas: yaltiroq emas, zichligi kichik, issiqlik va elektr tokini o'tkazmaydi — dielektrik (yod, brom, oltingugurt, uglerod)."], "Metall yaltiroq va tok o'tkazadi; metallmas — yo'q."),
    C("c3_metall_jadval", "Metall va metallmas xossalari jadvali", "3.3", 36, "Metallarning suyuqlanish va qaynash harorati yuqori, metallmaslarniki past.",
      ["Tashqi ko'rinish: metall — yaltiroq; metallmas — yaltiroq emas.", "Zichlik: metall — katta; metallmas — kichik.", "Suyuqlanish va qaynash harorati: metall — yuqori; metallmas — past.", "Issiqlik va elektr o'tkazuvchanlik: metall — yaxshi; metallmas — yomon."], "Metall: yuqori harorat, yaxshi o'tkazuvchan."),
    C("c3_istisno", "Istisnolar: simob va grafit", "3.3", 36, "Simob — metall, lekin xona haroratida suyuq. Grafit — metallmas, lekin elektr tokini yaxshi o'tkazadi.",
      ["Simob termometrda ishlatiladi: u metall va suyuq holatda bo'ladi.", "Grafit uglerod atomlaridan tuzilgan, metallmas, ammo elektr tokini juda yaxshi o'tkazadi.", "Demak, ba'zi moddalar umumiy qoidadan farq qiladi."], "Simob — suyuq metall; grafit — tok o'tkazuvchi metallmas."),
    C("c3_davriy", "Davriy jadval: guruh va davr", "3.4", 37, "Davriy jadvalda elementlar ustunlarda (guruh) va qatorlarda (davr) joylashgan.",
      ["Elementlar guruh deb nomlanadigan ustunlarda va davr deb nomlanadigan qatorlarda joylashgan.", "Atom massasi davr (qator) bo'ylab o'ngga va guruh (ustun) bo'ylab pastga tomon ortib boradi."], "Ustun = guruh; qator = davr."),
    C("c3_guruh_davr", "Guruhlar xossalari", "3.4", 37, "Bir guruhdagi elementlar o'xshash xossalarni namoyon qiladi: Li, Na, K — yumshoq metallar; He, Ne, Ar — inert metallmaslar.",
      ["Bir guruhdagi elementlar o'xshash xossalarga ega.", "Birinchi guruh: litiy (Li), natriy (Na), kaliy (K) — yumshoq metallar, boshqa metallarga qaraganda past haroratda suyuqlanadi.", "Oxirgi guruh: geliy (He), neon (Ne), argon (Ar) — metallmaslar; inert, ya'ni xona haroratida reaksiyaga kirishmaydi."], "Bir guruh — o'xshash xossalar."),
    C("c3_davr_xossa", "Davr bo'ylab xossalar", "3.4", 37, "Davr bo'ylab chapdan o'ngga elementlarning metallik xossalari kamayib, metallmaslik xossalari ortadi.",
      ["Chapdan o'ngga: metallik ↓, metallmaslik ↑.", "Masalan, uchinchi davrning chap tomonidagi natriy (Na) — metall, o'ng tomonidagi argon (Ar) — metallmas."], "Davrda: chapda metall, o'ngda metallmas."),
    C("c3_metalloid", "Metalloidlar", "3.4", 37, "Ham metall, ham metallmas xossalariga ega elementlar metalloidlar deyiladi, masalan kremniy (Si).",
      ["Ba'zi elementlar ham metall, ham metallmas xossalariga ega.", "Kremniy (Si) — metalloid: metall kabi elektr tokini o'tkazadi, metallmaslarga xos xossalarni ham namoyon etadi.", "Kremniy kompyuter chiplari va quyosh panellarini tayyorlashda ishlatiladi.", "Natriy — davriy jadvalning birinchi guruhidagi yumshoq metall, uni pichoq bilan kesish mumkin."], "Metalloid: kremniy."),
    C("c3_davriy_jadval", "Kimyoviy elementlar davriy jadvali", "3.4", 38, "3.25-rasmda barcha elementlar tartib raqami, belgisi va nomi bilan keltirilgan; metall, metalloid va metallmaslar turli rangda.",
      ["Har bir katakda tartib raqami, kimyoviy belgi va nomi yozilgan.", "Ranglar: metall, metalloid, metallmas, lantanoid va aktinoidlar.", "Dastlabki 20 element vodoroddan kalsiygacha."], "Jadvalda: tartib raqami, belgi, nom."),
    C("c3_mendeleyev", "Mendeleyev va davriy jadval", "3.4", 39, "Rus olimi Dmitriy Mendeleyev elementlarni birinchi bo'lib tartibga solgan va davriy jadvalni tuzgan.",
      ["O'z davrida ma'lum bo'lgan 63 ta elementni xossalariga ko'ra jadvalga joylashtirgan.", "Hali kashf qilinmagan elementlar borligini va ularning xossalarini aytib o'tgan.", "Davriy jadvalda elementlar guruh (ustun) va davr (qator) bo'yicha joylashadi."], "Mendeleyev — davriy jadval muallifi."),
    C("c3_murakkab", "Murakkab modda (birikma)", "3.5", 40, "Murakkab modda — ikki yoki undan ortiq elementning kimyoviy birikishidan hosil bo'lgan sof modda.",
      ["Murakkab modda — birikma. Masalan, suv: vodorod va kislorod elementlarining kimyoviy reaksiya natijasida birikishidan hosil bo'lgan.", "Suv, tuz, shakar, bo'r, qum, karbonat angidrid — murakkab moddalar.", "Suv element emas, chunki u ikki elementdan tuzilgan."], "Murakkab modda = ≥2 element."),
    C("c3_tenglama", "So'z tenglamasi", "3.5", 40, "Kimyoviy reaksiyani so'z tenglamasi bilan ifodalash mumkin: reagentlar → mahsulot.",
      ["Strelkaning chap tomonida reaksiyaga kirishuvchi moddalar, o'ng tomonida hosil bo'lgan modda yoziladi.", "Suv hosil bo'lishi: vodorod + kislorod → suv."], "Reagentlar → mahsulot."),
    C("c3_misollar", "Murakkab moddalar misollari", "3.5", 40, "Osh tuzi — natriy va xlor; qum — kremniy va kislorod; shakar — uglerod, vodorod va kislorod va boshqalar.",
      ["Osh tuzi (natriy xlorid): natriy va xlor.", "Qum (kremniy dioksidi): kremniy va kislorod. Quruq muz (uglerod dioksidi): uglerod va kislorod.", "Polietilen: uglerod va vodorod. Shakar: uglerod, vodorod va kislorod. Bo'r (kalsiy karbonat): kalsiy, uglerod va kislorod."], "Murakkab modda — bir necha element."),
    C("c3_modda_molekula", "Murakkab modda molekulasi", "3.5", 41, "Murakkab modda molekulasi turli turdagi atomlarning kimyoviy bog'lanishidan hosil bo'ladi.",
      ["Agar har xil turdagi atomlar kimyoviy bog'lansa, murakkab modda molekulasi hosil bo'ladi.", "Uglerod monooksidi: 1 uglerod + 1 kislorod atomi. Azot dioksidi: 1 azot + 2 kislorod. Ammiak: 1 azot + 3 vodorod."], "Turli atomlar → murakkab molekula."),
    C("c3_formula2", "Murakkab modda formulasi", "3.5", 41, "Formulada element belgilari va indekslar yoziladi: suv — H₂O (ikkita vodorod va bitta kislorod atomi).",
      ["Kimyoviy formula — modda tarkibining kimyoviy belgilar va indekslar yordamida ifodalanishi.", "Molekulada biror atom turidan faqat bitta bo'lsa, indeksda uning soni yozilmaydi.", "Suv — H₂O: «H» va «O» vodorod va kislorod borligini, «2» ikkita vodorod atomini bildiradi."], "H₂O: 2 H + 1 O."),
    C("c3_formulalar", "Murakkab moddalar formulalari", "3.5", 42, "NO — azot monooksidi; CH₄ — metan; C₁₂H₂₂O₁₁ — saxaroza.",
      ["Azot monooksidi NO: bitta azot va bitta kislorod atomi.", "Metan CH₄: bitta uglerod va to'rtta vodorod atomi.", "Saxaroza (shakar) C₁₂H₂₂O₁₁: 12 uglerod, 22 vodorod, 11 kislorod atomi."], "CH₄ = 1 C + 4 H."),
    C("c3_ion", "Ionli birikmalar", "3.5", 42, "Natriy xlorid kabi ayrim birikmalar molekulalardan emas, ion deb ataladigan zaryadli zarrachalardan tuzilgan.",
      ["Ion — zaryadli zarracha.", "Natriy xlorid musbat zaryadlangan natriy (Na⁺) va manfiy zaryadlangan xlorid (Cl⁻) ionlaridan iborat.", "Ular o'zaro bog'lanib kristall hosil qiladi."], "NaCl: Na⁺ va Cl⁻ ionlari."),
    C("c3_nom_jadval", "Murakkab moddalarning nomi va formulasi", "3.6", 43, "3.3-jadvalda keng tarqalgan birikmalarning nomi va formulasi keltirilgan.",
      ["CO — uglerod monooksidi; CO₂ — uglerod dioksidi; N₂O — diazot oksidi.", "KOH — kaliy gidroksid; Ca(OH)₂ — kalsiy gidroksid; NaCl — natriy xlorid; CaCl₂ — kalsiy xlorid.", "KNO₃ — kaliy nitrat; Na₂SO₄ — natriy sulfat; CaCO₃ — kalsiy karbonat; Na₂CO₃ — natriy karbonat; H₂S — vodorod sulfid."], "Nom elementlarni, formula atomlarni ifodalaydi."),
    C("c3_nom_qoida", "Gidroksid, nitrat, sulfat, karbonat", "3.6", 43, "–OH gidroksid, –NO₃ nitrat, –SO₄ sulfat, –CO₃ karbonat, –HCO₃ gidrokarbonat guruhlari ma'lum elementlardan iborat.",
      ["Gidroksidlar (–OH): kislorod va vodorod.", "Nitratlar (–NO₃): azot va kislorod.", "Sulfatlar (–SO₄): oltingugurt va kislorod.", "Karbonatlar (–CO₃): uglerod va kislorod.", "Gidrokarbonatlar (–HCO₃): vodorod, uglerod va kislorod."], "OH, NO₃, SO₄, CO₃, HCO₃ — tanish guruhlar."),
    C("c3_nom_sxema", "Birikmalarni nomlash qoidalari", "3.6", 43, "Metall bo'lsa, uning nomi birinchi; ikki elementdan iborat birikma nomi «-id» bilan tugaydi; atomlar sonini «mono», «di» ko'rsatishi mumkin.",
      ["Tarkibida metall bo'lsa, metallning nomi doimo birinchi keladi: kalsiy oksid, natriy gidroksid.", "Ikki elementdan iborat birikma nomi oxirida «id» bilan tugaydi: natriy oksid, kalsiy xlorid, vodorod sulfid.", "Biror atomdan faqat bitta bo'lsa — «mono»: uglerod monooksid.", "Bir element atomidan ikkita bo'lsa — «di»: diazot oksid."], "-id, mono-, di-."),
    C("c3_reaksiya_energiya", "Kimyoviy reaksiya natijalari", "3.6", 44, "Kimyoviy reaksiyalarda issiqlik va/yoki yorug'lik ko'rinishida energiya almashinuvi sodir bo'ladi va yangi moddalar hosil bo'ladi.",
      ["Reaksiyada atrof-muhit bilan energiya (issiqlik, yorug'lik) almashinadi.", "Yangi moddalar hosil bo'ladi: pista ko'mir yoqilganda uglerod kislorod bilan reaksiyaga kirishib, uglerod dioksidini hosil qiladi."], "Reaksiya: energiya + yangi modda."),
    C("c3_parchalanish", "Murakkab moddalar parchalanadi", "3.6", 45, "Murakkab moddalar qizdirish, yorug'lik yoki elektr toki ta'sirida kimyoviy reaksiya orqali parchalanadi.",
      ["Murakkab moddalar odatda qizdirilganda, yorug'lik ta'sirida yoki elektrolizda parchalanadi.", "Masalan, kumush oksidi (murakkab modda) qizdirilganda kumush (metall) va kislorodga parchalanadi."], "Parchalanish: qizdirish, yorug'lik, tok."),
    C("c3_farq", "Elementlardan xossalari farq qiladi", "3.6", 45, "Murakkab modda xossalari uni hosil qiluvchi elementlar xossalaridan farq qiladi (natriy + xlor → natriy xlorid).",
      ["Natriy — yaltiroq, yumshoq, reaksiyaga qobiliyati yuqori metall.", "Xlor — sarg'ish-yashil rangli zaharli gaz.", "Natriy xlorid — oq qattiq kristall modda: xossalari ikkala elementnikidan keskin farq qiladi."], "Birikma xossalari elementnikiga o'xshamaydi."),
    C("c3_proporsional", "Massa nisbati (proporsiya)", "3.6", 45, "Murakkab moddani hosil qiluvchi elementlar massa bo'yicha aniq proporsional nisbatda birikadi: 1 g vodorod + 8 g kislorod → 9 g suv.",
      ["1 g vodorod 8 g kislorod bilan reaksiyaga kirishganda 9 g suv hosil bo'ladi.", "5 g vodorod 40 g kislorod bilan reaksiyaga kirishib, 45 g suv hosil qiladi.", "5 g vodorod va 50 g kislorod olinsa ham 45 g suv hosil bo'ladi: ortiqcha kislorod uchun yetarlicha vodorod yo'q."], "H : O = 1 : 8 (massa bo'yicha)."),
    C("c3_olinish1", "Oddiy moddalardan olish", "3.7", 46, "Murakkab modda oddiy moddalarning o'zaro ta'sirlanishidan hosil bo'ladi: magniy + kislorod → magniy oksidi.",
      ["Murakkab moddalarni hosil qilishning 3 usuli bor.", "1) Oddiy moddalarning o'zaro ta'sirlanishi: magniy (oddiy) + kislorod (oddiy) → magniy oksidi (murakkab)."], "Oddiy + oddiy → murakkab."),
    C("c3_olinish2", "Murakkab moddalardan olish", "3.7", 47, "Ikki murakkab moddaning o'zaro ta'sirlashishidan yangi murakkab modda hosil bo'lishi mumkin: ammiak + vodorod xlorid → ammoniy xlorid.",
      ["Rangsiz ammiak va rangsiz vodorod xlorid reaksiyaga kirishib, ammoniy xloridning zich oq bug'larini hosil qiladi.", "Ammiak + vodorod xlorid → ammoniy xlorid."], "Murakkab + murakkab → murakkab."),
    C("c3_olinish3", "Oddiy va murakkab moddadan olish", "3.7", 47, "Oddiy va murakkab moddaning o'zaro ta'sirida yangi murakkab modda hosil bo'ladi: azot monooksidi + kislorod → azot dioksidi.",
      ["Rangsiz azot monooksidi (murakkab) rangsiz kislorod (oddiy) bilan reaksiyaga kirishib, azot dioksidining qo'ng'ir bug'larini hosil qiladi.", "Azot monooksidi + kislorod → azot dioksidi."], "Murakkab + oddiy → murakkab.")
  ]);

  q("d01", "c3_reaksiya", 1, "Kimyoviy reaksiya nima?", "Bir yoki bir necha moddaning boshqa moddalarga aylanish jarayoni",
    [["Moddaning bir agregat holatdan boshqasiga o'tishi", "Bu holat o'zgarishi, unda yangi modda hosil bo'lmaydi.", "c2_yangi_modda"], ["Moddaning massasini o'lchash", "Bu kimyoviy reaksiya emas."], ["Moddani mayda bo'laklarga bo'lish", "Bunda yangi modda hosil bo'lmaydi."]]);
  q("d02", "c3_reaksiya", 1, "Suv molekulasi modelida qizil shar qaysi atomni bildiradi?", "Kislorod atomini",
    [["Vodorod atomini", "Vodorod atomi oq shar bilan ko'rsatilgan."], ["Azot atomini", "Suvda azot yo'q."], ["Uglerod atomini", "Suvda uglerod yo'q."]]);
  q("d03", "c3_element", 1, "Kimyoviy element nima?", "Atomlarning muayyan turi",
    [["Ikki turdagi atomlarning birikmasi", "Bu murakkab modda (birikma).", "c3_murakkab"], ["Molekulalar to'plami", "Element atomlar turi."], ["Har qanday modda", "Element — faqat bir turdagi atomlar."]]);
  q("d04", "c3_element", 2, "To'g'ri yoki noto'g'ri: suv kimyoviy element hisoblanadi.", "Noto'g'ri",
    [["To'g'ri", "Suvni elektroliz orqali vodorod va kislorodga parchalash mumkin, demak suv element emas.", "c3_elektroliz"]]);
  q("d05", "c3_elektroliz", 1, "Suv orqali elektr toki o'tkazilganda u nimaga parchalanadi?", "Vodorod va kislorodga",
    [["Azot va kislorodga", "Suvda azot yo'q."], ["Faqat kislorodga", "Vodorod ham hosil bo'ladi."], ["Parchalanmaydi", "Suv elektroliz natijasida parchalanadi."]]);
  q("d06", "c3_elektroliz", 2, "Suvni elektr toki yordamida parchalash jarayoni qanday ataladi?", "Elektroliz",
    [["Kondensatlanish", "Bu gazning suyuqlikka aylanishi.", "c2_kondensatsiya"], ["Sublimatlanish", "Bu qattiqning gazga o'tishi.", "c2_sublimatlanish"], ["Qaynash", "Bu suyuqlikning bug'ga aylanishi.", "c2_qaynash"]]);
  q("d07", "c3_tabiat", 1, "Tabiatda taxminan nechta kimyoviy element mavjud?", "100 dan ortiq",
    [["Faqat 4 ta (havo, tuproq, olov, suv)", "Bu qadimgi greklarning tasavvuri.", "c3_element"], ["Faqat 10 ta", "Elementlar 100 dan ortiq."], ["Cheksiz ko'p", "Elementlar soni cheklangan, 100 dan biroz ortiq."]]);
  q("d08", "c3_tarqalish", 2, "Koinotda eng ko'p tarqalgan kimyoviy element qaysi?", "Vodorod",
    [["Kislorod", "Kislorod Yer po'stlog'ida eng ko'p."], ["Uglerod", "Eng ko'p tarqalgani vodorod."], ["Temir", "Temir koinotdagi eng ko'p element emas."]]);
  q("d09", "c3_tarqalish", 2, "Yer po'stlog'ida eng ko'p uchraydigan ikki element qaysilar?", "Kislorod va kremniy",
    [["Vodorod va geliy", "Bular koinotda eng ko'p.", "c3_tarqalish"], ["Temir va mis", "Ular kam ulushga ega."], ["Uglerod va azot", "Ular inson organizmida ko'p, Yer po'stlog'ida emas."]]);
  q("d10", "c3_belgi", 1, "Kislorodning kimyoviy belgisi qaysi?", "O",
    [["K", "K — kaliyning belgisi."], ["N", "N — azotning belgisi."], ["Ki", "Kislorod belgisi — O."]]);
  q("d11", "c3_belgi", 1, "Natriyning kimyoviy belgisi qaysi?", "Na",
    [["N", "N — azot."], ["S", "S — oltingugurt."], ["Nt", "Natriy belgisi — Na."]]);
  q("d12", "c3_belgi", 1, "Temirning kimyoviy belgisi qaysi?", "Fe",
    [["Te", "Te boshqa element."], ["T", "Bunday belgi emas."], ["Tm", "Tm — tuliy."]]);
  q("d13", "c3_belgi", 1, "Kumushning kimyoviy belgisi qaysi?", "Ag",
    [["Ku", "Bunday belgi emas."], ["K", "K — kaliy."], ["Km", "Bunday belgi emas."]]);
  q("d14", "c3_belgi_qoida", 2, "Kalsiy (Calcium) belgisi nima uchun Ca?", "Lotincha nomining birinchi va ikkinchi harflari olingan",
    [["Faqat birinchi harfi olingan", "Birinchi harf — uglerod (C) kabi holatlarda."], ["Tasodifiy tanlangan", "Belgi lotincha nomdan olinadi."], ["Birinchi va oxirgi harflari", "Qoida bunday emas."]]);
  q("d15", "c3_belgi_qoida", 2, "Uglerodning (Carboneum) belgisi C — qaysi qoidaga mos?", "Lotincha nomining birinchi harfi bilan ifodalanadi",
    [["Birinchi va ikkinchi harflari", "Bu kalsiy (Ca) uchun."], ["Birinchi va keyingi biror harfi", "Bu magniy (Mg) uchun."], ["Oxirgi harfi bilan", "Qoida bunday emas."]]);
  q("d16", "c3_atom", 1, "Har bir kimyoviy element nechta turdagi atomdan iborat?", "Faqat bitta turdagi",
    [["Ikki turdagi", "Ikki turdagi atomdan iborat bo'lsa, bu birikma bo'ladi.", "c3_murakkab"], ["Barcha turdagi", "Element bir turdagi atomlardan iborat."], ["Atomlardan iborat emas", "Element atomlardan tuzilgan."]]);
  q("d17", "c3_atom", 1, "Kumushdan yasalgan taqinchoq nimadan iborat?", "Kumush atomlaridan",
    [["Kumush molekulalaridan", "Metallar atomlardan iborat."], ["Kislorod atomlaridan", "Taqinchoq kumush atomlaridan."], ["Suvdan", "Taqinchoq suvdan emas."]]);
  q("d18", "c3_atom_olcham", 2, "Odatda atomning diametri taxminan qancha?", "10⁻¹⁰ m (0,1 nm)",
    [["1 mm", "Atom bundan milliardlab marta kichik."], ["10⁻³ m", "Atom bundan ancha kichik."], ["1 m", "Bu atom uchun juda katta."]]);
  q("d19", "c3_atom_olcham", 2, "Atomlarni ko'rish uchun nima kerak?", "Skanerlovchi tunnel mikroskop",
    [["Oddiy lupa", "Lupa bilan atomlar ko'rinmaydi."], ["Oddiy mikroskop", "Atomlarni oddiy mikroskopda ko'rib bo'lmaydi."], ["Termometr", "Termometr harorat o'lchaydi."]]);
  q("d20", "c3_atom_olcham", 2, "Atom, virus, bakteriya va odam sochi diametrlaridan qaysi biri eng kichik?", "Atom",
    [["Virus", "Virus atomdan katta."], ["Bakteriya", "Bakteriya atomdan katta."], ["Odam sochi", "Soch eng katta."]]);
  q("d21", "c3_atom_model", 1, "Atomlar modellarda odatda qanday tasvirlanadi?", "Aylana yoki shar shaklida, har xil atom turi turli rang va o'lchamda",
    [["Faqat kvadrat shaklida", "Atomlar aylana yoki shar bilan tasvirlanadi."], ["Hamma atom bir xil rangda", "Turli atomlar turli rangda tasvirlanadi."], ["Chizilmaydi", "Modellarda tasvirlanadi."]]);
  q("d22", "c3_allotrop", 2, "Olmos, grafit va fulleren qaysi element atomlaridan tuzilgan?", "Uglerod atomlaridan",
    [["Kislorod atomlaridan", "Ular uglerod atomlaridan tuzilgan."], ["Kremniy atomlaridan", "Ular uglerodning turli shakllari."], ["Temir atomlaridan", "Ular uglerodning turli shakllari."]]);
  q("d23", "c3_allotrop", 3, "Olmos va grafitning xossalari nima uchun keskin farq qiladi?", "Uglerod atomlari turlicha joylashgan",
    [["Ular boshqa element atomlaridan iborat", "Ikkalasi ham uglerod atomlaridan iborat."], ["Atomlari harakatlanmaydi", "Farqning sababi atomlar joylashuvida."], ["Faqat rangi sababli", "Xossalar farqi atomlar joylashuvidan."]]);
  q("d24", "c3_molekula", 1, "Molekula nima?", "Kimyoviy bog' bilan birikkan ikki yoki undan ortiq atomdan tarkib topgan zarra",
    [["Atomning yadrosi", "Bu molekula emas."], ["Moddaning har qanday zarrasi", "Molekula atomlardan tuzilgan aniq zarra."], ["Faqat bitta atom", "Molekula kamida ikki atomdan iborat."]]);
  q("d25", "c3_molekula", 2, "Kislorod gazining har bir molekulasi nechta atomdan tuzilgan?", "Ikkita kislorod atomidan",
    [["Bitta atomdan", "Bitta atomdan iborat gazlar: geliy, argon."], ["Uchta atomdan", "Uchta kislorod atomi — ozon molekulasi."], ["To'rtta atomdan", "To'rtta atom — fosfor molekulasi."]]);
  q("d26", "c3_molekula", 2, "Geliy va kislorod gazlari tuzilishi haqida qaysi to'g'ri?", "Geliy atomlardan, kislorod molekulalardan iborat",
    [["Ikkalasi ham molekulalardan iborat", "Geliy molekula hosil qilmaydi."], ["Ikkalasi ham atomlardan iborat", "Kislorod ikkita atomli molekulalar hosil qiladi."], ["Geliy molekulalardan, kislorod atomlardan", "Aksincha."]]);
  q("d27", "c3_molekula_misol", 2, "Fosfor molekulasi nechta atomdan iborat?", "4 ta fosfor atomidan",
    [["2 ta", "2 atomli — vodorod, kislorod, azot."], ["3 ta", "3 atomli — ozon."], ["8 ta", "8 atomli — oltingugurt."]]);
  q("d28", "c3_molekula_misol", 2, "Qaysi gazlar molekula hosil qilmay, alohida atomlar holatida bo'ladi?", "Geliy va argon",
    [["Kislorod va azot", "Ular ikki atomli molekulalar hosil qiladi."], ["Vodorod va ozon", "Ular molekula hosil qiladi."], ["Barcha gazlar", "Faqat inert gazlar."]]);
  q("d29", "c3_formula", 1, "Kimyoviy formula nimani ko'rsatadi?", "Molekula tarkibidagi atomlarning soni va turini",
    [["Moddaning rangini", "Rangni ko'rsatmaydi."], ["Moddaning massasini faqat", "Formula atomlar soni va turi haqida."], ["Moddaning narxini", "Bunday emas."]]);
  q("d30", "c3_formula", 1, "Vodorod molekulasining kimyoviy formulasi qaysi?", "H₂",
    [["H", "Bu bitta atomning belgisi."], ["2H", "Bu ikkita alohida atom."], ["O₂", "Bu kislorod molekulasi."]]);
  q("d31", "c3_indeks", 2, "H₂ formulasidagi «2» soni nimani bildiradi?", "Molekulada ikkita vodorod atomi borligini",
    [["Ikkita molekula borligini", "Indeks atomlar sonini bildiradi."], ["Vodorod massasi 2 ekanini", "Indeks massani emas, atomlar sonini ko'rsatadi."], ["Ikkita element borligini", "Bu bitta element."]]);
  q("d32", "c3_indeks", 2, "H₂O formulasida kislorod indeksi yozilmagan. Bu nimani bildiradi?", "Molekulada faqat bitta kislorod atomi borligini",
    [["Kislorod yo'qligini", "Kislorod bor, atom soni bitta."], ["Ikkita kislorod atomi borligini", "Ikkita bo'lsa, O₂ deb yozilardi."], ["Kislorodning soni noma'lumligini", "Indeks yozilmasa — bitta atom."]]);
  q("d33", "c3_metall_nomlar", 1, "Oddiy moddalar xossalariga ko'ra nimalarga ajratiladi?", "Metall va metallmaslarga",
    [["Qattiq va suyuqlarga", "Bu agregat holat bo'yicha.", "c2_agregat"], ["Element va birikmalarga", "Bu boshqa tasnif."], ["Zaharli va zaharsizlarga", "Bunday tasnif emas."]]);
  q("d34", "c3_metall_nomlar", 1, "Quyidagilardan qaysi biri metall?", "Temir",
    [["Oltingugurt", "Oltingugurt — metallmas."], ["Yod", "Yod — metallmas."], ["Xlor", "Xlor — metallmas."]]);
  q("d35", "c3_taqqoslash", 1, "Metallarga xos xossalar qaysilar?", "Yaltiroq, zichligi katta, issiqlik va elektr tokini o'tkazadi",
    [["Yaltiroq emas, zichligi kichik", "Bu metallmaslarga xos."], ["Elektr tokini o'tkazmaydi", "Metallar tokni yaxshi o'tkazadi."], ["Zichligi kichik, yaltiroq emas", "Bu metallmasning xossasi."]]);
  q("d36", "c3_taqqoslash", 1, "Quyidagilardan qaysi biri metallmas?", "Oltingugurt",
    [["Oltin", "Oltin — metall."], ["Kumush", "Kumush — metall."], ["Alyuminiy", "Alyuminiy — metall."]]);
  q("d37", "c3_metall_jadval", 2, "Metallarning suyuqlanish va qaynash harorati odatda qanday?", "Yuqori",
    [["Past", "Past harorat metallmaslarga xos."], ["Hech qanday", "Metallar yuqori haroratda suyuqlanadi."], ["Doim 0 °C", "Bunday emas."]]);
  q("d38", "c3_metall_jadval", 2, "Metallmaslarning issiqlik va elektr o'tkazuvchanligi qanday?", "Yomon",
    [["Yaxshi", "Yaxshi o'tkazuvchanlik metallarga xos."], ["Juda yuqori", "Metallmaslar tokni yomon o'tkazadi."], ["Metallmaslar tok o'tkazadi", "Yomon o'tkazadi (dielektrik)."]]);
  q("d39", "c3_istisno", 2, "Simob qanday modda va xona haroratida qanday holatda?", "Metall, suyuq holatda",
    [["Metallmas, suyuq holatda", "Simob — metall."], ["Metall, qattiq holatda", "Simob xona haroratida suyuq."], ["Metallmas, gaz holatda", "Simob metall va suyuq."]]);
  q("d40", "c3_istisno", 3, "Grafit haqida qaysi fikr to'g'ri?", "Metallmas, lekin elektr tokini yaxshi o'tkazadi",
    [["Metall, elektr tokini o'tkazmaydi", "Grafit metallmas."], ["Metallmas, elektr tokini o'tkazmaydi", "Grafit tokni yaxshi o'tkazadi."], ["Metall, yaltiroq va suyuq", "Bu grafitga xos emas."]]);
  q("d41", "c3_davriy", 1, "Davriy jadvalda elementlar qanday joylashgan?", "Guruh deb nomlanadigan ustunlarda va davr deb nomlanadigan qatorlarda",
    [["Alifbo tartibida", "Tartib atom massasi va xossalarga ko'ra."], ["Faqat qatorlarda", "Ustunlarda ham joylashgan."], ["Tasodifiy", "Aniq qonuniyat asosida."]]);
  q("d42", "c3_davriy", 1, "Davriy jadvalda ustunlar (vertikal qatorlar) nima deyiladi?", "Guruhlar",
    [["Davrlar", "Davr — gorizontal qator."], ["Metallar", "Bu element turi."], ["Blokslar", "Kitobda ustunlar guruh deyiladi."]]);
  q("d43", "c3_davriy", 2, "Atom massasi davr bo'ylab o'ngga va guruh bo'ylab pastga qarab qanday o'zgaradi?", "Ortib boradi",
    [["Kamayib boradi", "Atom massasi ortadi."], ["O'zgarmaydi", "Atom massasi ortib boradi."], ["Avval ortadi, keyin kamayadi", "Bunday emas."]]);
  q("d44", "c3_guruh_davr", 2, "Bir guruhdagi elementlar haqida qaysi fikr to'g'ri?", "O'xshash xossalarni namoyon qiladi",
    [["Butunlay turli xossalarga ega", "Bir guruhdagi elementlar o'xshash."], ["Hammasi gaz", "Bunday emas."], ["Hammasi bir xil atom massaga ega", "Atom massasi pastga ortadi."]]);
  q("d45", "c3_guruh_davr", 2, "Geliy, neon va argon qanday elementlar?", "Metallmaslar, inert (xona haroratida reaksiyaga kirishmaydi)",
    [["Yumshoq metallar", "Bu birinchi guruhga xos (Li, Na, K)."], ["Suyuq metallar", "Bunday emas."], ["Metalloidlar", "Ular metallmaslar."]]);
  q("d46", "c3_davr_xossa", 2, "Davr bo'ylab chapdan o'ngga elementlarning metallik xossalari qanday o'zgaradi?", "Kamayadi, metallmaslik xossalari ortadi",
    [["Ortadi", "Chapdan o'ngga metallik kamayadi."], ["O'zgarmaydi", "Xossalar o'zgaradi."], ["Faqat massa o'zgaradi", "Xossalar ham o'zgaradi."]]);
  q("d47", "c3_davr_xossa", 3, "Uchinchi davrning chap tomonidagi natriy (Na) va o'ng tomonidagi argon (Ar) haqida qaysi to'g'ri?", "Na — metall, Ar — metallmas",
    [["Ikkalasi ham metall", "Argon metallmas."], ["Na — metallmas, Ar — metall", "Teskarisi."], ["Ikkalasi ham metallmas", "Natriy metall."]]);
  q("d48", "c3_metalloid", 2, "Metalloid nima?", "Ham metall, ham metallmas xossalariga ega element",
    [["Faqat metallik xossaga ega element", "Bu metall."], ["Faqat metallmaslik xossaga ega element", "Bu metallmas."], ["Murakkab modda", "Metalloid — element."]]);
  q("d49", "c3_metalloid", 2, "Kremniy (Si) qaysi guruhga kiradi va qayerlarda ishlatiladi?", "Metalloid; kompyuter chiplari va quyosh panellarida",
    [["Metall; sim tayyorlashda", "Kremniy metalloid."], ["Metallmas; termometrda", "Termometrda simob ishlatiladi."], ["Inert gaz; lampalarda", "Kremniy gaz emas."]]);
  q("d50", "c3_davriy_jadval", 1, "Kitobdagi davriy jadvalning dastlabki 20 elementi qaysi elementdan qaysi elementgacha?", "Vodoroddan kalsiygacha",
    [["Geliydan kremniygacha", "Dastlabki 20 element vodoroddan kalsiygacha."], ["Litiydan argongacha", "Jadval vodoroddan boshlanadi."], ["Kislorodan temirgacha", "Dastlabki 20 element vodoroddan kalsiygacha."]]);
  q("d51", "c3_davriy_jadval", 2, "Uglerodning davriy jadvaldagi tartib raqami nechaga teng?", "6",
    [["12", "12 — magniyning tartib raqami."], ["8", "8 — kislorodniki."], ["14", "14 — kremniyniki."]]);
  q("d52", "c3_mendeleyev", 1, "Kimyoviy elementlarni birinchi bo'lib tartibga solib, davriy jadvalni tuzgan olim kim?", "Dmitriy Mendeleyev",
    [["Antuan Lavuazye", "Lavuazye boshqa tajribalar bilan mashhur."], ["Karl Sheele", "Sheele boshqa kashfiyotlar bilan mashhur."], ["Isaak Nyuton", "Davriy jadval muallifi emas."]]);
  q("d53", "c3_mendeleyev", 2, "Mendeleyev davriy jadval orqali nimani oldindan aytib bergan?", "Hali kashf qilinmagan elementlar borligini va ularning xossalarini",
    [["Faqat o'sha vaqtdagi elementlarni", "U yangi elementlarni ham bashorat qilgan."], ["Atomlar harakatsizligini", "Bunday emas."], ["Suvning formulasini", "Bunday emas."]]);
  q("d54", "c3_murakkab", 1, "Murakkab modda (birikma) nima?", "Ikki yoki undan ortiq elementning kimyoviy birikishidan hosil bo'lgan sof modda",
    [["Bitta element atomlaridan iborat modda", "Bu oddiy modda."], ["Har qanday gaz", "Gaz oddiy yoki murakkab bo'lishi mumkin."], ["Istalgan aralashma", "Murakkab modda sof modda."]]);
  q("d55", "c3_murakkab", 1, "Quyidagilardan qaysi biri murakkab modda?", "Suv",
    [["Kislorod", "Kislorod — oddiy modda."], ["Vodorod", "Vodorod — oddiy modda."], ["Temir", "Temir — oddiy modda."]]);
  q("d56", "c3_tenglama", 1, "Suv hosil bo'lish reaksiyasining so'z tenglamasi qaysi?", "Vodorod + kislorod → suv",
    [["Suv + kislorod → vodorod", "Suv — mahsulot, reagent emas."], ["Vodorod + azot → suv", "Suvda azot yo'q."], ["Kislorod → vodorod + suv", "Reaksiya bunday emas."]]);
  q("d57", "c3_tenglama", 1, "So'z tenglamasida strelkaning chap tomonida nima yoziladi?", "Reaksiyaga kirishuvchi moddalar (reagentlar)",
    [["Hosil bo'lgan mahsulot", "U strelkaning o'ng tomonida."], ["Reaksiya vaqti", "Bunday emas."], ["Reaksiya energiyasi", "Bunday emas."]]);
  q("d58", "c3_misollar", 2, "Osh tuzi (natriy xlorid) qaysi elementlardan iborat?", "Natriy va xlor",
    [["Natriy va kislorod", "Osh tuzida kislorod yo'q."], ["Kaliy va xlor", "Osh tuzi — natriy xlorid."], ["Vodorod va xlor", "Bu vodorod xlorid."]]);
  q("d59", "c3_misollar", 2, "Shakar qaysi elementlardan tuzilgan?", "Uglerod, vodorod va kislorod",
    [["Faqat uglerod", "Shakar uch elementdan iborat."], ["Natriy va xlor", "Bu osh tuzi."], ["Kremniy va kislorod", "Bu qum."]]);
  q("d60", "c3_misollar", 2, "Qum (kremniy dioksidi) qaysi elementlardan iborat?", "Kremniy va kislorod",
    [["Uglerod va kislorod", "Bu uglerod dioksidi (quruq muz)."], ["Kalsiy, uglerod va kislorod", "Bu bo'r (kalsiy karbonat)."], ["Natriy va xlor", "Bu osh tuzi."]]);
  q("d61", "c3_modda_molekula", 2, "Murakkab modda molekulasi qanday hosil bo'ladi?", "Turli turdagi atomlarning kimyoviy bog'lanishidan",
    [["Bir xil atomlarning bog'lanishidan", "Bu oddiy modda molekulasi.", "c3_molekula"], ["Atomlar to'xtab qolishidan", "Bunday emas."], ["Faqat metallardan", "Bunday emas."]]);
  q("d62", "c3_modda_molekula", 2, "Ammiak molekulasi qanday atomlardan tuzilgan?", "Bitta azot va uchta vodorod atomidan",
    [["Bitta azot va bitta vodorod atomidan", "Uchta vodorod atomi bor."], ["Ikkita azot va ikkita vodorod atomidan", "Bunday emas."], ["Faqat uchta azot atomidan", "Vodorod ham bor."]]);
  q("d63", "c3_formula2", 1, "Suvning kimyoviy formulasi qaysi?", "H₂O",
    [["HO₂", "Vodorod atomi 2 ta, kislorod 1 ta."], ["H₂O₂", "Bu boshqa modda (vodorod peroksid)."], ["OH", "Bu gidroksid guruhi."]]);
  q("d64", "c3_formula2", 2, "Uglerod dioksidining kimyoviy formulasi qaysi?", "CO₂",
    [["CO", "CO — uglerod monooksidi."], ["C₂O", "Bunday emas."], ["O₂C₂", "Bunday emas."]]);
  q("d65", "c3_formulalar", 2, "Metanning formulasi CH₄. Bu molekula qanday atomlardan tuzilgan?", "1 ta uglerod va 4 ta vodorod atomidan",
    [["4 ta uglerod va 1 ta vodorod atomidan", "Indeks 4 vodorodga tegishli."], ["1 ta uglerod va 1 ta vodorod atomidan", "Vodorod atomi 4 ta."], ["Faqat uglerod atomlaridan", "Vodorod ham bor."]]);
  q("d66", "c3_formulalar", 3, "Saxarozaning (shakar) formulasi C₁₂H₂₂O₁₁. Molekulada nechta atom bor?", "12 uglerod, 22 vodorod va 11 kislorod atomi",
    [["12 uglerod, 11 vodorod va 22 kislorod atomi", "Indekslar boshqa tartibda."], ["1 uglerod, 2 vodorod va 1 kislorod atomi", "Indekslar 12, 22 va 11."], ["Jami 3 ta atom", "Indekslarga qarang."]]);
  q("d67", "c3_ion", 2, "Natriy xlorid qanday zarralardan tuzilgan?", "Ionlardan (natriy va xlorid ionlari)",
    [["Molekulalardan", "NaCl molekulalardan tuzilmagan."], ["Alohida neytral atomlardan", "U zaryadli zarralardan tuzilgan."], ["Elektronlardan faqat", "Ionlardan."]]);
  q("d68", "c3_ion", 2, "Natriy xloridda natriy ioni qanday zaryadlangan?", "Musbat (Na⁺)",
    [["Manfiy", "Xlorid ioni manfiy (Cl⁻)."], ["Zaryadsiz", "U musbat zaryadlangan."], ["Ikkala zaryadga ega", "Natriy ioni musbat."]]);
  q("d69", "c3_nom_jadval", 1, "NaCl moddasining nomi qanday?", "Natriy xlorid",
    [["Natriy gidroksid", "Natriy gidroksid — NaOH."], ["Natriy karbonat", "Natriy karbonat — Na₂CO₃."], ["Kaliy xlorid", "Kaliy xlorid — KCl."]]);
  q("d70", "c3_nom_jadval", 2, "CaCO₃ moddasining nomi qanday?", "Kalsiy karbonat",
    [["Kalsiy gidroksid", "Kalsiy gidroksid — Ca(OH)₂."], ["Kalsiy sulfat", "Kalsiy sulfat — CaSO₄."], ["Kalsiy xlorid", "Kalsiy xlorid — CaCl₂."]]);
  q("d71", "c3_nom_jadval", 2, "Kaliy gidroksidning formulasi qaysi?", "KOH",
    [["KNO₃", "Bu kaliy nitrat."], ["K₂O", "Bu kaliy oksid."], ["KCl", "Bu kaliy xlorid."]]);
  q("d72", "c3_nom_qoida", 2, "Nitratlar (–NO₃) qaysi elementlardan iborat?", "Azot va kislorod",
    [["Oltingugurt va kislorod", "Bu sulfatlar (–SO₄)."], ["Uglerod va kislorod", "Bu karbonatlar (–CO₃)."], ["Kislorod va vodorod", "Bu gidroksidlar (–OH)."]]);
  q("d73", "c3_nom_qoida", 2, "Sulfatlar (–SO₄) qaysi elementlardan iborat?", "Oltingugurt va kislorod",
    [["Azot va kislorod", "Bu nitratlar."], ["Uglerod va kislorod", "Bu karbonatlar."], ["Vodorod va kislorod", "Bu gidroksidlar."]]);
  q("d74", "c3_nom_sxema", 2, "Ikki elementdan iborat birikma nomi oxirida qanday qo'shimcha bilan tugaydi?", "«id»",
    [["«at»", "«-at» kislorodli guruhlarda (nitrat, sulfat)."], ["«mono»", "Bu old qo'shimcha."], ["Hech qanday", "Qoidaga ko'ra «id» bilan tugaydi."]]);
  q("d75", "c3_nom_sxema", 2, "Birikma tarkibida metall bo'lsa, nomda qaysi element nomi birinchi aytiladi?", "Metallning nomi",
    [["Metallmasning nomi", "Metallning nomi doimo birinchi."], ["Qaysi biri xohlansa", "Qoida bor: metall birinchi."], ["Eng og'ir element", "Qoida massaga bog'liq emas."]]);
  q("d76", "c3_nom_sxema", 3, "Uglerod monooksidi nomidagi «mono» nimani bildiradi?", "Birikmada bitta atom (kislorod) borligini",
    [["Birikmada ikkita atom borligini", "Ikkita atom «di» bilan ko'rsatiladi."], ["Birikma metall ekanini", "Bunday emas."], ["Birikma gaz ekanini", "Bunday emas."]]);
  q("d77", "c3_reaksiya_energiya", 2, "Kimyoviy reaksiyalarda atrof-muhit bilan qanday almashinuv sodir bo'ladi?", "Issiqlik va/yoki yorug'lik ko'rinishidagi energiya almashinuvi",
    [["Faqat massa almashinuvi", "Energiya almashinuvi sodir bo'ladi."], ["Hech narsa almashinmaydi", "Energiya almashinadi."], ["Faqat rang o'zgaradi", "Energiya ham almashinadi."]]);
  q("d78", "c3_reaksiya_energiya", 2, "Pista ko'mir yoqilganda uglerod kislorod bilan reaksiyaga kirishib nimani hosil qiladi?", "Uglerod dioksidini",
    [["Suv bug'ini", "Ko'mirda vodorod asosiy emas."], ["Kislorodni", "Kislorod reagent."], ["Faqat kul", "Uglerod dioksidi hosil bo'ladi."]]);
  q("d79", "c3_parchalanish", 2, "Murakkab moddalar odatda qanday ta'sirlarda parchalanadi?", "Qizdirish, yorug'lik yoki elektr toki ta'sirida",
    [["Faqat sovitishda", "Odatda qizdirishda va boshqalarda."], ["Faqat aralashtirishda", "Parchalanish uchun energiya kerak."], ["Parchalanmaydi", "Murakkab moddalar parchalanadi."]]);
  q("d80", "c3_parchalanish", 3, "Kumush oksidi qizdirilganda nimalarga parchalanadi?", "Kumush va kislorodga",
    [["Kumush va vodorodga", "Vodorod hosil bo'lmaydi."], ["Faqat kislorodga", "Kumush ham hosil bo'ladi."], ["Parchalanmaydi", "Kumush oksidi qizdirilganda parchalanadi."]]);
  q("d81", "c3_farq", 2, "Natriy xlorid xona haroratida qanday modda?", "Oq qattiq kristall modda",
    [["Sarg'ish-yashil zaharli gaz", "Bu xlorning xossasi."], ["Yumshoq yaltiroq metall", "Bu natriyning xossasi."], ["Rangsiz suyuqlik", "Natriy xlorid qattiq kristall."]]);
  q("d82", "c3_farq", 2, "Murakkab modda xossalari uni hosil qiluvchi elementlar xossalaridan qanday farq qiladi?", "Keskin farq qiladi",
    [["Aynan bir xil", "Birikma xossalari boshqacha."], ["Deyarli bir xil", "Farq keskin."], ["Faqat rangi farq qiladi", "Farq keskin va ko'p jihatdan."]]);
  q("d83", "c3_proporsional", 2, "1 g vodorod 8 g kislorod bilan reaksiyaga kirishganda necha gramm suv hosil bo'ladi?", "9 g",
    [["8 g", "Massalar qo'shiladi: 1 + 8."], ["7 g", "Ayirilmaydi."], ["1 g", "Hosil bo'lgan suv massasi 9 g."]]);
  q("d84", "c3_proporsional", 3, "5 g vodorod va 50 g kislorod aralashtirilsa, necha gramm suv hosil bo'ladi?", "45 g",
    [["55 g", "Ortiqcha kislorod reaksiyaga kirishmaydi."], ["50 g", "Faqat 40 g kislorod reaksiyaga kirishadi."], ["5 g", "Suv massasi 45 g."]]);
  q("d85", "c3_proporsional", 2, "Murakkab moddani hosil qiluvchi elementlar massa bo'yicha qanday nisbatda birikadi?", "Aniq proporsional nisbatda",
    [["Istalgan nisbatda", "Nisbat aniq."], ["Faqat teng massada", "Nisbat teng bo'lishi shart emas (1 : 8)."], ["Tasodifiy", "Nisbat aniq proporsional."]]);
  q("d86", "c3_olinish1", 1, "Magniy kislorod bilan reaksiyaga kirishganda qaysi modda hosil bo'ladi?", "Magniy oksidi",
    [["Magniy xlorid", "Xlor ishtirok etmaydi."], ["Magniy gidroksid", "Suv ishtirok etmaydi."], ["Kislorod oksidi", "Magniy oksidi hosil bo'ladi."]]);
  q("d87", "c3_olinish1", 2, "Murakkab moddalarni hosil qilishning nechta usuli bor?", "3 ta",
    [["1 ta", "3 usul: oddiy+oddiy, murakkab+murakkab, oddiy+murakkab."], ["2 ta", "3 usul bor."], ["5 ta", "3 usul bor."]]);
  q("d88", "c3_olinish2", 2, "Ammiak va vodorod xlorid o'zaro ta'sirlashganda qaysi modda hosil bo'ladi?", "Ammoniy xlorid",
    [["Azot dioksidi", "Bu azot monooksidi va kislorodning mahsuloti.", "c3_olinish3"], ["Magniy oksidi", "Bu magniy va kislorodning mahsuloti.", "c3_olinish1"], ["Natriy xlorid", "Natriy ishtirok etmaydi."]]);
  q("d89", "c3_olinish3", 2, "Azot monooksidi kislorod bilan reaksiyaga kirishsa, nima hosil bo'ladi va qanday ko'rinishda?", "Azot dioksidi — qo'ng'ir bug'lar",
    [["Azot — rangsiz gaz", "Azot dioksidi hosil bo'ladi."], ["Ammoniy xlorid — oq bug'", "Bu boshqa reaksiya.", "c3_olinish2"], ["Magniy oksidi — oq kukun", "Bu boshqa reaksiya.", "c3_olinish1"]]);
  q("d90", "c3_olinish3", 3, "Uglerod monooksidi + kislorod → uglerod dioksidi. Mahsulot qanday moddalar reaksiyasidan hosil bo'ldi?", "Bitta murakkab (CO) va bitta oddiy (kislorod) moddadan",
    [["Ikkita oddiy moddadan", "CO murakkab modda."], ["Ikkita murakkab moddadan", "Kislorod oddiy modda."], ["Faqat bitta moddadan", "Ikkita reagent bor."]]);

  A.tasks.push(
    { id: "u7", ch: 3, title: "Kimyoviy belgilar", statement: "Elementlarning kimyoviy belgilarini yozing (3.1-jadval).",
      steps: [
        { prompt: "1-qadam. Natriy:", c: "c3_belgi", type: "text", accept: ["na"], show: "Na", wrong: { "n": "N — azotning belgisi." }, generic: "Natriy lotincha Natrium: birinchi va ikkinchi harflar." },
        { prompt: "2-qadam. Temir:", c: "c3_belgi", type: "text", accept: ["fe"], show: "Fe", generic: "Temir lotincha Ferrum." },
        { prompt: "3-qadam. Kumush:", c: "c3_belgi", type: "text", accept: ["ag"], show: "Ag", generic: "Kumush lotincha Argentum." },
        { prompt: "4-qadam. Kalsiy:", c: "c3_belgi_qoida", type: "text", accept: ["ca"], show: "Ca", wrong: { "c": "C — uglerodning belgisi." }, generic: "Kalsiy lotincha Calcium: birinchi va ikkinchi harflar." },
        { prompt: "5-qadam. Mis:", c: "c3_belgi", type: "text", accept: ["cu"], show: "Cu", generic: "Mis lotincha Cuprum." }
      ], answer: "Na, Fe, Ag, Ca, Cu." },
    { id: "u8", ch: 3, title: "Birikmalarni nomlash", statement: "Quyidagi birikmalarning nomini yozing (formula va nom jadvalidan foydalaning).",
      steps: [
        { prompt: "1-qadam. NaCl:", c: "c3_nom_jadval", type: "text", accept: ["natriyxlorid"], kw: ["natriyxlorid"], show: "natriy xlorid", generic: "Metall nomi birinchi, so'ng elementning «-id»li nomi." },
        { prompt: "2-qadam. CaCO₃:", c: "c3_nom_qoida", type: "text", accept: ["kalsiykarbonat"], kw: ["kalsiykarbonat"], show: "kalsiy karbonat", generic: "–CO₃ guruhi karbonat deyiladi." },
        { prompt: "3-qadam. KNO₃:", c: "c3_nom_qoida", type: "text", accept: ["kaliynitrat"], kw: ["kaliynitrat"], show: "kaliy nitrat", generic: "–NO₃ guruhi nitrat deyiladi." },
        { prompt: "4-qadam. Ca(OH)₂:", c: "c3_nom_qoida", type: "text", accept: ["kalsiygidroksid"], kw: ["kalsiygidroksid"], show: "kalsiy gidroksid", generic: "–OH guruhi gidroksid deyiladi." },
        { prompt: "5-qadam. H₂S:", c: "c3_nom_sxema", type: "text", accept: ["vodorodsulfid"], kw: ["vodorodsulfid"], show: "vodorod sulfid", generic: "Ikki elementdan iborat birikma nomi «-id» bilan tugaydi." }
      ], answer: "natriy xlorid, kalsiy karbonat, kaliy nitrat, kalsiy gidroksid, vodorod sulfid." },
    { id: "u9", ch: 3, title: "Formuladan atomlarni sanash", statement: "Kimyoviy formuladan foydalanib, atomlar sonini toping.",
      steps: [
        { prompt: "1-qadam. H₂O molekulasida jami nechta atom bor?", c: "c3_indeks", type: "num", answer: 3, wrong: { 2: "Kislorod indeksi yozilmagan: u 1 ta. Jami 2 + 1.", 1: "Vodorod atomlari ham bor: 2 + 1." }, generic: "2 ta vodorod + 1 ta kislorod." },
        { prompt: "2-qadam. CH₄ (metan) molekulasida jami nechta atom bor?", c: "c3_formulalar", type: "num", answer: 5, wrong: { 4: "Uglerod atomi ham bor: 1 + 4.", 1: "Vodorod atomlari ham bor." }, generic: "1 ta uglerod + 4 ta vodorod." },
        { prompt: "3-qadam. C₁₂H₂₂O₁₁ (saxaroza) molekulasida jami nechta atom bor?", c: "c3_formulalar", type: "num", answer: 45, wrong: { 3: "Indekslarni qo'shing: 12 + 22 + 11.", 33: "12 + 22 + 11 = 45, 11 ni ikki marta emas." }, generic: "12 + 22 + 11 ni hisoblang." }
      ], answer: "H₂O — 3; CH₄ — 5; C₁₂H₂₂O₁₁ — 45 atom." },
    { id: "u10", ch: 3, title: "Massa nisbati: vodorod va kislorod", statement: "Vodorod va kislorod massa bo'yicha 1 : 8 nisbatda birikib, suv hosil qiladi (1 g H + 8 g O → 9 g suv).",
      steps: [
        { prompt: "1-qadam. 2 g vodorod necha gramm kislorod bilan reaksiyaga kirishadi?", c: "c3_proporsional", type: "num", answer: 16, wrong: { 8: "1 g uchun 8 g; 2 g uchun 2 × 8.", 10: "Nisbat 1 : 8, qo'shilmaydi." }, generic: "2 × 8 ni hisoblang." },
        { prompt: "2-qadam. Bunda necha gramm suv hosil bo'ladi?", c: "c3_proporsional", type: "num", answer: 18, wrong: { 16: "Vodorod massasini ham qo'shing: 2 + 16.", 9: "9 g — 1 g vodorod uchun." }, generic: "2 g + 16 g." },
        { prompt: "3-qadam. 4 g vodorod va 40 g kislorod aralashtirildi. 4 g vodorod 32 g kislorod bilan reaksiyaga kirishadi. Necha gramm suv hosil bo'ladi?", c: "c3_proporsional", type: "num", answer: 36, wrong: { 44: "Ortiqcha kislorod reaksiyaga kirishmaydi: faqat 32 g kislorod ishlatiladi.", 40: "Bu kislorod massasi, suv emas." }, generic: "Faqat reaksiyaga kirishgan massalarni qo'shing: 4 + 32." }
      ], answer: "16 g kislorod; 18 g suv; 36 g suv." },
    { id: "u11", ch: 3, title: "Davriy jadval va elementlar", statement: "Davriy jadvalga asoslanib savollarga javob bering.",
      steps: [
        { prompt: "1-qadam. Natriy (Na) uchinchi davrning chap tomonida joylashgan. U metallmi yoki metallmas?", c: "c3_davr_xossa", type: "text", accept: ["metall"], show: "metall", wrong: { "metallmas": "Davrning chap tomonida metallar joylashadi." }, generic: "Davr bo'ylab chapdan o'ngga metallik kamayadi." },
        { prompt: "2-qadam. Argon (Ar) uchinchi davrning o'ng tomonida. U metallmi yoki metallmas?", c: "c3_davr_xossa", type: "text", accept: ["metallmas"], show: "metallmas", wrong: { "metall": "Davrning o'ng tomonida metallmaslar joylashadi." }, generic: "O'ng tomonda metallmaslar." },
        { prompt: "3-qadam. Kremniy (Si) — ham metall, ham metallmas xossalariga ega. Bunday elementlar qanday ataladi?", c: "c3_metalloid", type: "text", accept: ["metalloid", "metalloidlar"], kw: ["metalloid"], show: "metalloid", generic: "Ham metall, ham metallmas xossalariga ega elementlar." },
        { prompt: "4-qadam. Davr bo'ylab chapdan o'ngga metallik xossalari ortadimi yoki kamayadimi?", c: "c3_davr_xossa", type: "text", accept: ["kamayadi"], kw: ["kamay"], show: "kamayadi", wrong: { "ortadi": "Chapdan o'ngga metallik kamayadi, metallmaslik ortadi." }, generic: "Chapda metallar, o'ngda metallmaslar." }
      ], answer: "Na — metall; Ar — metallmas; Si — metalloid; davr bo'ylab metallik kamayadi." },
    { id: "u12", ch: 3, title: "Oddiy yoki murakkab modda?", statement: "Formulasi berilgan moddalarni «oddiy» yoki «murakkab» deb tasniflang (Br₂, SO₂, CH₄, HCl, N₂).",
      steps: [
        { prompt: "1-qadam. Br₂ — oddiy yoki murakkab?", c: "c3_molekula", type: "text", accept: ["oddiy"], show: "oddiy", wrong: { "murakkab": "Br₂ faqat brom atomlaridan iborat — oddiy modda." }, generic: "Nechta turdagi atom bor?" },
        { prompt: "2-qadam. SO₂ — oddiy yoki murakkab?", c: "c3_murakkab", type: "text", accept: ["murakkab"], show: "murakkab", wrong: { "oddiy": "SO₂ da oltingugurt va kislorod — ikki element: murakkab." }, generic: "Nechta turdagi atom bor?" },
        { prompt: "3-qadam. CH₄ — oddiy yoki murakkab?", c: "c3_murakkab", type: "text", accept: ["murakkab"], show: "murakkab", wrong: { "oddiy": "CH₄ da uglerod va vodorod — murakkab modda." }, generic: "Ikki element: C va H." },
        { prompt: "4-qadam. HCl — oddiy yoki murakkab?", c: "c3_murakkab", type: "text", accept: ["murakkab"], show: "murakkab", wrong: { "oddiy": "HCl da vodorod va xlor — murakkab modda." }, generic: "Ikki element: H va Cl." },
        { prompt: "5-qadam. N₂ — oddiy yoki murakkab?", c: "c3_molekula", type: "text", accept: ["oddiy"], show: "oddiy", wrong: { "murakkab": "N₂ faqat azot atomlaridan iborat — oddiy modda." }, generic: "Nechta turdagi atom bor?" }
      ], answer: "Br₂, N₂ — oddiy; SO₂, CH₄, HCl — murakkab." }
  );
})();
